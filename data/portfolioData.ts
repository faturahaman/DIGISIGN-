export interface PortfolioItem {
  id: string;
  title: string;
  titleId: string;
  category: string;
  categoryId: string;
  description: string;
  descriptionId: string;
  image: string;
  tags: string[];
  tagsId: string[];
  details?: string;
  detailsId?: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "kominfo",
    title: "Kominfo Digital Portal",
    titleId: "Portal Digital Kominfo",
    category: "Web Design & Development",
    categoryId: "Desain & Pengembangan Web",
    description: "Government digital communication portal with comprehensive information architecture and user-friendly interface.",
    descriptionId: "Portal komunikasi digital pemerintah dengan arsitektur informasi komprehensif dan antarmuka yang ramah pengguna.",
    image: "/portfolio-img/kominfo.png",
    tags: ["Government", "Portal", "UI/UX"],
    tagsId: ["Pemerintah", "Portal", "UI/UX"],
    details: "Complete redesign of the communication ministry's digital platform, focusing on accessibility and information clarity for millions of users across Indonesia.",
    detailsId: "Desain ulang lengkap platform digital kementerian komunikasi, berfokus pada aksesibilitas dan kejelasan informasi untuk jutaan pengguna di seluruh Indonesia.",
  },
  {
    id: "companyprofile",
    title: "Company Profile Website",
    titleId: "Website Profil Perusahaan",
    category: "Corporate Design",
    categoryId: "Desain Korporat",
    description: "Modern corporate identity website showcasing company achievements, services, and team capabilities.",
    descriptionId: "Website identitas korporat modern yang menampilkan pencapaian perusahaan, layanan, dan kemampuan tim.",
    image: "/portfolio-img/companyprofile.png",
    tags: ["Corporate", "Branding", "Website"],
    tagsId: ["Korporat", "Branding", "Website"],
    details: "Professional company profile designed to establish strong brand presence and communicate value proposition to potential clients and partners.",
    detailsId: "Profil perusahaan profesional dirancang untuk membangun kehadiran merek yang kuat dan mengkomunikasikan proposisi nilai kepada klien dan mitra potensial.",
  },
];
