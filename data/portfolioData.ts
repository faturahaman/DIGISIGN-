export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  details?: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "kominfo",
    title: "Kominfo Digital Portal",
    category: "Web Design & Development",
    description: "Government digital communication portal with comprehensive information architecture and user-friendly interface.",
    image: "/portfolio-img/kominfo.png",
    tags: ["Government", "Portal", "UI/UX"],
    details: "Complete redesign of the communication ministry's digital platform, focusing on accessibility and information clarity for millions of users across Indonesia.",
  },
  {
    id: "companyprofile",
    title: "Company Profile Website",
    category: "Corporate Design",
    description: "Modern corporate identity website showcasing company achievements, services, and team capabilities.",
    image: "/portfolio-img/companyprofile.png",
    tags: ["Corporate", "Branding", "Website"],
    details: "Professional company profile designed to establish strong brand presence and communicate value proposition to potential clients and partners.",
  },
];
