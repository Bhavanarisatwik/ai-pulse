export interface Article {
  id: string;
  title: string;
  summary: string;
  category: "Models" | "Agents" | "Infrastructure" | "Industry";
  date: string;
  readTime: string;
  url: string;
  source: string;
}