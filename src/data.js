export const WHATSAPP =
  "https://wa.me/5532999768671?text=" +
  encodeURIComponent("Olá Lucas! Vi seu portfólio e gostaria de conversar.");
export const EMAIL = "lucassilvadevx@gmail.com";

export const navLinks = [
  ["Início", "#home"],
  ["Sobre", "#about"],
  ["Projetos", "#projects"],
  ["Contato", "#contact"],
];

// Para exibir a demo: coloque o vídeo em /public (ex.: "demo-pdfmindia.mp4") e preencha `video`.
export const featured = {
  title: "PDFMindIA",
  status: "Em desenvolvimento",
  desc: "Assistente de documentos com IA: envie um PDF, gere resumos e converse com o conteúdo do arquivo. API em Python/FastAPI documentada com Swagger, integração com Google Gemini e histórico de análises.",
  stack: ["Python", "FastAPI", "React", "Google Gemini"],
  video: null,
};

export const projects = [
  {
    title: "Trinus",
    desc: "Plataforma para apresentar projetos de engenharia e tecnologia de forma visual e interativa, criada para um grupo de engenheiros.",
    stack: ["React", "Vite", "TailwindCSS", "Vercel"],
    links: [["Ver projeto", "https://trinus-iota.vercel.app"]],
  },
  {
    title: "Finance-AI",
    desc: "SaaS de gestão financeira para pessoas e empresas, com relatórios gerados por IA a partir dos dados do usuário.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    links: [["Ver código", "https://github.com/HiLucasSilva/fullstackweek-financeai"]],
  },
  {
    title: "QR Code Generation",
    desc: "Web app open source para gerar QR Codes estilizados, sem login e sem anúncios.",
    stack: ["React", "Next.js", "TypeScript"],
    links: [["Ver código", "https://github.com/HiLucasSilva/Qr-Code-Generation"]],
  },
  {
    title: "Validador de Senhas",
    desc: "App que verifica se a senha cumpre critérios de segurança: maiúsculas, minúsculas, números, símbolos e tamanho.",
    stack: ["HTML", "CSS", "JavaScript"],
    links: [["Ver código", "https://github.com/HiLucasSilva/Validador-De-Senha"]],
  },
];

export const skills = {
  Frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "TailwindCSS"],
  "Backend & dados": ["Python", "FastAPI", "Node.js", "Power BI"],
  Ferramentas: ["Git", "GitHub", "Docker", "Figma", "VS Code"],
};
