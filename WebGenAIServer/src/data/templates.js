import { generateLayoutFromPrompt } from "../utils/layoutFactory.js";

const templateSeed = [
  {
    name: "Agency Pulse",
    description: "A clean agency landing page with strong hero and services.",
    category: "Agency",
    thumbnail:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    pages: [
      {
        name: "Home",
        slug: "home",
        isHome: true,
        layout: generateLayoutFromPrompt("agency"),
      },
    ],
  },
  {
    name: "Portfolio Grid",
    description: "Minimal portfolio layout for creators and freelancers.",
    category: "Portfolio",
    thumbnail:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200",
    pages: [
      {
        name: "Home",
        slug: "home",
        isHome: true,
        layout: generateLayoutFromPrompt("portfolio"),
      },
    ],
  },
  {
    name: "SaaS Launch",
    description: "Conversion-focused layout for product and SaaS websites.",
    category: "SaaS",
    thumbnail:
      "https://images.unsplash.com/photo-1554672408-730436b60dde?auto=format&fit=crop&q=80&w=1200",
    pages: [
      {
        name: "Home",
        slug: "home",
        isHome: true,
        layout: generateLayoutFromPrompt("saas product website"),
      },
    ],
  },
];

export default templateSeed;
