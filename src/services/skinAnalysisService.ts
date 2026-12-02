import { SkinDepth, SkinUndertone } from '../types';

export interface SkinAnalysisInput {
  imageDataUrl: string;
  /** Ponto normalizado (0..1) onde a usuária clicou na bochecha/maxilar para amostragem, ou padrão centro */
  samplePoint?: { x: number; y: number };
}

export interface SkinAnalysisResult {
  depth: SkinDepth;
  undertone: SkinUndertone;
  estimatedHex: string;
  itaAngle: number;
  lightingStatus: 'adequada' | 'muito-escura' | 'superexposta';
  confidenceNote: string;
  providerMode: 'browser-colorimetric-v1' | 'external-ai-model';
}

/**
 * Interface preparada para futura integração com modelo de IA especializado
 * em segmentação facial e colorimetria calibrada.
 */
export interface SkinAnalysisProvider {
  analyze(input: SkinAnalysisInput): Promise<SkinAnalysisResult>;
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

/**
 * Converte sRGB (0..255) para espaço perceptual CIE L*a*b* (D65).
 */
export function rgbToLab(r: number, g: number, b: number): { L: number; a: number; b: number } {
  const normalize = (c: number) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };

  const lr = normalize(r);
  const lg = normalize(g);
  const lb = normalize(b);

  // sRGB para XYZ D65
  const x = (lr * 0.4124564 + lg * 0.3575761 + lb * 0.1804375) / 0.95047;
  const y = (lr * 0.2126729 + lg * 0.7151522 + lb * 0.072175) / 1.0;
  const z = (lr * 0.0193339 + lg * 0.119192 + lb * 0.9503041) / 1.08883;

  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);

  const fx = f(x);
  const fy = f(y);
  const fz = f(z);

  return {
    L: 116 * fy - 16,
    a: 500 * (fx - fy),
    b: 200 * (fy - fz),
  };
}

export function deltaE76(
  lab1: { L: number; a: number; b: number },
  lab2: { L: number; a: number; b: number }
): number {
  return Math.sqrt(
    Math.pow(lab1.L - lab2.L, 2) +
      Math.pow(lab1.a - lab2.a, 2) +
      Math.pow(lab1.b - lab2.b, 2)
  );
}

function classifyDepthFromITA(ita: number, L: number): SkinDepth {
  // Combina Individual Typology Angle (ITA°) e luminância L* para cobrir extremos
  if (ita >= 55 && L >= 80) return 'muito-claro';
  if (ita >= 41) return 'claro';
  if (ita >= 28) return 'claro-medio';
  if (ita >= 10) return 'medio';
  if (ita >= -18) return 'medio-escuro';
  if (ita >= -42) return 'escuro';
  return 'muito-escuro';
}

function classifyUndertoneFromLab(a: number, b: number, r: number, g: number): SkinUndertone {
  // Em CIE Lab, `a` positivo indica eixo rosado/avermelhado; `b` positivo indica eixo amarelo/dourado.
  const ratio = b / Math.max(1, Math.abs(a));
  const greenBalance = g / Math.max(1, r);

  if (greenBalance > 0.86 && b > 10 && a < 11) {
    return 'oliva';
  }
  if (a >= 12.5 && ratio < 1.35) {
    return 'frio';
  }
  if (b >= 17 && ratio >= 1.75) {
    return 'quente';
  }
  if (a < 8 && b > 11 && ratio >= 1.55) {
    return 'oliva';
  }
  return 'neutro';
}

/**
 * Implementação padrão no navegador: processa a imagem 100% localmente no Canvas HTML5,
 * sem enviar a foto para servidores externos.
 */
export class BrowserSkinAnalysisProvider implements SkinAnalysisProvider {
  async analyze(input: SkinAnalysisInput): Promise<SkinAnalysisResult> {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Não foi possível carregar a imagem selecionada.'));
      el.src = input.imageDataUrl;
    });

    const canvas = document.createElement('canvas');
    const maxDim = 320;
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    canvas.width = Math.max(40, Math.round(img.width * scale));
    canvas.height = Math.max(40, Math.round(img.height * scale));

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Contexto Canvas indisponível no navegador.');
    }

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    // Ponto de amostragem: bochecha/maxilar escolhido pela usuária ou região central-inferior do rosto
    const cx = Math.round((input.samplePoint?.x ?? 0.52) * canvas.width);
    const cy = Math.round((input.samplePoint?.y ?? 0.56) * canvas.height);
    const radius = Math.max(8, Math.round(Math.min(canvas.width, canvas.height) * 0.08));

    const sx = Math.max(0, cx - radius);
    const sy = Math.max(0, cy - radius);
    const sw = Math.min(canvas.width - sx, radius * 2);
    const sh = Math.min(canvas.height - sy, radius * 2);

    const { data } = ctx.getImageData(sx, sy, sw, sh);

    // Filtragem simples de outliers (sombras extremas ou reflexos estourados) via média aparada
    const samples: { r: number; g: number; b: number; luma: number }[] = [];
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3];
      if (a < 128) continue;
      const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      samples.push({ r, g, b, luma });
    }

    if (samples.length === 0) {
      throw new Error('Região selecionada sem pixels válidos para estimativa.');
    }

    samples.sort((p1, p2) => p1.luma - p2.luma);
    const start = Math.floor(samples.length * 0.18);
    const end = Math.max(start + 1, Math.floor(samples.length * 0.82));
    const trimmed = samples.slice(start, end);

    let sumR = 0;
    let sumG = 0;
    let sumB = 0;
    for (const p of trimmed) {
      sumR += p.r;
      sumG += p.g;
      sumB += p.b;
    }

    const avgR = sumR / trimmed.length;
    const avgG = sumG / trimmed.length;
    const avgB = sumB / trimmed.length;

    const lab = rgbToLab(avgR, avgG, avgB);
    const itaAngle = Math.atan2(lab.L - 50, lab.b === 0 ? 0.001 : lab.b) * (180 / Math.PI);

    const depth = classifyDepthFromITA(itaAngle, lab.L);
    const undertone = classifyUndertoneFromLab(lab.a, lab.b, avgR, avgG);
    const estimatedHex = rgbToHex(avgR, avgG, avgB);

    let lightingStatus: SkinAnalysisResult['lightingStatus'] = 'adequada';
    let confidenceNote =
      'Estimativa colorimétrica local concluída. Lembre-se de que iluminação, balanço de branco da câmera e eventual maquiagem podem deslocar a cor percebida — você pode ajustar profundidade e subtom manualmente abaixo.';

    if (lab.L < 20) {
      lightingStatus = 'muito-escura';
      confidenceNote =
        'A área amostrada está com pouca luz ou sombra intensa. Se possível, repita próximo a uma janela com luz natural ou confirme sua profundidade na escala manual.';
    } else if (lab.L > 92) {
      lightingStatus = 'superexposta';
      confidenceNote =
        'Detectamos luz muito forte/estourada sobre o rosto, o que pode clarear artificialmente a estimativa. Compare com a escala manual para maior precisão.';
    }

    return {
      depth,
      undertone,
      estimatedHex,
      itaAngle: Math.round(itaAngle),
      lightingStatus,
      confidenceNote,
      providerMode: 'browser-colorimetric-v1',
    };
  }
}

export const skinAnalysisService: SkinAnalysisProvider = new BrowserSkinAnalysisProvider();
