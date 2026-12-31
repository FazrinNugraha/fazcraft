/**
 * FILE DATA: Daftar Proyek (Projects Page)
 * --------------------------------------------------------------------------
 * Tempat untuk menambah, mengubah, atau memperbarui detail portofolio proyek Anda.
 * Anda dapat mengedit judul, deskripsi, teknologi yang digunakan, gambar, serta link demo/github.
 */

import type { Tone } from "../../utils/tone";

/** Accent tone name mapped to the `.tone-*` utilities in global.css. */
export type ProjectTone = Tone;

export interface Project {
  id: number;
  phase: string;
  phaseTone: ProjectTone;
  title: string;
  role: string;
  status: "FEATURED" | "ONGOING" | "COMPLETED";
  statusTone: ProjectTone;
  description: string;
  tech: string[];
  thumbnails: string[];
  sourceCode: string;
  liveDemo: string;
}

export const projects: Project[] = [
  {
    id: 1,
    phase: "PHASE : DEC 2026",
    phaseTone: "purple",
    title: "Mumtaz Intelligence Academic and Operation Management System",
    role: "AI ENGINEER ",
    status: "FEATURED",
    statusTone: "purple",
    description:
      "Mumtaz Intelligence Academic and Operation Management System grew out of our Asah led by Dicoding capstone partnership with Bimbel Mumtaz Sampit, a small tutoring business. We digitized its workflow around a single lesson record. A custom machine learning model screens submissions for anomalies, and approved sessions drive student billing and tutor pay calculations based on grade level and lesson duration. Parents can track learning progress and payments, while staff spend less time compiling monthly reports ",
    tech: [
      "TypeScript",
      "Express.js",
      "Tailwind",
      "Node.js",
      "LightGBM",
      "Gemini AI",
      "Google Sheets API",
      "PostgreSQL",
      "FastAPI",
    ],
    thumbnails: [
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1798690106/mumtaz-lp_olfkze.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1798687322/admin1_o5pmf1.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1798687322/admin2_cmij3l.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1798687322/admin3_nx1hrp.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1798687322/tutor1_lhmlgv.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1798687322/tutor2_ab2ua1.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1798687322/orangtua_h8nckp.png",
    ],
    sourceCode: "https://github.com/KEBAB-SHIIII",
    liveDemo: "https://www.mumtazbimbel.web.id/",
  },
  {
    id: 2,
    phase: "PHASE : NOV 2026",
    phaseTone: "emerald",
    title: "Finance Operations Dashboard",
    role: "FULLSTACK ENGINEER",
    status: "COMPLETED",
    statusTone: "emerald",
    description:
      "This project includes a company profile website and a Finance Operations Dashboard for Agungjaya Aluminium, an aluminium fabrication business. The website showcases products, services, and completed projects, while the dashboard simplifies daily financial management using Google Sheets. It automatically extracts data from PDF invoices, tracks client payments and expenses, and displays live revenue and profit. An AI assistant answers questions using real-time business data, with monthly PDF and Excel report exports.",
    tech: [
      "React",
      "TypeScript",
      "FastAPI",
      "Python",
      "Google Gemini API",
      "Google Sheets API",
      "Recharts",
    ],
    thumbnails: [
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1798690263/ag-lp_zqsblg.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1798689285/ag1_dl5eqo.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1798689285/ag3_rmfe5b.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1798689285/ag2_gi4ufg.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1798689285/ag4_yvad1i.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1798689284/ag5_vdzrmt.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1798689284/ag6_j7p2z0.png",
    ],
    sourceCode: "#",
    liveDemo: "#",
  },
  {
    id: 3,
    phase: "PHASE : NOV 2026",
    phaseTone: "emerald",
    title: "Invoice & Quotation Generator",
    role: "FULLSTACK ENGINEER",
    status: "COMPLETED",
    statusTone: "emerald",
    description:
      "This project is a document generator for Agungjaya Aluminium, an aluminium fabrication business. It replaces a manual workflow with a single tool for creating invoices and price quotations. Staff can turn an approved quotation into an invoice, enter an agreed subtotal for bundled orders, and export documents as PDFs to share with clients. Exports are saved in a 30-day history, making it easy to reopen past work, reuse order details, and prepare follow-up documents without entering the same information twice.",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Lucide React",
      "html2canvas-pro",
      "jsPDF",
    ],
    thumbnails: [
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1798690773/inv1_teq3vv.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1798690772/inv2_zuk40i.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1798690772/inv3_qvxhjq.png",
    ],
    sourceCode: "#",
    liveDemo: "#",
  },
  {
    id: 4,
    phase: "PHASE : JUNE 2026",
    phaseTone: "purple",
    title: "Emigria",
    role: "AI ENGINEER ",
    status: "FEATURED",
    statusTone: "purple",
    description:
      "Emigria is a capstone project developed as part of the Dicoding x DBS Foundation program. It is a multimodal AI platform that detects overseas job fraud, helping Indonesian migrant worker candidates quickly check job offers before trusting recruitment claims. As job opportunities spread through social media, chat apps, posters, and informal agents, candidates face an information gap — promises sound convincing, but official signals, real salary data, recruiter legitimacy, and safety indicators stay hard to verify.",
    tech: [
      "TypeScript",
      "Tailwind",
      "FastAPI",
      "Express.js",
      "TensorFlow",
      "Google Gemini",
      "Streamlit",
      "Neon Database",
      "Docker",
    ],
    thumbnails: [
      "https://res.cloudinary.com/dopoy3rcs/image/upload/q_auto/f_auto/v1782051484/EMI1_as3hwa.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/q_auto/f_auto/v1782051482/EMI2_cwotxu.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/q_auto/f_auto/v1782051482/EMI3_xitfvh.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/q_auto/f_auto/v1782051481/EMI4_onhgnk.png",
    ],
    sourceCode: "https://github.com/EMIGRIA",
    liveDemo: "https://www.emigria.my.id/",
  },
  {
    id: 5,
    phase: "PHASE : AUGUST 2026",
    phaseTone: "emerald",
    title: "HireVision",
    role: "AI FULLSTACK ENGINEER",
    status: "COMPLETED",
    statusTone: "emerald",
    description:
      "HireVision is an academic research and product development project designed to address the complexities of the Jabodetabek job market. It is a web-based career decision support system powered by dual Random Forest Regressor models to predict market salaries and rental housing costs. The platform integrates a Multiplicative Adjustment Factor for dynamic user profiling and leverages the Gemini API for personalized AI career consulting, seamlessly balancing personal financial planning with regional job opportunities.",
    tech: [
      "TypeScript",
      "Python",
      "Tailwind",
      "FastAPI",
      "Google Gemini API",
      "Leaflet js",
      "Chart js",
      "OSRM (Open Source Routing Machine)",
      "Machine Learning",
      "Random Forest",
    ],
    thumbnails: [
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1783781602/hirevision1_gjqj1t.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1782475382/hr1_qgx5cb.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1783781602/hirevision2_dsy8px.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1782475380/hr4_natprs.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1782475380/hr5_xt6zw6.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1782475380/hr6_xqxfjz.png",
    ],
    sourceCode: "https://github.com/FazrinNugraha/HireMapV2-fe",
    liveDemo: "https://hirevision-beryl.vercel.app/",
  },
  {
    id: 6,
    phase: "PHASE : SEPT 2025",
    phaseTone: "purple",
    title: "SocialCollateral AI",
    role: "FRONTEND ENGINEER",
    status: "FEATURED",
    statusTone: "purple",
    description:
      'We introducing the Hackathon x Amartha 2025 team project called "Jaringan Amanah" is a system specialized to transforms qualitative social assets into quantitative Group Trust Scores using Social Graph Engine. This solution integrates advanced graph analysis, NLP powered by Google Gemini, and Computer Vision to calculate comprehensive trust metrics.',
    tech: [
      "TypeScript",
      "Tailwind",
      "React",
      "Sigma js",
      "Chart js",
      "Python",
      "FastAPI",
      "Google Cloud",
      "Google Gemini",
    ],
    thumbnails: [
      "https://res.cloudinary.com/dopoy3rcs/image/upload/v1780028582/amarta_czia87.jpg",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/q_auto/f_auto/v1780028582/amarta2_gajjee.jpg",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/q_auto/f_auto/v1780028582/amarta3_glzfaq.jpg",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/q_auto/f_auto/v1780028585/mvp1_ni1v15.jpg",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/q_auto/f_auto/v1780028585/mvp_2_cdrku0.jpg",
    ],
    sourceCode: "https://github.com/SocialCollateralAI",
    liveDemo: "https://socialcollateral-landingpage.vercel.app/",
  },
  {
    id: 7,
    phase: "PHASE : OCT 2025",
    phaseTone: "emerald",
    title: "Learning Management System ",
    role: "FULLSTACK ENGINEER ",
    status: "COMPLETED",
    statusTone: "emerald",
    description:
      "A modern web-based learning management platform that streamlines course management, learning materials, and student progress tracking through a secure multi-role architecture for Managers and Students. Managers can create, update, and preview courses and materials, supporting video and text content, organize courses into categories, and manage student enrollment—all backed by secure authentication and route protection for a clean, responsive experience.",
    tech: ["React", "Express js", "Mongo DB", "Node js"],
    thumbnails: [
      "https://res.cloudinary.com/dopoy3rcs/image/upload/q_auto/f_auto/v1782051485/LMS1_yutst9.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/q_auto/f_auto/v1782051485/LMS2_oekvkr.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/q_auto/f_auto/v1782051486/LMS3_dddqq3.png",
      "https://res.cloudinary.com/dopoy3rcs/image/upload/q_auto/f_auto/v1782051484/LMS4_rffldl.png",
    ],
    sourceCode:
      "https://github.com/FazrinNugraha/Learning-Management-System-Fe",
    liveDemo: "https://lms-mern-fe.vercel.app/",
  },
];
