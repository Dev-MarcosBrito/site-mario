# Site Mario Bros

Landing page responsiva para divulgar os serviços dos encanadores Mario e Luigi, com foco em redirecionar o visitante para um contato rápido via WhatsApp.

## 🔗 Deploy
- Site publicado: [dev-marcosbrito.github.io/site-mario](https://dev-marcosbrito.github.io/site-mario/)

## ✨ Principais recursos
- Navegação simples com CTA de orçamento sempre visível.
- Layout responsivo com ajustes para telas intermediárias e dispositivos móveis.
- Ícone flutuante do WhatsApp e botões principais conectados ao mesmo link.
- Fundo temático fixo que reforça a identidade visual da marca.

## 🚀 Como executar localmente
1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/site-mario.git
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd site-mario
   ```
3. Abra `index.html` diretamente no navegador ou utilize uma extensão como **Live Server** para recarregamento automático.

## 🗂 Estrutura
- `index.html`: marcação principal da página.
- `styles/styles.css`: estilos globais, responsividade e ajustes de acessibilidade.
- `script/script.js`: conexão dos botões com o link do WhatsApp e avisos caso o número não seja configurado.
- `assets/`: imagens, ícones, SVG e vídeo utilizados no layout.

## 🔧 Personalização
- Substitua `SEU_NUMERO` no link do elemento `a.whatsapp-float` por um número válido com DDI. Os botões de orçamento usarão o mesmo link automaticamente.
- Atualize textos, imagens e cores conforme a identidade do seu negócio.
- Ajuste os botões de navegação no header caso deseje âncoras internas ou novas páginas.

## 📌 Sugestões de melhoria
- Criar seções dedicadas para “Serviços” e “Sobre” com âncoras reais.
- Adicionar um formulário de contato alternativo para visitantes que preferem e-mail.
- Otimizar o carregamento das imagens para conexões móveis (compressão e `loading="lazy"`).

## 📄 Licença
Defina aqui a licença desejada (por exemplo, MIT). Enquanto não houver definição, o projeto permanece com todos os direitos reservados.
