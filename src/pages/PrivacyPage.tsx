import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Cpu, Lock, ShieldCheck, Trash2 } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';

export const PrivacyPage: React.FC = () => {
  const { clearSkinProfile, skinProfile } = useProfile();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-3">
        <span className="fadi-badge">
          <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF6A]" />
          Proteção de Dados & Transparência
        </span>
        <h1 className="font-headline text-3xl sm:text-4xl font-medium text-[#1E1428]">
          Privacidade e uso responsável de imagens
        </h1>
        <p className="text-sm sm:text-base text-[#1E1428]/90">
          Sabemos que uma fotografia do seu rosto é um dado pessoal sensível. Por isso, a
          arquitetura da FADI foi pensada com privacidade desde o primeiro passo.
        </p>
      </div>

      <div className="space-y-5">
        <div className="fadi-card p-6 space-y-2.5">
          <h2 className="font-display text-2xl font-medium text-[#1E1428] flex items-center gap-2">
            <Cpu className="h-5 w-5 text-[#6A4D86]" />
            1. Processamento local no navegador
          </h2>
          <p className="text-sm leading-relaxed text-[#1E1428]/85">
            Tanto na página <strong>Descubra seu tom</strong> quanto no{' '}
            <strong>Teste virtual</strong>, a leitura dos pixels da fotografia e a aplicação das
            zonas de maquiagem ocorrem exclusivamente na memória do seu próprio dispositivo (HTML5
            Canvas). Nenhuma fotografia é enviada, armazenada em servidores externos ou
            compartilhada com terceiros.
          </p>
        </div>

        <div className="fadi-card p-6 space-y-2.5">
          <h2 className="font-display text-2xl font-medium text-[#1E1428] flex items-center gap-2">
            <Camera className="h-5 w-5 text-[#6A4D86]" />
            2. Autorização explícita da câmera
          </h2>
          <p className="text-sm leading-relaxed text-[#1E1428]/85">
            A câmera do dispositivo nunca é ativada automaticamente. Solicitamos primeiro a sua
            confirmação explícita na tela e, em seguida, a permissão nativa do navegador. Você pode
            usar toda a experiência sem câmera por meio da nossa escala visual manual de 14 modelos
            ou dos modelos virtuais do provador.
          </p>
        </div>

        <div className="fadi-card p-6 space-y-2.5">
          <h2 className="font-display text-2xl font-medium text-[#1E1428] flex items-center gap-2">
            <Lock className="h-5 w-5 text-[#6A4D86]" />
            3. Limitações honestas da estimativa de tonalidade
          </h2>
          <p className="text-sm leading-relaxed text-[#1E1428]/85">
            Não prometemos uma identificação absoluta ou infalível pela câmera. A cor percebida em
            uma foto varia conforme a iluminação ambiente, balanço de branco do aparelho, sombras e
            presença de maquiagem prévia. Por isso, sempre explicamos o resultado e permitimos o
            ajuste manual de profundidade e subtom a qualquer momento.
          </p>
        </div>

        <div className="fadi-card p-6 space-y-3">
          <h2 className="font-display text-2xl font-medium text-[#1E1428] flex items-center gap-2">
            <Trash2 className="h-5 w-5 text-[#6A4D86]" />
            4. Exclusão imediata e controle total
          </h2>
          <p className="text-sm leading-relaxed text-[#1E1428]/85">
            Você pode excluir a foto enviada e reiniciar a análise imediatamente com um clique.
            Apenas a estimativa textual/cromática do seu tom (sem a foto) é salva no{' '}
            <code className="rounded bg-[#DCCBFF]/45 px-1">localStorage</code> para personalizar as
            recomendações enquanto você navega.
          </p>
          {skinProfile && (
            <button
              type="button"
              onClick={clearSkinProfile}
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-300 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Apagar meu perfil de tonalidade salvo agora
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link to="/descubra-seu-tom" className="fadi-btn-primary">
          Ir para Descubra seu tom
        </Link>
        <Link to="/" className="fadi-btn-secondary">
          Voltar ao início
        </Link>
      </div>
    </div>
  );
};
