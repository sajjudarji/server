const id = () => Math.random().toString(36).slice(2, 10);

const baseHero = ({ title, subtitle, ctaText, color }) => ({
  id: id(),
  type: "hero",
  props: { title, subtitle, ctaText },
  styles: {
    backgroundColor: "#f8fafc",
    color: "#111827",
    accentColor: color || "#4f46e5",
  },
  children: [],
});

const featureCard = (title, text) => ({
  id: id(),
  type: "card",
  props: { title, text },
  styles: {
    padding: "24px",
    borderRadius: "16px",
    backgroundColor: "#ffffff",
  },
  children: [
    {
      id: id(),
      type: "h3",
      props: { content: title },
      styles: { fontSize: "24px", fontWeight: "700", marginBottom: "8px" },
      children: [],
    },
    {
      id: id(),
      type: "p",
      props: { content: text },
      styles: { color: "#4b5563", lineHeight: 1.6 },
      children: [],
    },
  ],
});

export const generateLayoutFromPrompt = (prompt = "", options = {}) => {
  const color = options.color || "#4f46e5";
  const lower = prompt.toLowerCase();
  const isPortfolio = lower.includes("portfolio");
  const isAgency = lower.includes("agency");
  const heroTitle = isPortfolio
    ? "Creative Portfolio"
    : isAgency
      ? "Agency That Ships Fast"
      : "Launch Your Next Website";

  return [
    {
      id: id(),
      type: "section",
      props: {},
      styles: { padding: "0" },
      children: [
        baseHero({
          title: heroTitle,
          subtitle:
            "Built with AI-generated structure and editable components. Customize every section in seconds.",
          ctaText: "Get Started",
          color,
        }),
      ],
    },
    {
      id: id(),
      type: "section",
      props: {},
      styles: { padding: "64px 24px", backgroundColor: "#ffffff" },
      children: [
        {
          id: id(),
          type: "container",
          props: {},
          styles: {},
          children: [
            {
              id: id(),
              type: "h2",
              props: { content: "What You Get" },
              styles: {
                fontSize: "40px",
                fontWeight: "800",
                marginBottom: "24px",
                textAlign: "center",
              },
              children: [],
            },
            {
              id: id(),
              type: "grid",
              props: { columns: 3, gap: "24px" },
              styles: {},
              children: [
                featureCard("Fast Setup", "Start with production-ready sections and tweak everything visually."),
                featureCard("Modern Design", "Responsive layouts, clean typography, and polished components."),
                featureCard("SEO Friendly", "Structured pages with metadata-ready settings out of the box."),
              ],
            },
          ],
        },
      ],
    },
    {
      id: id(),
      type: "footer",
      props: {
        logo: "WebGen",
        text: "© 2026 WebGen AI. All rights reserved.",
        links: [
          { text: "Privacy", href: "#" },
          { text: "Terms", href: "#" },
          { text: "Contact", href: "#" },
        ],
      },
      styles: {
        backgroundColor: "#f9fafb",
      },
      children: [],
    },
  ];
};
