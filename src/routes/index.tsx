import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Allure Agency — Gestão de Carreira para Criadoras de Conteúdo" },
      { name: "description", content: "A Allure Agency transforma criadoras em negócios. Estratégia, operação de vendas, chat 24/7 e gestão completa da sua imagem. Você cria, a gente escala." },
      { property: "og:title", content: "Allure Agency — Gestão de Carreira para Criadoras de Conteúdo" },
      { property: "og:description", content: "A Allure Agency transforma criadoras em negócios. Você cria, a gente escala." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/allure.html?v=20261219-estabilidade-mobile"
      title="Allure Agency"
      allow="fullscreen"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", border: 0, background: "#080706" }}
    />
  );
}
