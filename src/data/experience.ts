export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
}

export const experience: Experience[] = [
  {
    role: "Junior Frontend Web Developer",
    company: "PT. Internet Madju Abad Milenindo (GlobalXtreme)",
    period: "Jun 2025 - Present",
    description: [
      "Develop and maintain features across multiple service modules, including Business, Customer, Finance, and Cashier, within a micro-frontend architecture.",
      "Implemented a centralized notification management feature to configure notifications across multiple services.",
      "Leverage AI-assisted development tools to accelerate implementation, explore technical solutions, and improve development workflows.",
      "Maintain and enhance existing application features and the company's corporate website.",
      "Collaborate with team members to ensure seamless integration and reliable feature delivery.",
    ],
  },
  {
    role: "Frontend Web Developer",
    company: "PT. Sadhana Teknologi Integrasi",
    period: "Nov 2023 - Jun 2025",
    description: [
      "Developed inpatient and emergency department modules for the SIMRS web application at Negara General Hospital.",
      "Built reusable components and shared utilities to improve code consistency and maintainability.",
      "Collaborated with the development team to deliver features and ensure reliable application performance.",
    ],
  },
  {
    role: "Frontend Mobile & Web Developer",
    company: "PT. Sadhana Teknologi Integrasi",
    period: "Jun 2022 - Nov 2023",
    description: [
      "Developed Flutter-based ERP mobile applications for PT. Dwi Karya Cakrawala Bintan, supporting multiple Android devices.",
      "Built reusable Flutter widgets to improve development efficiency and maintainability.",
      "Maintained ERP mobile applications for PT. Adi Jaya Beton and contributed to application deployment on Google Play Store.",
      "Developed the outpatient module of the SIMRS web application for Negara General Hospital.",
      "Built reusable web components and ensured responsive layouts across tablet and desktop devices.",
    ],
  },
];
