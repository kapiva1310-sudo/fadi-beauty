import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Camera,
  Eye,
  Info,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Sparkles,
  Trash2,
  Upload,
  Wand2,
} from 'lucide-react';
import { PRODUCTS, getProductById } from '../data/products';
import { DEPTH_LABELS, SKIN_TONE_MODELS } from '../data/skinTones';
import { useCart } from '../context/CartContext';
import { useProfile } from '../context/ProfileContext';
import { deltaE76, hexToRgb, rgbToLab } from '../services/skinAnalysisService';
import { Product, ProductShade, SkinDepth, SkinToneModel, TryOnZone } from '../types';

const ZONE_META: { zone: TryOnZone; label: string }[] = [
  { zone: 'base', label: 'Base' },
  { zone: 'corretivo', label: 'Corretivo' },
  { zone: 'po', label: 'Pó' },
  { zone: 'blush', label: 'Blush' },
  { zone: 'contorno', label: 'Contorno' },
  { zone: 'iluminador', label: 'Iluminador' },
  { zone: 'sombra', label: 'Sombra' },
  { zone: 'batom', label: 'Batom' },
];

type AppliedMakeup = Partial<
  Record<TryOnZone, { product: Product; shade: ProductShade }>
>;

interface FaceAnchors {
  cx: number; // 0..1
  cy: number; // 0..1
  scale: number; // 0.6..1.4
}

const VIRTUAL_MODEL_PRESETS: SkinToneModel[] = [
  SKIN_TONE_MODELS[0], // Muito claro
  SKIN_TONE_MODELS[5], // Claro-médio
  SKIN_TONE_MODELS[9], // Médio-escuro
  SKIN_TONE_MODELS[13], // Muito escuro
];

/** Fotos realistas das modelos (geradas por IA) e o encaixe de cada rosto no canvas */
const MODEL_PHOTOS: Record<SkinDepth, { src: string; cx: number; cy: number; scale: number }> = {
  'muito-claro': { src: '/modelos/modelo-muito-claro.jpg', cx: 0.5, cy: 0.469, scale: 1.2 },
  claro: { src: '/modelos/modelo-muito-claro.jpg', cx: 0.5, cy: 0.469, scale: 1.2 },
  'claro-medio': { src: '/modelos/modelo-claro-medio.jpg', cx: 0.5, cy: 0.43, scale: 1.1 },
  medio: { src: '/modelos/modelo-claro-medio.jpg', cx: 0.5, cy: 0.43, scale: 1.1 },
  'medio-escuro': { src: '/modelos/modelo-medio-escuro.jpg', cx: 0.5, cy: 0.43, scale: 1.1 },
  escuro: { src: '/modelos/modelo-medio-escuro.jpg', cx: 0.5, cy: 0.43, scale: 1.1 },
  'muito-escuro': { src: '/modelos/modelo-muito-escuro.jpg', cx: 0.498, cy: 0.43, scale: 1.1 },
};

function drawFeatheredEllipse(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  color: string,
  alpha: number,
  blend: GlobalCompositeOperation = 'soft-light'
) {
  ctx.save();
  ctx.globalCompositeOperation = blend;
  ctx.translate(x, y);
  ctx.scale(1, ry / Math.max(1, rx));
  const grad = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
  const { r, g, b } = hexToRgb(color);
  grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha})`);
  grad.addColorStop(0.65, `rgba(${r}, ${g}, ${b}, ${alpha * 0.55})`);
  grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawVirtualModelFace(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  model: SkinToneModel
) {
  // Fundo jardim suave
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#FDF8F4');
  bg.addColorStop(0.55, '#F7DDEB');
  bg.addColorStop(1, '#DCCBFF');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Halo decorativo
  ctx.save();
  ctx.strokeStyle = 'rgba(212, 175, 106, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.48, w * 0.42, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Cabelo posterior
  ctx.fillStyle = model.hairHex;
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.47, w * 0.28, h * 0.34, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pescoço e ombros
  const neckGrad = ctx.createLinearGradient(0, h * 0.65, 0, h);
  neckGrad.addColorStop(0, model.shadowHex);
  neckGrad.addColorStop(1, model.hex);
  ctx.fillStyle = neckGrad;
  ctx.fillRect(w * 0.43, h * 0.66, w * 0.14, h * 0.18);

  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.94, w * 0.33, h * 0.15, 0, Math.PI, 0, false);
  ctx.fillStyle = model.hex;
  ctx.fill();

  // Rosto com sombreamento 3D natural
  const faceGrad = ctx.createRadialGradient(w * 0.47, h * 0.42, w * 0.04, w * 0.5, h * 0.48, w * 0.24);
  faceGrad.addColorStop(0, model.highlightHex);
  faceGrad.addColorStop(0.65, model.hex);
  faceGrad.addColorStop(1, model.shadowHex);

  ctx.fillStyle = faceGrad;
  ctx.beginPath();
  ctx.moveTo(w * 0.31, h * 0.44);
  ctx.bezierCurveTo(w * 0.31, h * 0.25, w * 0.69, h * 0.25, w * 0.69, h * 0.44);
  ctx.bezierCurveTo(w * 0.69, h * 0.62, w * 0.58, h * 0.71, w * 0.5, h * 0.71);
  ctx.bezierCurveTo(w * 0.42, h * 0.71, w * 0.31, h * 0.62, w * 0.31, h * 0.44);
  ctx.closePath();
  ctx.fill();

  // Franja / topo do cabelo
  ctx.fillStyle = model.hairHex;
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.27, w * 0.2, h * 0.09, 0, Math.PI, 0, false);
  ctx.fill();
}

function drawModelFacialFeatures(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  model: SkinToneModel,
  applied: AppliedMakeup,
  intensity: number
) {
  const lipShade = applied.batom?.shade.hex || model.lipHex;
  const lipAlpha = applied.batom ? Math.min(0.86, 0.32 + intensity * 0.54) : 0.9;

  // Sobrancelhas
  ctx.strokeStyle = model.hairHex;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(w * 0.37, h * 0.41);
  ctx.quadraticCurveTo(w * 0.41, h * 0.388, w * 0.455, h * 0.405);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(w * 0.545, h * 0.405);
  ctx.quadraticCurveTo(w * 0.59, h * 0.388, w * 0.63, h * 0.41);
  ctx.stroke();

  // Sombra nas pálpebras (se aplicada, antes dos cílios!)
  if (applied.sombra) {
    drawFeatheredEllipse(
      ctx,
      w * 0.415,
      h * 0.445,
      w * 0.045,
      h * 0.02,
      applied.sombra.shade.hex,
      0.7 * intensity,
      'multiply'
    );
    drawFeatheredEllipse(
      ctx,
      w * 0.585,
      h * 0.445,
      w * 0.045,
      h * 0.02,
      applied.sombra.shade.hex,
      0.7 * intensity,
      'multiply'
    );
  }

  // Olhos nítidos (nunca cobertos pela base)
  [w * 0.415, w * 0.585].forEach((ex) => {
    ctx.fillStyle = '#FFFCFF';
    ctx.beginPath();
    ctx.ellipse(ex, h * 0.455, w * 0.036, h * 0.017, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#342344';
    ctx.beginPath();
    ctx.arc(ex, h * 0.455, w * 0.016, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFCFF';
    ctx.beginPath();
    ctx.arc(ex + 2, h * 0.451, w * 0.005, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#2A1B38';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(ex - w * 0.038, h * 0.453);
    ctx.quadraticCurveTo(ex, h * 0.432, ex + w * 0.038, h * 0.453);
    ctx.stroke();
  });

  // Nariz sutil
  ctx.strokeStyle = model.shadowHex;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(w * 0.5, h * 0.46);
  ctx.lineTo(w * 0.49, h * 0.545);
  ctx.quadraticCurveTo(w * 0.5, h * 0.556, w * 0.512, h * 0.545);
  ctx.stroke();

  // Lábios definidos
  ctx.save();
  ctx.globalAlpha = lipAlpha;
  ctx.fillStyle = lipShade;
  ctx.beginPath();
  ctx.moveTo(w * 0.435, h * 0.612);
  ctx.quadraticCurveTo(w * 0.47, h * 0.592, w * 0.5, h * 0.602);
  ctx.quadraticCurveTo(w * 0.53, h * 0.592, w * 0.565, h * 0.612);
  ctx.quadraticCurveTo(w * 0.53, h * 0.642, w * 0.5, h * 0.642);
  ctx.quadraticCurveTo(w * 0.47, h * 0.642, w * 0.435, h * 0.612);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Linha sutil entre lábios
  ctx.strokeStyle = 'rgba(52, 35, 68, 0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(w * 0.44, h * 0.613);
  ctx.lineTo(w * 0.56, h * 0.613);
  ctx.stroke();
}

export const VirtualTryOnPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { addItem } = useCart();
  const { skinProfile } = useProfile();

  const [mode, setMode] = useState<'modelo' | 'foto'>('modelo');
  const [selectedModel, setSelectedModel] = useState<SkinToneModel>(() => {
    if (skinProfile) {
      return (
        SKIN_TONE_MODELS.find((m) => m.depth === skinProfile.depth) ||
        VIRTUAL_MODEL_PRESETS[1]
      );
    }
    return VIRTUAL_MODEL_PRESETS[1];
  });

  const [activeZone, setActiveZone] = useState<TryOnZone>('base');
  const [applied, setApplied] = useState<AppliedMakeup>(() => ({
    base: { product: PRODUCTS[0], shade: PRODUCTS[0].shades[5] },
    blush: { product: PRODUCTS[4], shade: PRODUCTS[4].shades[1] },
    batom: { product: PRODUCTS[9], shade: PRODUCTS[9].shades[2] },
  }));

  const [intensity, setIntensity] = useState<number>(68);
  const [splitPercent, setSplitPercent] = useState<number>(100);
  const [holdBefore, setHoldBefore] = useState<boolean>(false);

  // Foto própria & pontos ajustáveis
  const [userPhotoUrl, setUserPhotoUrl] = useState<string | null>(null);
  const [loadedPhotoImg, setLoadedPhotoImg] = useState<HTMLImageElement | null>(null);
  const [anchors, setAnchors] = useState<FaceAnchors>({ cx: 0.5, cy: 0.48, scale: 1 });
  const [modelImgs, setModelImgs] = useState<Record<string, HTMLImageElement>>({});

  // Pré-carrega as fotos das modelos realistas
  useEffect(() => {
    const srcs = Array.from(new Set(Object.values(MODEL_PHOTOS).map((m) => m.src)));
    srcs.forEach((src) => {
      const img = new Image();
      img.onload = () => setModelImgs((prev) => ({ ...prev, [src]: img }));
      img.src = src;
    });
  }, []);
  const [cameraConsent, setCameraConsent] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraErr, setCameraErr] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  // Lê query string (?product=...&shade=...) ao vir de um card ou página de produto
  useEffect(() => {
    const prodId = searchParams.get('product');
    const shadeId = searchParams.get('shade');
    if (prodId) {
      const prod = getProductById(prodId);
      if (prod && prod.tryOnZone) {
        const shade =
          prod.shades.find((s) => s.id === shadeId) || prod.shades[0];
        setActiveZone(prod.tryOnZone);
        setApplied((prev) => ({
          ...prev,
          [prod.tryOnZone!]: { product: prod, shade },
        }));
      }
    }
  }, [searchParams]);

  // Limpa câmera ao sair
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const zoneProducts = useMemo(
    () => PRODUCTS.filter((p) => p.tryOnZone === activeZone),
    [activeZone]
  );

  const selectedZoneEntry = applied[activeZone];
  const currentCatalogProduct = selectedZoneEntry?.product || zoneProducts[0];

  // Comparação de base vs pele original
  const foundationComparison = useMemo(() => {
    const baseEntry = applied.base;
    if (!baseEntry) return null;
    const baseHex = baseEntry.shade.hex;
    const naturalHex =
      mode === 'modelo'
        ? selectedModel.hex
        : skinProfile?.estimatedHex || '#DFBEA4';

    const rgbNat = hexToRgb(naturalHex);
    const rgbBase = hexToRgb(baseHex);
    const labNat = rgbToLab(rgbNat.r, rgbNat.g, rgbNat.b);
    const labBase = rgbToLab(rgbBase.r, rgbBase.g, rgbBase.b);
    const dE = deltaE76(labNat, labBase);
    const matchPct = Math.max(15, Math.min(99, Math.round(100 - dE * 1.45)));

    let verdict = 'Muito próxima da tonalidade original';
    if (labBase.L - labNat.L > 9) {
      verdict = 'Mais clara que a pele original (efeito iluminador ou tom acima)';
    } else if (labNat.L - labBase.L > 9) {
      verdict = 'Mais escura que a pele original (pode escurecer o rosto)';
    } else if (dE > 14) {
      verdict = 'Subtom diferente da pele original — experimente outro subtom';
    }

    return { naturalHex, baseHex, matchPct, verdict, shade: baseEntry.shade };
  }, [applied.base, mode, selectedModel.hex, skinProfile?.estimatedHex]);

  // Renderização no Canvas HTML5 com máscaras anatômicas e comparação antes/depois
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const normIntensity = intensity / 100;

    // Modelo realista (foto) quando disponível; senão, a ilustração
    const modelPhotoCfg = MODEL_PHOTOS[selectedModel.depth];
    const modelPhoto = mode === 'modelo' ? modelImgs[modelPhotoCfg.src] : undefined;
    const photoImg = mode === 'foto' ? loadedPhotoImg : modelPhoto ?? null;
    const useIllustration = mode === 'modelo' && !modelPhoto;
    const faceAnchors: FaceAnchors =
      mode === 'foto' ? anchors : { cx: modelPhotoCfg.cx, cy: modelPhotoCfg.cy, scale: modelPhotoCfg.scale };

    // 1. Desenhar camada "ANTES" (original sem maquiagem)
    const drawBaseLayer = () => {
      ctx.clearRect(0, 0, w, h);
      if (useIllustration) {
        drawVirtualModelFace(ctx, w, h, selectedModel);
        drawModelFacialFeatures(ctx, w, h, selectedModel, {}, 0);
      } else if (photoImg) {
        const scale = Math.max(w / photoImg.width, h / photoImg.height);
        const dw = photoImg.width * scale;
        const dh = photoImg.height * scale;
        ctx.drawImage(photoImg, (w - dw) / 2, (h - dh) / 2, dw, dh);
      } else {
        ctx.fillStyle = '#FDF8F4';
        ctx.fillRect(0, 0, w, h);
      }
    };

    drawBaseLayer();

    if (holdBefore || splitPercent <= 0) return;
    if (mode === 'foto' && !loadedPhotoImg) return;

    // 2. Desenhar camada "DEPOIS" dentro da região recortada do comparador
    ctx.save();
    const splitX = (w * splitPercent) / 100;
    ctx.beginPath();
    ctx.rect(0, 0, splitX, h);
    ctx.clip();

    const cx = useIllustration ? w * 0.5 : w * faceAnchors.cx;
    const cy = useIllustration ? h * 0.48 : h * faceAnchors.cy;
    const s = useIllustration ? 1 : faceAnchors.scale;

    if (useIllustration) {
      drawVirtualModelFace(ctx, w, h, selectedModel);
    } else if (photoImg) {
      const scale = Math.max(w / photoImg.width, h / photoImg.height);
      const dw = photoImg.width * scale;
      const dh = photoImg.height * scale;
      ctx.drawImage(photoImg, (w - dw) / 2, (h - dh) / 2, dw, dh);
    }

    // Zonas faciais suaves (preservando textura e evitando bloco chapado)
    if (applied.base) {
      drawFeatheredEllipse(
        ctx,
        cx,
        cy,
        w * 0.165 * s,
        h * 0.21 * s,
        applied.base.shade.hex,
        0.52 * normIntensity,
        'soft-light'
      );
      drawFeatheredEllipse(
        ctx,
        cx,
        cy,
        w * 0.15 * s,
        h * 0.19 * s,
        applied.base.shade.hex,
        0.24 * normIntensity,
        'source-over'
      );
    }

    if (applied.corretivo) {
      drawFeatheredEllipse(
        ctx,
        cx - w * 0.082 * s,
        cy + h * 0.018 * s,
        w * 0.045 * s,
        h * 0.025 * s,
        applied.corretivo.shade.hex,
        0.55 * normIntensity,
        'source-over'
      );
      drawFeatheredEllipse(
        ctx,
        cx + w * 0.082 * s,
        cy + h * 0.018 * s,
        w * 0.045 * s,
        h * 0.025 * s,
        applied.corretivo.shade.hex,
        0.55 * normIntensity,
        'source-over'
      );
    }

    if (applied.po) {
      drawFeatheredEllipse(
        ctx,
        cx,
        cy + h * 0.02 * s,
        w * 0.14 * s,
        h * 0.16 * s,
        applied.po.shade.hex,
        0.24 * normIntensity,
        'soft-light'
      );
    }

    if (applied.contorno) {
      drawFeatheredEllipse(
        ctx,
        cx - w * 0.125 * s,
        cy + h * 0.055 * s,
        w * 0.045 * s,
        h * 0.075 * s,
        applied.contorno.shade.hex,
        0.48 * normIntensity,
        'multiply'
      );
      drawFeatheredEllipse(
        ctx,
        cx + w * 0.125 * s,
        cy + h * 0.055 * s,
        w * 0.045 * s,
        h * 0.075 * s,
        applied.contorno.shade.hex,
        0.48 * normIntensity,
        'multiply'
      );
    }

    if (applied.blush) {
      drawFeatheredEllipse(
        ctx,
        cx - w * 0.1 * s,
        cy + h * 0.04 * s,
        w * 0.055 * s,
        h * 0.036 * s,
        applied.blush.shade.hex,
        0.56 * normIntensity,
        'multiply'
      );
      drawFeatheredEllipse(
        ctx,
        cx + w * 0.1 * s,
        cy + h * 0.04 * s,
        w * 0.055 * s,
        h * 0.036 * s,
        applied.blush.shade.hex,
        0.56 * normIntensity,
        'multiply'
      );
    }

    if (applied.iluminador) {
      drawFeatheredEllipse(
        ctx,
        cx - w * 0.115 * s,
        cy + h * 0.015 * s,
        w * 0.042 * s,
        h * 0.02 * s,
        applied.iluminador.shade.hex,
        0.55 * normIntensity,
        'screen'
      );
      drawFeatheredEllipse(
        ctx,
        cx + w * 0.115 * s,
        cy + h * 0.015 * s,
        w * 0.042 * s,
        h * 0.02 * s,
        applied.iluminador.shade.hex,
        0.55 * normIntensity,
        'screen'
      );
    }

    if (useIllustration) {
      drawModelFacialFeatures(ctx, w, h, selectedModel, applied, normIntensity);
    } else {
      // Na foto real, aplica sombra nos olhos e batom nos lábios alinhados aos pontos faciais
      if (applied.sombra) {
        drawFeatheredEllipse(
          ctx,
          cx - w * 0.085 * s,
          cy - h * 0.035 * s,
          w * 0.045 * s,
          h * 0.022 * s,
          applied.sombra.shade.hex,
          0.62 * normIntensity,
          'multiply'
        );
        drawFeatheredEllipse(
          ctx,
          cx + w * 0.085 * s,
          cy - h * 0.035 * s,
          w * 0.045 * s,
          h * 0.022 * s,
          applied.sombra.shade.hex,
          0.62 * normIntensity,
          'multiply'
        );
      }

      if (applied.batom) {
        drawFeatheredEllipse(
          ctx,
          cx,
          cy + h * 0.132 * s,
          w * 0.068 * s,
          h * 0.024 * s,
          applied.batom.shade.hex,
          0.65 * normIntensity,
          'multiply'
        );
      }
    }

    ctx.restore();

    // Linha divisória Antes / Depois
    if (splitPercent > 0 && splitPercent < 100) {
      ctx.save();
      ctx.strokeStyle = '#FFFCFF';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(splitX, 0);
      ctx.lineTo(splitX, h);
      ctx.stroke();
      ctx.restore();
    }
  }, [
    mode,
    selectedModel,
    loadedPhotoImg,
    applied,
    intensity,
    splitPercent,
    holdBefore,
    anchors,
    modelImgs,
  ]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = String(reader.result);
      setUserPhotoUrl(url);
      const img = new Image();
      img.onload = () => setLoadedPhotoImg(img);
      img.src = url;
    };
    reader.readAsDataURL(file);
  };

  const startCamera = async () => {
    setCameraErr(null);
    if (!cameraConsent) {
      setCameraErr('Confirme a autorização local antes de ativar a câmera.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: false,
      });
      streamRef.current = stream;
      setIsCameraActive(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 50);
    } catch {
      setCameraErr('Câmera indisponível ou permissão recusada. Envie uma fotografia do aparelho.');
    }
  };

  const captureFromCamera = () => {
    if (!videoRef.current) return;
    const v = videoRef.current;
    const c = document.createElement('canvas');
    c.width = v.videoWidth || 640;
    c.height = v.videoHeight || 640;
    const cctx = c.getContext('2d');
    if (!cctx) return;
    cctx.drawImage(v, 0, 0, c.width, c.height);
    const url = c.toDataURL('image/jpeg', 0.92);
    setUserPhotoUrl(url);
    const img = new Image();
    img.onload = () => setLoadedPhotoImg(img);
    img.src = url;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const deleteOwnPhoto = () => {
    setUserPhotoUrl(null);
    setLoadedPhotoImg(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  const handleSelectShade = (product: Product, shade: ProductShade) => {
    setApplied((prev) => ({
      ...prev,
      [activeZone]: { product, shade },
    }));
  };

  const handleRemoveZone = (zone: TryOnZone) => {
    setApplied((prev) => {
      const copy = { ...prev };
      delete copy[zone];
      return copy;
    });
  };

  const handleAddAllToCart = () => {
    Object.values(applied).forEach((entry) => {
      if (entry) {
        addItem(entry.product.id, entry.shade.id, 1);
      }
    });
  };

  const appliedList = Object.entries(applied) as [
    TryOnZone,
    { product: Product; shade: ProductShade }
  ][];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      {/* Cabeçalho */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="fadi-badge">
          <Wand2 className="h-3.5 w-3.5 text-[#D4AF6A]" />
          Provador Virtual FADI
        </span>
        <h1 className="font-headline text-3xl sm:text-4xl font-medium text-[#1E1428]">
          Teste virtual de maquiagens
        </h1>
        <p className="text-sm sm:text-base text-[#1E1428]/90">
          Experimente base, corretivo, pó, blush, contorno, iluminador, sombra e batom em modelos
          virtuais inclusivos ou na sua própria fotografia antes de comprar.
        </p>

        <div className="inline-flex rounded-full border border-[#D4AF6A]/45 bg-white p-1.5 shadow-sm mt-3">
          <button
            type="button"
            onClick={() => setMode('modelo')}
            className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition ${
              mode === 'modelo'
                ? 'bg-[#342344] text-[#FFFCFF]'
                : 'text-[#1E1428] hover:bg-[#DCCBFF]/50'
            }`}
          >
            Testar em modelo virtual
          </button>
          <button
            type="button"
            onClick={() => setMode('foto')}
            className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition ${
              mode === 'foto'
                ? 'bg-[#342344] text-[#FFFCFF]'
                : 'text-[#1E1428] hover:bg-[#F7DDEB]/50'
            }`}
          >
            Testar na própria foto
          </button>
        </div>
      </div>

      {/* Aviso transparente sobre demonstração vs rastreamento facial */}
      <div className="rounded-2xl border border-[#B69AE8]/60 bg-white/90 p-4 text-xs leading-relaxed text-[#1E1428]/90 flex items-start gap-3">
        <Info className="h-4 w-4 shrink-0 text-[#6A4D86] mt-0.5" />
        <div>
          <strong>Demonstração interativa no navegador:</strong> Esta experiência aplica
          camadas suaves por zonas anatômicas separadas (maçãs do rosto, pálpebras, lábios,
          contorno) preservando luz e sombra da pele — nunca uma camada sólida uniforme. No modo
          “própria foto”, você pode alinhar os pontos faciais manualmente enquanto não houver
          integração externa com rastreamento facial automático (468 pontos).
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Coluna Esquerda: Canvas & Controles Visuais */}
        <div className="lg:col-span-6 space-y-5">
          <div className="fadi-ornate-frame p-5 space-y-4">
            {/* Seleção de modelo virtual ou controles de foto */}
            {mode === 'modelo' ? (
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6A4D86]">
                  Escolha o modelo facial de referência
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {VIRTUAL_MODEL_PRESETS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedModel(m)}
                      className={`flex items-center gap-2 rounded-2xl border p-2 text-left transition ${
                        selectedModel.id === m.id
                          ? 'border-[#342344] bg-white ring-2 ring-[#D4AF6A]'
                          : 'border-[#DCCBFF] bg-white/70 hover:bg-white'
                      }`}
                    >
                      <img
                        src={MODEL_PHOTOS[m.depth].src}
                        alt=""
                        className="h-9 w-9 shrink-0 rounded-full object-cover object-[50%_35%] ring-1 ring-[#342344]/15"
                        style={{ backgroundColor: m.hex }}
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-[11px] font-bold text-[#1E1428]">
                          {DEPTH_LABELS[m.depth].label}
                        </span>
                        <span className="block truncate text-[10px] text-[#1E1428]/85">
                          {m.name}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <label className="flex items-start gap-2.5 text-xs text-[#1E1428]/85 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={cameraConsent}
                    onChange={(e) => setCameraConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#B69AE8]"
                  />
                  <span className="inline-flex items-center gap-1 flex-wrap">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#6A4D86]" />
                    Autorizo processar minha foto localmente no navegador (sem envio a servidores).
                  </span>
                </label>

                {cameraErr && (
                  <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-800">
                    {cameraErr}
                  </p>
                )}

                <div className="flex flex-wrap gap-2">
                  {!isCameraActive ? (
                    <button type="button" onClick={startCamera} className="fadi-btn-primary py-2 px-4 text-xs">
                      <Camera className="h-3.5 w-3.5 text-[#D4AF6A]" />
                      Abrir câmera
                    </button>
                  ) : (
                    <button type="button" onClick={captureFromCamera} className="fadi-btn-gold py-2 px-4 text-xs">
                      Capturar para provador
                    </button>
                  )}

                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="fadi-btn-secondary py-2 px-4 text-xs"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Enviar fotografia
                  </button>

                  {userPhotoUrl && (
                    <button
                      type="button"
                      onClick={deleteOwnPhoto}
                      className="inline-flex items-center gap-1 rounded-full border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Excluir foto
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Palco Canvas / Câmera */}
            <div className="relative overflow-hidden rounded-3xl border border-[#D4AF6A]/45 bg-[#FDF8F4]">
              {mode === 'foto' && isCameraActive ? (
                <video ref={videoRef} playsInline muted className="w-full h-[420px] object-cover" />
              ) : mode === 'foto' && !loadedPhotoImg ? (
                <div className="flex h-[380px] flex-col items-center justify-center p-6 text-center space-y-2">
                  <Sparkles className="h-8 w-8 text-[#B69AE8]" />
                  <p className="font-display text-2xl font-medium text-[#1E1428]">
                    Envie ou capture uma foto para provar
                  </p>
                  <p className="max-w-xs text-xs text-[#1E1428]/85">
                    Ou volte para “Testar em modelo virtual” para experimentar imediatamente em
                    nossos modelos inclusivos.
                  </p>
                </div>
              ) : (
                <div className="relative">
                  <canvas
                    ref={canvasRef}
                    width={520}
                    height={520}
                    className="w-full h-auto block"
                  />
                  <div className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#342344]/80 px-3 py-1 text-[11px] font-semibold text-[#FFFCFF]">
                    {holdBefore ? 'Antes (Pele original)' : 'Com maquiagem FADI'}
                  </div>
                </div>
              )}
            </div>

            {/* Ajuste fino dos pontos faciais no modo Foto própria */}
            {mode === 'foto' && loadedPhotoImg && (
              <div className="rounded-2xl border border-[#DCCBFF] bg-white p-3.5 space-y-2 text-xs">
                <p className="font-semibold text-[#1E1428] flex items-center gap-1.5">
                  <Sliders className="h-3.5 w-3.5 text-[#6A4D86]" />
                  Alinhar zonas faciais na sua fotografia
                </p>
                <div className="grid grid-cols-3 gap-3">
                  <label className="block">
                    <span className="text-[11px] text-[#1E1428]/85">Posição horizontal</span>
                    <input
                      type="range"
                      min={0.25}
                      max={0.75}
                      step={0.01}
                      value={anchors.cx}
                      onChange={(e) => setAnchors({ ...anchors, cx: Number(e.target.value) })}
                      className="w-full accent-[#342344]"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[11px] text-[#1E1428]/85">Posição vertical</span>
                    <input
                      type="range"
                      min={0.25}
                      max={0.75}
                      step={0.01}
                      value={anchors.cy}
                      onChange={(e) => setAnchors({ ...anchors, cy: Number(e.target.value) })}
                      className="w-full accent-[#342344]"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[11px] text-[#1E1428]/85">Tamanho do rosto</span>
                    <input
                      type="range"
                      min={0.6}
                      max={1.4}
                      step={0.05}
                      value={anchors.scale}
                      onChange={(e) => setAnchors({ ...anchors, scale: Number(e.target.value) })}
                      className="w-full accent-[#342344]"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* Controles de Intensidade e Antes/Depois */}
            <div className="grid gap-4 sm:grid-cols-2 rounded-2xl border border-[#DCCBFF] bg-white p-4">
              <label className="block text-xs">
                <span className="flex justify-between font-semibold text-[#1E1428] mb-1">
                  <span>Intensidade da maquiagem</span>
                  <span>{intensity}%</span>
                </span>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={intensity}
                  onChange={(e) => setIntensity(Number(e.target.value))}
                  className="w-full accent-[#342344]"
                />
              </label>

              <label className="block text-xs">
                <span className="flex justify-between font-semibold text-[#1E1428] mb-1">
                  <span>Comparação Antes / Depois</span>
                  <span>{splitPercent}%</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={splitPercent}
                  onChange={(e) => setSplitPercent(Number(e.target.value))}
                  className="w-full accent-[#6A4D86]"
                />
              </label>

              <div className="sm:col-span-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  onMouseDown={() => setHoldBefore(true)}
                  onMouseUp={() => setHoldBefore(false)}
                  onMouseLeave={() => setHoldBefore(false)}
                  onTouchStart={() => setHoldBefore(true)}
                  onTouchEnd={() => setHoldBefore(false)}
                  onClick={() => setHoldBefore((v) => !v)}
                  className="fadi-btn-secondary py-2 px-4 text-xs"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {holdBefore ? 'Mostrando pele original (clique p/ voltar)' : 'Comparar pele original'}
                </button>
                <button
                  type="button"
                  onClick={() => setApplied({})}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCCBFF] bg-white px-4 py-2 text-xs font-semibold text-[#1E1428] hover:bg-[#F7DDEB]/50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Remover toda a maquiagem
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Coluna Direita: Seleção de Produtos & Comparativo de Base */}
        <div className="lg:col-span-6 space-y-5">
          {/* Card comparativo exclusivo quando uma Base está aplicada */}
          {foundationComparison && (
            <div className="rounded-3xl border border-[#D4AF6A]/45 bg-white p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-[#6A4D86]">
                  Comparação da Base com a pele original
                </p>
                <span className="rounded-full bg-[#342344] px-3 py-0.5 text-xs font-bold text-[#EDD8AA]">
                  {foundationComparison.matchPct}% aproximação
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span
                    className="h-10 w-10 rounded-xl border border-[#342344]/25"
                    style={{ backgroundColor: foundationComparison.naturalHex }}
                    title="Pele original"
                  />
                  <span className="text-xs font-medium text-[#1E1428]/85">Pele original</span>
                </div>
                <span className="text-[#D4AF6A] font-bold">vs</span>
                <div className="flex items-center gap-2">
                  <span
                    className="h-10 w-10 rounded-xl border border-[#342344]/25"
                    style={{ backgroundColor: foundationComparison.baseHex }}
                    title="Base selecionada"
                  />
                  <span className="text-xs font-semibold text-[#1E1428]">
                    {foundationComparison.shade.code} — {foundationComparison.shade.name}
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#1E1428]/85">{foundationComparison.verdict}</p>
            </div>
          )}

          {/* Abas de Zonas de Maquiagem */}
          <div className="fadi-card p-5 sm:p-6 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6A4D86] mb-2.5">
                1. Selecione a etapa / produto
              </p>
              <div className="flex flex-wrap gap-2">
                {ZONE_META.map(({ zone, label }) => {
                  const isActive = activeZone === zone;
                  const isApplied = Boolean(applied[zone]);
                  return (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => setActiveZone(zone)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                        isActive
                          ? 'bg-[#342344] text-[#FFFCFF]'
                          : 'border border-[#DCCBFF] bg-white text-[#1E1428] hover:bg-[#F7DDEB]/50'
                      }`}
                    >
                      {label}
                      {isApplied && (
                        <span
                          className="h-2.5 w-2.5 rounded-full border border-[#FFFCFF]"
                          style={{ backgroundColor: applied[zone]?.shade.hex }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Escolha de produto dentro da categoria */}
            <div className="space-y-4">
              {zoneProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="rounded-2xl border border-[#DCCBFF]/80 bg-[#FDF8F4]/70 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl font-medium text-[#1E1428]">
                        {prod.name}
                      </h3>
                      <p className="text-xs text-[#1E1428]/85">
                        {prod.finish} • R$ {prod.price.toFixed(2).replace('.', ',')}
                      </p>
                    </div>
                    <Link
                      to={`/produto/${prod.id}`}
                      className="text-xs font-semibold text-[#6A4D86] underline"
                    >
                      Ver página
                    </Link>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {prod.shades.map((sh) => {
                      const active =
                        applied[activeZone]?.product.id === prod.id &&
                        applied[activeZone]?.shade.id === sh.id;
                      return (
                        <button
                          key={sh.id}
                          type="button"
                          onClick={() => handleSelectShade(prod, sh)}
                          title={`${sh.code} — ${sh.name}`}
                          className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1.5 text-xs transition ${
                            active
                              ? 'border-[#342344] bg-[#342344] text-[#FFFCFF]'
                              : 'border-[#DCCBFF] bg-white text-[#1E1428] hover:border-[#D4AF6A]'
                          }`}
                        >
                          <span
                            className="h-4 w-4 rounded-full border border-[#342344]/25"
                            style={{ backgroundColor: sh.hex }}
                          />
                          <span className="font-medium">{sh.code}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Resumo dos produtos aplicados no look atual */}
            <div className="border-t border-[#DCCBFF] pt-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-medium text-[#1E1428]">
                  Produtos no seu look ({appliedList.length})
                </h3>
                {appliedList.length > 0 && (
                  <button
                    type="button"
                    onClick={handleAddAllToCart}
                    className="fadi-btn-primary py-2 px-4 text-xs"
                  >
                    <ShoppingBag className="h-3.5 w-3.5 text-[#D4AF6A]" />
                    Adicionar look ao carrinho
                  </button>
                )}
              </div>

              {appliedList.length === 0 ? (
                <p className="text-xs text-[#1E1428]/85">
                  Nenhuma maquiagem aplicada no momento. Escolha uma tonalidade acima para começar.
                </p>
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  {appliedList.map(([zone, entry]) => (
                    <div
                      key={zone}
                      className="flex items-center justify-between rounded-2xl border border-[#DCCBFF] bg-white px-3 py-2 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="h-4 w-4 shrink-0 rounded-full border border-[#342344]/25"
                          style={{ backgroundColor: entry.shade.hex }}
                        />
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[#1E1428]">
                            {entry.product.name}
                          </p>
                          <p className="truncate text-[11px] text-[#1E1428]/85">
                            {entry.shade.code} — {entry.shade.name}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveZone(zone)}
                        aria-label={`Remover ${zone}`}
                        className="ml-2 text-rose-700 hover:underline text-[11px] font-semibold"
                      >
                        Remover
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {currentCatalogProduct && (
                <p className="text-[11px] text-[#1E1428]/80">
                  Dica: para encontrar automaticamente sua melhor base antes de testar, visite{' '}
                  <Link to="/descubra-seu-tom" className="font-semibold underline">
                    Descubra seu tom
                  </Link>
                  .
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
