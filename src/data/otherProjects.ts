export interface OtherProject {
  title: string;
  description: string;
  tags: string[];
  repoUrl: string;
  demoUrl?: string;
  image?: string;
  imageAlt?: string;
  status: string;
  kind: "web" | "analytics" | "vision";
}

export const otherProjects: OtherProject[] = [
  {
    title: "Swiggy Landing Page",
    description:
      "A responsive food-discovery landing page with three image sliders, restaurant listings and local assets. An independent educational UI clone, clearly disclaimed as unaffiliated.",
    tags: ["HTML", "CSS", "Bootstrap 4", "JavaScript"],
    repoUrl: "https://github.com/techpremkumar/swiggy-clone-page",
    demoUrl: "https://swiggy-clone-page.vercel.app",
    status: "Deployed demo",
    kind: "web",
  },
  {
    title: "Blinkit Sales Dashboard",
    description:
      "A retail sales dashboard built in Power BI after preparing the dataset in Excel, with custom layout, KPI cards and interactive visuals.",
    tags: ["Power BI", "Excel", "Data Visualisation"],
    repoUrl: "https://github.com/techpremkumar/POWER-BI-VISUALIZATION",
    image: "/images/blinkit-dashboard.png",
    imageAlt: "Blinkit Power BI dashboard visual from the project repository",
    status: "Dashboard project",
    kind: "analytics",
  },
  {
    title: "Coffee Shop Sales Dashboard",
    description:
      "Six months of coffee-shop sales analysed for revenue trends, product performance and customer behaviour, packaged as an interactive Power BI report.",
    tags: ["Power BI", "SQL", "Excel"],
    repoUrl: "https://github.com/techpremkumar/ERIC-COFEE-SHOP-SALES-",
    status: "Dashboard project",
    kind: "analytics",
  },
  {
    title: "Number-Plate OCR Prototype",
    description:
      "A computer-vision experiment that runs EasyOCR over plate crops with OpenCV preprocessing and writes recognition results to a spreadsheet. The compliance and fake-plate checks remain a documented design blueprint.",
    tags: ["Python", "OpenCV", "EasyOCR", "Pandas"],
    repoUrl:
      "https://github.com/techpremkumar/Smart-Vehicle-Compliance-System-with-Fake-Number-Plate-Detection-",
    status: "Academic prototype",
    kind: "vision",
  },
];
