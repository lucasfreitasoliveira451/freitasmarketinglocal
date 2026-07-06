# Freitas Marketing Local — Landing Page

Landing Page premium, construída em **HTML5 + CSS3 + JavaScript Vanilla** (sem frameworks), com foco total em conversão via WhatsApp.

## Estrutura de arquivos

```
/
├── index.html
├── robots.txt
├── sitemap.xml
├── css/
│   ├── style.css          → Design System + estilos base (desktop)
│   ├── responsive.css      → Media queries (notebook, tablet, celular)
│   └── animations.css      → Fade, slide, parallax e micro-interações
├── js/
│   ├── main.js              → Menu sticky, hambúrguer, accordion, ano do rodapé
│   └── animations.js        → Scroll reveal, parallax leve, ripple nos botões
└── img/
    ├── logo.png              → Arquivo-fonte original enviado (não usado diretamente na página)
    ├── logo-header.png       → Logo otimizado para header/footer (120×120, ~10KB)
    ├── apple-touch-icon.png  → Ícone para dispositivos Apple / Schema.org (180×180)
    ├── favicon.ico           → Favicon multi-tamanho (16/32/48px)
    ├── og-image.jpg          → Imagem para Open Graph / Twitter Card (1200×630)
    ├── hero/, portfolio/, icons/, assets/  → Pastas reservadas para mídias futuras
```

## Como publicar

1. Suba todo o conteúdo da pasta para o servidor/hospedagem (a raiz do domínio deve conter o `index.html`).
2. Atualize as URLs absolutas (`https://www.freitasmarketinglocal.com.br/...`) em:
   - `index.html` (meta tags Open Graph, Twitter Card, canonical, Schema.org)
   - `sitemap.xml`
   - `robots.txt`
3. Se o número de WhatsApp mudar, ele está centralizado nestes pontos:
   - Todos os `href="https://wa.me/5551999010447..."` no `index.html`
   - Constante `WHATSAPP_NUMBER` em `js/main.js`

## Design System

Todas as cores, sombras, raios e transições estão centralizados em variáveis CSS no topo de `css/style.css` (`:root`), facilitando qualquer ajuste futuro de marca sem precisar caçar valores espalhados pelo código.

## Performance

- Zero bibliotecas externas (sem Bootstrap/Tailwind/jQuery/React).
- Ícones em SVG inline (sem requisições extras).
- Imagens otimizadas e redimensionadas para o tamanho real de exibição.
- `loading="lazy"` nas imagens abaixo da dobra.
- JavaScript com `defer` (não bloqueia o carregamento da página).
- Animações respeitam `prefers-reduced-motion`.

## Acessibilidade

- HTML semântico, hierarquia de headings correta (`h1` único na Hero).
- `aria-label`, `aria-expanded`, `aria-controls` no menu mobile e no accordion do FAQ.
- Skip link para pular direto ao conteúdo.
- Foco visível via teclado (`:focus-visible`).
- Contraste de cores validado entre texto e fundo.

## Próximos passos recomendados

- Substituir os cards de portfólio (atualmente com fundo em gradiente) por capturas de tela reais dos projetos.
- Registrar o domínio definitivo e atualizar as URLs absolutas mencionadas acima.
- Configurar o Google Search Console e submeter o `sitemap.xml`.
