import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Camera,
  Check,
  Info,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react';
import { DEPTH_LABELS, SKIN_TONE_MODELS, UNDERTONE_LABELS } from '../data/skinTones';
import { useProfile } from '../context/ProfileContext';
import { skinAnalysisService, SkinAnalysisResult } from '../services/skinAnalysisService';
import { SkinProfile, SkinToneModel, SkinUndertone } from '../types';
import { InclusiveAvatar } from '../components/brand/InclusiveAvatar';
import { IdealMakeupSection } from '../components/features/IdealMakeupSection';

export const ShadeFinderPage: React.FC = () => {
  const { skinProfile, saveSkinProfile, clearSkinProfile } = useProfile();
  const [activeTab, setActiveTab] = useState<'foto' | 'manual'>('foto');

  // Estados da Opção A (Foto / Câmera)
  const [cameraConsent, setCameraConsent] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [samplePoint, setSamplePoint] = useState<{ x: number; y: number }>({ x: 0.5, y: 0.56 });
  const [analysisResult, setAnalysisResult] = useState<SkinAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Estados da Opção B (Manual)
  const [selectedModel, setSelectedModel] = useState<SkinToneModel>(SKIN_TONE_MODELS[4]);
  const [selectedUndertone, setSelectedUndertone] = useState<SkinUndertone>('neutro');

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    setCameraError(null);
    if (!cameraConsent) {
      setCameraError(
        'Por favor, confirme a autorização local abaixo antes de ativar a câmera do dispositivo.'
      );
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      setIsCameraActive(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 60);
    } catch {
      setCameraError(
        'Não foi possível acessar a câmera (permissão negada ou dispositivo sem câmera). Você pode enviar uma foto do aparelho ou usar a identificação manual.'
      );
    }
  };

  const runLocalAnalysis = async (dataUrl: string, point: { x: number; y: number }) => {
    setIsAnalyzing(true);
    try {
      const result = await skinAnalysisService.analyze({
        imageDataUrl: dataUrl,
        samplePoint: point,
      });
      setAnalysisResult(result);
      const profile: SkinProfile = {
        depth: result.depth,
        undertone: result.undertone,
        estimatedHex: result.estimatedHex,
        source: 'photo',
        confidenceNote: result.confidenceNote,
        updatedAt: new Date().toISOString(),
      };
      saveSkinProfile(profile);
    } catch {
      setCameraError('Não foi possível processar esta imagem. Tente outra fotografia.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCaptureSnapshot = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 640;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
    setCapturedImage(dataUrl);
    stopCamera();
    const defaultPoint = { x: 0.5, y: 0.56 };
    setSamplePoint(defaultPoint);
    runLocalAnalysis(dataUrl, defaultPoint);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCameraError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result);
      setCapturedImage(dataUrl);
      stopCamera();
      const defaultPoint = { x: 0.5, y: 0.56 };
      setSamplePoint(defaultPoint);
      runLocalAnalysis(dataUrl, defaultPoint);
    };
    reader.readAsDataURL(file);
  };

  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!capturedImage) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0.08, Math.min(0.92, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0.08, Math.min(0.92, (e.clientY - rect.top) / rect.height));
    const nextPoint = { x, y };
    setSamplePoint(nextPoint);
    runLocalAnalysis(capturedImage, nextPoint);
  };

  const handleDeletePhoto = () => {
    setCapturedImage(null);
    setAnalysisResult(null);
    setCameraError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    clearSkinProfile();
  };

  const handleSelectManualModel = (model: SkinToneModel) => {
    setSelectedModel(model);
    setSelectedUndertone(model.defaultUndertone);
    saveSkinProfile({
      depth: model.depth,
      undertone: model.defaultUndertone,
      estimatedHex: model.hex,
      source: 'manual',
      updatedAt: new Date().toISOString(),
    });
  };

  const handleSelectManualUndertone = (undertone: SkinUndertone) => {
    setSelectedUndertone(undertone);
    saveSkinProfile({
      depth: selectedModel.depth,
      undertone,
      estimatedHex: selectedModel.hex,
      source: 'manual',
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      {/* Cabeçalho */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="fadi-badge">
          <Sparkles className="h-3.5 w-3.5 text-[#D4AF6A]" />
          Tecnologia FADI de Tonalidades
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#342344]">
          Descubra seu tom e subtom ideal
        </h1>
        <p className="text-sm sm:text-base text-[#342344]/80">
          Escolha entre uma estimativa rápida por foto (100% no seu navegador) ou selecione
          manualmente em nossa escala contínua de diversidade — do extremamente claro ao
          extremamente escuro.
        </p>

        {/* Seletor de Abas */}
        <div className="inline-flex rounded-full border border-[#D4AF6A]/45 bg-[#FFFCFF] p-1.5 shadow-sm mt-4">
          <button
            type="button"
            onClick={() => setActiveTab('foto')}
            className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition ${
              activeTab === 'foto'
                ? 'bg-[#342344] text-[#FFFCFF]'
                : 'text-[#342344] hover:bg-[#F7DDEB]/50'
            }`}
          >
            Opção A — Identificar pela foto
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('manual')}
            className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition ${
              activeTab === 'manual'
                ? 'bg-[#342344] text-[#FFFCFF]'
                : 'text-[#342344] hover:bg-[#DCCBFF]/50'
            }`}
          >
            Opção B — Identificar manualmente
          </button>
        </div>
      </div>

      {/* OPÇÃO A: IDENTIFICAÇÃO POR FOTO */}
      {activeTab === 'foto' && (
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Área da Câmera / Fotografia */}
          <div className="lg:col-span-7 fadi-ornate-frame p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-bold text-[#342344]">
                Captura ou envio de fotografia
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#9DB8A0]/25 px-3 py-1 text-xs font-semibold text-[#342344]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#342344]" />
                Processamento 100% local
              </span>
            </div>

            {/* Instruções obrigatórias */}
            <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
              <div className="rounded-2xl border border-[#DCCBFF] bg-[#FFFCFF] p-3">
                <p className="font-semibold text-[#342344] flex items-center gap-1.5">
                  <Sun className="h-3.5 w-3.5 text-[#D4AF6A]" />
                  Luz natural
                </p>
                <p className="mt-1 text-[#342344]/75">
                  Fique de frente para uma janela durante o dia, sem luz amarelada ou sombra forte.
                </p>
              </div>
              <div className="rounded-2xl border border-[#DCCBFF] bg-[#FFFCFF] p-3">
                <p className="font-semibold text-[#342344]">Sem filtros ou edição</p>
                <p className="mt-1 text-[#342344]/75">
                  Filtros alteram contraste e temperatura; prefira rosto limpo sem maquiagem pesada.
                </p>
              </div>
              <div className="rounded-2xl border border-[#DCCBFF] bg-[#FFFCFF] p-3">
                <p className="font-semibold text-[#342344]">Posicione o rosto</p>
                <p className="mt-1 text-[#342344]/75">
                  Centralize o rosto no guia ou clique na bochecha/maxilar após enviar a foto.
                </p>
              </div>
            </div>

            {/* Autorização explícita antes de abrir câmera */}
            <label className="flex items-start gap-3 rounded-2xl border border-[#D4AF6A]/40 bg-[#FFFCFF]/90 p-3.5 text-xs text-[#342344]/85 cursor-pointer">
              <input
                type="checkbox"
                checked={cameraConsent}
                onChange={(e) => setCameraConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-[#B69AE8] text-[#342344]"
              />
              <span>
                Autorizo o uso da minha câmera ou imagem apenas localmente neste navegador para
                estimar minha tonalidade de pele. Nenhuma foto será enviada ou armazenada em
                servidores.{' '}
                <Link to="/privacidade" className="font-semibold underline">
                  Ler política de privacidade
                </Link>
                .
              </span>
            </label>

            {cameraError && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-rose-300 bg-rose-50 p-3.5 text-xs text-rose-900">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{cameraError}</span>
              </div>
            )}

            {/* Área de visualização */}
            <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed border-[#B69AE8]/70 bg-[#342344]/5">
              {isCameraActive && (
                <div className="relative w-full">
                  <video
                    ref={videoRef}
                    playsInline
                    muted
                    className="mx-auto max-h-[420px] w-full object-cover"
                  />
                  {/* Guia oval de posicionamento do rosto */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="h-60 w-44 rounded-[50%] border-2 border-dashed border-[#FFFCFF] shadow-[0_0_0_9999px_rgba(52,35,68,0.32)]" />
                  </div>
                </div>
              )}

              {!isCameraActive && capturedImage && (
                <div
                  onClick={handleImageClick}
                  className="relative cursor-crosshair select-none w-full flex justify-center bg-[#342344]/5"
                  title="Clique na sua bochecha ou maxilar para reamostrar"
                >
                  <img
                    src={capturedImage}
                    alt="Fotografia enviada para estimativa local de tonalidade"
                    className="max-h-[420px] w-auto object-contain"
                  />
                  {/* Retícula de amostragem */}
                  <div
                    className="pointer-events-none absolute h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FFFCFF] ring-2 ring-[#342344] shadow-lg"
                    style={{
                      left: `${samplePoint.x * 100}%`,
                      top: `${samplePoint.y * 100}%`,
                    }}
                  />
                  <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#342344]/85 px-3 py-1 text-[11px] font-medium text-[#FFFCFF]">
                    Toque na bochecha ou maxilar para ajustar o ponto de leitura
                  </span>
                </div>
              )}

              {!isCameraActive && !capturedImage && (
                <div className="p-8 text-center space-y-3 max-w-sm">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DCCBFF]/60 text-[#342344]">
                    <Camera className="h-7 w-7" />
                  </div>
                  <p className="font-display text-2xl font-bold text-[#342344]">
                    Área de leitura facial local
                  </p>
                  <p className="text-xs leading-relaxed text-[#342344]/75">
                    Abra a câmera após marcar a autorização ou envie uma foto nítida do seu rosto
                    em luz natural.
                  </p>
                </div>
              )}
            </div>

            {/* Botões de ação */}
            <div className="flex flex-wrap gap-3">
              {!isCameraActive ? (
                <button type="button" onClick={startCamera} className="fadi-btn-primary">
                  <Camera className="h-4 w-4 text-[#D4AF6A]" />
                  Abrir câmera
                </button>
              ) : (
                <>
                  <button type="button" onClick={handleCaptureSnapshot} className="fadi-btn-gold">
                    <Sparkles className="h-4 w-4" />
                    Capturar foto e estimar tom
                  </button>
                  <button type="button" onClick={stopCamera} className="fadi-btn-secondary">
                    Cancelar câmera
                  </button>
                </>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                id="fadi-photo-upload"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="fadi-btn-secondary"
              >
                <Upload className="h-4 w-4" />
                Enviar fotografia
              </button>

              {capturedImage && (
                <button
                  type="button"
                  onClick={handleDeletePhoto}
                  className="inline-flex items-center gap-1.5 rounded-full border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-800 hover:bg-rose-100"
                >
                  <Trash2 className="h-4 w-4" />
                  Excluir fotografia e reiniciar
                </button>
              )}
            </div>
          </div>

          {/* Resultado da Estimativa + Limitações */}
          <div className="lg:col-span-5 space-y-5">
            <div className="fadi-card p-6 space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#342344]">
                Estimativa de tonalidade
              </h2>

              {isAnalyzing && (
                <p className="text-sm text-[#6A4D86] animate-pulse">
                  Calculando colorimetria CIE L*a*b* localmente no navegador...
                </p>
              )}

              {analysisResult ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-4 rounded-2xl border border-[#D4AF6A]/45 bg-[#FDF8F4] p-4">
                    <div
                      className="h-16 w-16 shrink-0 rounded-2xl border-2 border-[#D4AF6A] shadow-inner"
                      style={{ backgroundColor: analysisResult.estimatedHex }}
                    />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#6A4D86] font-semibold">
                        Cor amostrada ({analysisResult.estimatedHex})
                      </p>
                      <p className="font-display text-2xl font-bold text-[#342344]">
                        {DEPTH_LABELS[analysisResult.depth].label}
                      </p>
                      <p className="text-xs font-medium text-[#342344]/80">
                        Subtom estimado: <strong>{UNDERTONE_LABELS[analysisResult.undertone].label}</strong>{' '}
                        ({UNDERTONE_LABELS[analysisResult.undertone].badge})
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#DCCBFF] bg-[#FFFCFF] p-4 text-xs leading-relaxed text-[#342344]/85 space-y-2">
                    <p className="font-semibold text-[#342344] flex items-center gap-1.5">
                      <Info className="h-4 w-4 text-[#6A4D86]" />
                      Transparência e limitações da análise local
                    </p>
                    <p>{analysisResult.confidenceNote}</p>
                    <p className="text-[#342344]/70">
                      Este ambiente utiliza processamento colorimétrico no navegador (CIE L*a*b* +
                      ângulo ITA°), não um diagnóstico absoluto. Iluminação ambiente, balanço de
                      branco e maquiagem prévia alteram a cor capturada. O módulo está estruturado
                      via <code className="rounded bg-[#DCCBFF]/40 px-1">SkinAnalysisProvider</code>{' '}
                      para futura integração com modelo de IA especializado.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-[#FDF8F4] p-5 text-sm text-[#342344]/75 space-y-2">
                  <p>
                    Envie ou capture uma foto para visualizar a estimativa de profundidade
                    (Muito claro a Muito escuro) e subtom (Frio, Neutro, Quente ou Oliva).
                  </p>
                  <p className="text-xs text-[#6A4D86]">
                    Prefere escolher sem câmera? Use a aba{' '}
                    <button
                      type="button"
                      onClick={() => setActiveTab('manual')}
                      className="font-bold underline"
                    >
                      Identificar manualmente
                    </button>
                    .
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* OPÇÃO B: IDENTIFICAÇÃO MANUAL INCLUSIVA */}
      {activeTab === 'manual' && (
        <div className="fadi-ornate-frame p-6 sm:p-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D4AF6A]/30 pb-5">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#342344]">
                Escala Visual Contínua FADI (14 Modelos Inclusivos)
              </h2>
              <p className="mt-1 text-sm text-[#342344]/75">
                Selecione o modelo que mais se aproxima da sua pele — do extremamente claro ao
                extremamente escuro — e depois confirme seu subtom.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleSelectManualModel(SKIN_TONE_MODELS[4])}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6A4D86] hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Redefinir seleção
            </button>
          </div>

          {/* Barra contínua de espectro */}
          <div className="space-y-3">
            <div className="flex justify-between text-xs font-semibold text-[#342344]/75">
              <span>Extremamente claro (Alabastro)</span>
              <span>Médio</span>
              <span>Extremamente escuro (Obsidiana)</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
              {SKIN_TONE_MODELS.map((model) => {
                const active = selectedModel.id === model.id;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => handleSelectManualModel(model)}
                    aria-pressed={active}
                    className={`group flex flex-col items-center rounded-2xl border p-3 text-center transition ${
                      active
                        ? 'border-[#342344] bg-[#FFFCFF] ring-2 ring-[#D4AF6A] shadow-enchanted'
                        : 'border-[#DCCBFF]/70 bg-[#FFFCFF]/75 hover:border-[#D4AF6A] hover:bg-[#FFFCFF]'
                    }`}
                  >
                    <InclusiveAvatar model={model} size="sm" selected={active} />
                    <span className="mt-2 text-[11px] font-bold text-[#342344]">
                      {model.code} • {model.name}
                    </span>
                    <span className="mt-0.5 text-[10px] text-[#6A4D86]">
                      {DEPTH_LABELS[model.depth].label}
                    </span>
                    {active && (
                      <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#342344] px-2 py-0.5 text-[10px] font-semibold text-[#FFFCFF]">
                        <Check className="h-3 w-3 text-[#D4AF6A]" />
                        Selecionado
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Escolha de subtom */}
          <div className="space-y-3 pt-2">
            <h3 className="font-display text-2xl font-bold text-[#342344]">
              Escolha ou confirme seu subtom
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {(['frio', 'neutro', 'quente', 'oliva'] as SkinUndertone[]).map((ut) => {
                const info = UNDERTONE_LABELS[ut];
                const active = selectedUndertone === ut;
                return (
                  <button
                    key={ut}
                    type="button"
                    onClick={() => handleSelectManualUndertone(ut)}
                    aria-pressed={active}
                    className={`rounded-2xl border p-4 text-left transition ${
                      active
                        ? 'border-[#342344] bg-[#FFFCFF] ring-2 ring-[#D4AF6A] shadow-sm'
                        : 'border-[#DCCBFF] bg-[#FFFCFF]/75 hover:border-[#D4AF6A]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xl font-bold text-[#342344]">
                        {info.label}
                      </span>
                      <span className="rounded-full bg-[#F7DDEB] px-2.5 py-0.5 text-[10px] font-semibold text-[#342344]">
                        {info.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#342344]/75">
                      {info.explanation}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SEÇÃO SUA MAQUIAGEM IDEAL (SEMPRE ATIVA QUANDO HÁ PERFIL OU MODELO) */}
      <IdealMakeupSection
        profile={
          skinProfile || {
            depth: selectedModel.depth,
            undertone: selectedUndertone,
            estimatedHex: selectedModel.hex,
            source: 'manual',
            updatedAt: new Date().toISOString(),
          }
        }
        onChangeProfile={saveSkinProfile}
      />
    </div>
  );
};
