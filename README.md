<div align="center">

<img src="public/logo-LMS.svg" alt="Logo LMS" width="88" />

# Lucas M Silva — Portfólio

**Proativo • Analítico • Inovador**

Meu portfólio de desenvolvedor: quem eu sou, o que estou construindo e como falar comigo.

[**Ver o site no ar →**](https://hilucassilva.github.io/lucassilva-portifolio/)

![Prévia do portfólio](public/previa.png)

</div>

## Sobre o projeto

Site de página única, responsivo e rápido, feito do zero com React. Ele apresenta minha trajetória, meus projetos (com destaque para o **PDFMindIA**, um assistente de documentos com IA que estou desenvolvendo) e um contato direto por WhatsApp, e-mail ou formulário.

## Destaques

- Visual escuro com identidade própria, pensado para leitura confortável.
- Animações curtas e discretas, que respeitam a preferência `prefers-reduced-motion` do sistema.
- Menu mobile acessível (navegação por teclado e leitores de tela).
- Botão **"Chamar no WhatsApp"** com mensagem pré-preenchida.
- Formulário de contato integrado ao EmailJS, com retorno na própria tela.
- Projetos, skills e links editáveis em um único arquivo (`src/data.js`).
- Metatags de descrição e compartilhamento, `lang="pt-BR"`, favicon em SVG e ícone para celular.

## Tecnologias

| Área | Ferramentas |
| --- | --- |
| Interface | React 19, Tailwind CSS 4, lucide-react |
| Build | Vite 7 |
| Contato | EmailJS |
| Qualidade | ESLint |
| Publicação | GitHub Pages (`gh-pages`) |
| Fontes | Space Grotesk e JetBrains Mono |

## Estrutura

```
├── public/               # logo, favicon e ícone do celular
├── src/
│   ├── data.js           # projetos, skills, links e WhatsApp
│   ├── index.css         # tema (cores, fontes) e animações
│   ├── App.jsx
│   └── components/
│       ├── Navbar.jsx
│       ├── MobileMenu.jsx
│       ├── RevealOnScroll.jsx
│       ├── SectionTitle.jsx
│       └── sections/     # Home, About, Projects, Contact
├── docs/preview.png
└── .env.example
```

## Como rodar localmente

Pré-requisito: [Node.js](https://nodejs.org/) 18 ou superior.

```bash
git clone https://github.com/HiLucasSilva/lucassilva-portifolio.git
cd lucassilva-portifolio
npm install
cp .env.example .env      # preencha as chaves do EmailJS
npm run dev
```

Abra o endereço mostrado no terminal (normalmente `http://localhost:5173/lucassilva-portifolio/`).

### Variáveis de ambiente

O formulário de contato usa o [EmailJS](https://www.emailjs.com/). Sem as chaves, o resto do site funciona normalmente e só o envio do formulário falha.

| Variável | O que é |
| --- | --- |
| `VITE_SERVICE_ID` | ID do serviço de e-mail no EmailJS |
| `VITE_TEMPLATE_ID` | ID do template da mensagem |
| `VITE_PUBLIC_KEY` | Chave pública da conta |

O arquivo `.env` está no `.gitignore` e nunca deve ser enviado ao repositório.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Abre a versão de produção localmente |
| `npm run lint` | Verifica o código com o ESLint |
| `npm run deploy` | Compila e publica no GitHub Pages |

## Como personalizar

- **Projetos, skills e WhatsApp:** edite `src/data.js`.
- **Demo em vídeo do PDFMindIA:** coloque o arquivo em `public/` e preencha `video` em `src/data.js`.
- **Cores e fontes:** ajuste o bloco `@theme` em `src/index.css`.
- **Textos de cada seção:** `src/components/sections/`.

## Contato

- **WhatsApp:** pelo botão no site
- **E-mail:** [lucassilvadevx@gmail.com](mailto:lucassilvadevx@gmail.com)
- **LinkedIn:** [lucasmendoncasilva](https://www.linkedin.com/in/lucasmendoncasilva)
- **GitHub:** [HiLucasSilva](https://github.com/HiLucasSilva)

## Licença

Distribuído sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

---

<div align="center">
Feito por <b>Lucas M Silva</b> · Cataguases, MG
</div>
