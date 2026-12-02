# FADI — Beleza sem limites de tonalidade

> *“Finalmente, uma maquiagem que entende a sua pele.”*

Aplicação web completa, responsiva e colecionável para a marca inclusiva de maquiagem de luxo **FADI**, criada especialmente para pessoas com tons de pele extremamente claros (como porcelana/alabastro e peles com albinismo) até extremamente escuros (ébano e obsidiana profunda), com tecnologia local de identificação de tonalidade, recomendações personalizadas e provador virtual.

---

## Funcionalidades implementadas

- **Identidade Visual & Logos Autorais em SVG**:
  - Logo principal (`FadiLogo.tsx`) com fada aplicando blush com pincel, asas luminosas, flores e lua crescente.
  - Versão simplificada (`FadiLogoMark.tsx`) e `public/favicon.svg`.
  - Embalagens colecionáveis exclusivas em SVG (`ProductPackaging.tsx`) para **12 categorias** (Bases, Corretivos, Pós Compactos, Blushes, Contornos, Iluminadores, Paletas em formato livro, Batons, Máscaras de cílios, Sobrancelhas, Kits e Caixas de presente).
- **Três Coleções Temáticas**:
  - **Jardim Lunar** (lavanda, lilás, violeta, prata e dourado).
  - **Jardim das Rosas** (rosa antigo, rosa pastel, creme e dourado).
  - **Jardim Secreto** (verde sálvia, lilás, ameixa, creme e ouro envelhecido).
- **Descubra seu tom (`/descubra-seu-tom`)**:
  - **Opção A — Pela foto (100% no navegador)**: câmera com guia facial e autorização prévia ou upload de foto, clique para reamostrar bochecha/maxilar, estimativa colorimétrica CIE L\*a\*b\* + ângulo ITA° para profundidade (7 níveis) e subtom (Frio, Neutro, Quente, Oliva), aviso honesto sobre iluminação e botão para excluir a foto imediatamente.
  - **Opção B — Manual**: escala contínua com 14 modelos inclusivos ilustrados (`InclusiveAvatar.tsx`) + seleção de subtom.
- **Sua maquiagem ideal**: motor de recomendação (`recommendationEngine.ts`) baseado em distância perceptual CIE76 ($\Delta E$) e compatibilidade de profundidade/subtom, com explicação do motivo de cada escolha e ajuste manual rápido.
- **Teste virtual (`/teste-virtual`)**:
  - Experimentação em modelos virtuais inclusivos ou na própria fotografia (com alinhamento de pontos faciais).
  - Aplicação separada por zonas anatômicas no Canvas HTML5 (base, corretivo, pó, blush, contorno, iluminador, sombra e batom), slider de intensidade, comparador Antes/Depois e comparativo automático da base com a pele original.
- **Loja, Produto, Carrinho, Checkout Demonstrativo, Conta, Sobre e Privacidade**:
  - Catálogo com filtros por categoria, profundidade, subtom, acabamento, preço, linha/marca e coleção.
  - Pesquisa global instantânea (`SearchModal.tsx`).
  - Carrinho persistido em `localStorage` e checkout demonstrativo sem cobrança real.

---

## Tecnologias utilizadas

- **React 18** + **TypeScript**
- **Vite 5**
- **Tailwind CSS 3**
- **React Router DOM 6**
- **Lucide React** (ícones)
- **HTML5 Canvas API** (análise colorimétrica local e renderização de zonas faciais)

---

## Como instalar e executar localmente

> **Pré-requisito:** [Node.js 18+](https://nodejs.org/) e `npm` instalados.

```bash
# 1. Acesse a pasta do projeto
cd fadi-beauty

# 2. Instale as dependências
npm install

# 3. Execute o servidor de desenvolvimento
npm run dev
```

Abra o endereço exibido no terminal (geralmente `http://localhost:5173`).

Para gerar o build de produção e validar os tipos TypeScript:

```bash
npm run build
npm run preview
```

---

## Estrutura de pastas

```text
fadi-beauty/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── brand/           # Logos SVG, divisor ornamental e retratos inclusivos
│   │   ├── features/        # Card de produto e seção "Sua maquiagem ideal"
│   │   ├── layout/          # Cabeçalho, rodapé, busca modal e gaveta do carrinho
│   │   └── packaging/       # Embalagens SVG autorais das 12 categorias
│   ├── context/             # Estado persistido do Carrinho e Perfil/Favoritos/Pedidos
│   ├── data/                # Catálogo demonstrativo, coleções e escala de 14 tons
│   ├── pages/               # Todas as 11 páginas da loja e experiências
│   ├── services/            # Análise colorimétrica, recomendações e adaptador de pagamento
│   ├── types/               # Tipagens TypeScript
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## Integrações futuras (serviços externos)

O projeto já está arquitetado com interfaces desacopladas para evoluções futuras:

1. **Modelo de IA especializado para leitura de pele** (`src/services/skinAnalysisService.ts`):
   - Implemente a interface `SkinAnalysisProvider` apontando para uma API com calibração de balanço de branco e segmentação facial (ex.: modelo proprietário ou servidor Python/ONNX).
   - Substitua a instância exportada `skinAnalysisService`.
2. **Rastreamento facial automático no Teste Virtual** (`src/pages/VirtualTryOnPage.tsx`):
   - Integre um detector de landmarks faciais (como MediaPipe Face Landmarker) para preencher automaticamente as coordenadas de olhos, bochechas, contorno e lábios.
3. **Gateway de pagamento real** (`src/services/paymentAdapter.ts`):
   - Implemente a interface `PaymentGatewayAdapter` conectando a um backend seguro com **Stripe**, **Mercado Pago** ou **Pagar.me** (nunca exponha chaves secretas no frontend).

---

## Publicação no GitHub e na Vercel

### 1. Subir para o GitHub

```bash
git init
git add .
git commit -m "feat: loja e experiências inclusivas FADI"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/fadi-beauty.git
git push -u origin main
```

### 2. Publicar na Vercel

1. Acesse [vercel.com](https://vercel.com) e clique em **Add New Project**.
2. Importe o repositório `fadi-beauty` do seu GitHub.
3. A Vercel detectará automaticamente o framework **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. O arquivo `vercel.json` já está configurado com rewrite para SPA (`/(.*) -> /index.html`), garantindo que todas as rotas (`/loja`, `/descubra-seu-tom`, `/colecoes/jardim-lunar`, etc.) funcionem diretamente ao recarregar a página.
5. Clique em **Deploy**.
