import { getI18n } from "@/locales/server";
import { ValidCategory, ValidExpType, ValidSkills } from "./constants";
import oasiumHero from "@/public/projects/oasium-wellness/oasium-wellness-hero.png";
import oasiumActivities from "@/public/projects/oasium-wellness/oasium-wellness-activities.png";
import oasiumBooking from "@/public/projects/oasium-wellness/oasium-wellness-booking.png";
import oasiumAdmin from "@/public/projects/oasium-wellness/oasium-wellness-admin.png";
import oasiumAdminCalendar from "@/public/projects/oasium-wellness/oasium-wellness-admin-calendar.png";
import oasiumMobile from "@/public/projects/oasium-wellness/oasium-wellness-mobile.png";
import oasiumMobileBooking from "@/public/projects/oasium-wellness/oasium-wellness-mobile-booking.png";
import oasiumMobileActivity from "@/public/projects/oasium-wellness/oasium-wellness-mobile-activity.png";
import oasiumMobileAdmin from "@/public/projects/oasium-wellness/oasium-wellness-mobile-admin.png";
import orangBotHero from "@/public/projects/orang-bot/orang-bot-hero.png";
import orangBotChat from "@/public/projects/orang-bot/orang-bot-chat-andromeda.png";
import orangBotMobile from "@/public/projects/orang-bot/orang-bot-mobile.png";
import modularApartmentHero from "@/public/projects/modular-apartment-3d/modular-apartment-3d-hero.png";
import modularApartmentNightIsland from "@/public/projects/modular-apartment-3d/modular-apartment-3d-night-island.png";
import modularApartmentMobile from "@/public/projects/modular-apartment-3d/modular-apartment-3d-mobile.png";
import modularApartmentMobilePanel from "@/public/projects/modular-apartment-3d/modular-apartment-3d-mobile-panel.png";
import invoiceLlmHero from "@/public/projects/invoice-llm-analyzer/invoice-llm-hero.jpg";
import invoiceLlmDetailView from "@/public/projects/invoice-llm-analyzer/invoice-llm-detail-view.jpg";
import invoiceLlmValidation from "@/public/projects/invoice-llm-analyzer/invoice-llm-validation.jpg";
import balijewelryhome from "@/public/projects/balijewelry/balijewelryhome.png";
import horizonsCover from "@/public/projects/horizonspossibles/horizons-cover.png";
import horizonsHomepage from "@/public/projects/horizonspossibles/horizons-homepage.png";
import horizonsTemoignages from "@/public/projects/horizonspossibles/horizons-temoignages.png";
import horizonsPaysHero from "@/public/projects/horizonspossibles/horizons-pays-hero.png";
import dashdesktop1 from "@/public/projects/dashboard/desktop1.png";
import dashdesktop2 from "@/public/projects/dashboard/desktop2.png";
import dashdesktop3 from "@/public/projects/dashboard/desktop3.png";
import dashmobile from "@/public/projects/dashboard/mobile.png";
import andromedaHomepage from "@/public/projects/andromeda/andromeda-homepage.png";
import andromedadesktop1 from "@/public/projects/andromeda/andromeda-desktop1.png";
import andromedadesktop2 from "@/public/projects/andromeda/andromeda-desktop2.png";
import andromedamobilefolio from "@/public/projects/andromeda/andromeda-mobile-folio.png";
import swanHomepage from "@/public/projects/swanlessons/swan-homepage.png";
import swanDesktop1 from "@/public/projects/swanlessons/swan-desktop1.png";
import swanDesktop2 from "@/public/projects/swanlessons/swan-desktop2.png";
import swanMobile from "@/public/projects/swanlessons/swan-mobile.png";
import vocabioOverview from "@/public/projects/vocabio/vocabio-overview.png";
import vocabioFeatures from "@/public/projects/vocabio/vocabio-features.png";
import vocabioStats from "@/public/projects/vocabio/vocabio-stats.png";
import dataVizPortfolio from "@/public/projects/data-viz/data-viz-portfolio.png";
import dataVizOilLng from "@/public/projects/data-viz/data-viz-oil-lng.png";
import dataVizMap from "@/public/projects/data-viz/data-viz-map.png";


interface PagesInfoInterface {
  title: string;
  imgArr: any[];
  /** "phone": show imgArr side by side in smartphone frames (mobile screenshots). */
  imgDisplay?: "phone";
  description?: string;
  arcadeLink?: string;
  arcadeSrc?: string;
  videoSrc?: string;
}

interface DescriptionSectionInterface {
  title: string;
  paragraphs: string[];
  bullets: string[];
}

export interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
  /** Titled parts shown after the intro, e.g. client website and admin. */
  sections?: DescriptionSectionInterface[];
}

export interface ProjectInterface {
  id: string;
  type: ValidExpType;
  companyName: string;
  category: ValidCategory[];
  shortDescription: string;
  websiteLink: string;
  githubLink?: string;
  techStack: ValidSkills[];
  startDate: Date;
  endDate: Date;
  companyLogoImg: any;
  descriptionDetails: DescriptionDetailsInterface;
  pagesInfoArr: PagesInfoInterface[];
}

// export const Projects: ProjectInterface[] = [
//   {
//     id: "bali-jewelry",
//     companyName: "Bali Jewelry",
//     type: "Personal",
//     category: ["Mobile Dev", "Full Stack", "UI/UX", "Shopify"],
//     shortDescription:
//       "Online shopify shop selling Handmade silver & gold Jewelry.",
//     websiteLink:
//       "https://gabyjewelry.myshopify.com/",
//     techStack: ["Shopify", "Liquid"],
//     startDate: new Date("2026-01-01"),
//     endDate: new Date("2022-01-15"),
//     companyLogoImg: balijewelryhome,
//     pagesInfoArr: [
//       {
//         title: "Desktop Overview",
//         description:
//           "Website overview on desktop, showcasing the clean and elegant design that highlights the jewelry products, with intuitive navigation and a seamless shopping experience.",
//         imgArr: [],
//         arcadeSrc: "https://demo.arcade.software/1m80zVyE9TuNDnaf6PcI?embed&embed_mobile=tab&embed_desktop=inline&show_copy_link=true",
//       },
//       {
//         title: "Mobile Overview",
//         description:
//           "Website overview on mobile, showcasing the responsive design that adapts to smaller screens while maintaining usability and visual appeal.",
//         imgArr: [],
//         arcadeSrc: "https://demo.arcade.software/xyLgIw9sOKnV0WAUl75M?embed&embed_mobile=tab&embed_desktop=inline&show_copy_link=true",
//       },
//     ],
//     descriptionDetails: {
//       paragraphs: [
//         `Development of an online handmade jewelry store built on Shopify, with a mobile-first and conversion-focused approach.
//         The website features a clean, minimalist aesthetic designed to highlight the products, while offering smooth navigation and a simplified purchasing journey.
//         A project combining branding, user experience, and e-commerce performance.`,
//       ],
//       bullets: [
//         "Full Shopify setup (catalog, collections, cart, checkout)",
//         "UX optimization and content hierarchy structuring",
//         "Responsive design",
//         "Implementation of international settings (currencies / countries)"
//       ],
//     },
//   },
//   {
//     id: "next-dashboard",
//     companyName: "Next Dashboard",
//     type: "Personal",
//     category: ["Mobile Dev", "Full Stack", "UI/UX", "Backend"],
//     shortDescription:
//       "Dashboard & CRM portfolio project built with React and Next.js + SQL.",
//     websiteLink:
//       "https://nextjs-dashboard-app-three-delta.vercel.app/",
//     techStack: ["React", "Next.js", "PostgreSQL"],
//     startDate: new Date("2026-01-15"),
//     endDate: new Date("2022-01-30"),
//     companyLogoImg: dashdesktop1,
//     pagesInfoArr: [
//       {
//         title: "Desktop Overview",
//         description:
//           "Website overview on desktop, showcasing dashboards, invoice management & CRM features with a simple design.",
//         imgArr: [dashdesktop1, dashdesktop2, dashdesktop3],
//       },
//       {
//         title: "Mobile Overview",
//         description:
//           "Website overview on mobile, showcasing the responsive design that adapts to smaller screens while maintaining usability and visual appeal.",
//         imgArr: [dashmobile],
//       },
//     ],
//     descriptionDetails: {
//       paragraphs: [
//         `A modern full-stack dashboard application built with Next.js, showcasing authentication, server-side data fetching, and dynamic data visualization.
//         The project demonstrates how to build scalable, data-driven interfaces using modern React features, responsive UI components, and a PostgreSQL database.
//         Designed to illustrate best practices for building high-performance web dashboards.`,
//       ],
//       bullets: [
//         "Dynamic dashboard displaying key business metrics",
//         "Full CRUD invoice management system",
//         "PostgreSQL database integration",
//         "Server-side data fetching with Next.js",
//         "Responsive UI optimized for desktop and mobile built with modern Next.js architecture"
//       ],
//     },
//   },
// ];


export async function createProjects(): Promise<ProjectInterface[]> {
  // Translation
  const i18n = await getI18n()

  return (
    [
      {
        id: "oasium-wellness",
        companyName: "Oasium Wellness",
        type: "Personal",
        category: ["Full Stack", "UI/UX"],
        shortDescription:
          i18n('projects.oasiumwellness.description'),
        websiteLink:
          "https://oasium-wellness.vercel.app/",
        githubLink: "https://github.com/kaylan44/oasium-wellness",
        techStack: ["Next.js", "React", "Typescript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"],
        startDate: new Date("2026-12-22"),
        endDate: new Date("2026-12-23"),
        companyLogoImg: oasiumHero,
        pagesInfoArr: [
          {
            title: i18n('projects.tabs.clientSite'),
            description:
              i18n('projects.oasiumwellness.tab1desc'),
            imgArr: [oasiumHero, oasiumActivities, oasiumBooking],
          },
          {
            title: i18n('projects.tabs.admin'),
            description:
              i18n('projects.oasiumwellness.tab2desc'),
            imgArr: [oasiumAdmin, oasiumAdminCalendar],
          },
          {
            title: i18n('projects.tabs.mobile'),
            description:
              i18n('projects.oasiumwellness.tab3desc'),
            imgArr: [oasiumMobile, oasiumMobileBooking, oasiumMobileActivity, oasiumMobileAdmin],
            imgDisplay: "phone",
          },
        ],
        descriptionDetails: {
          paragraphs: [
            i18n('projects.oasiumwellness.detailsdesc'),
          ],
          bullets: [],
          sections: [
            {
              title: i18n('projects.tabs.clientSite'),
              paragraphs: [i18n('projects.oasiumwellness.clientdesc')],
              bullets: [
                i18n('projects.oasiumwellness.clientbullet1'),
                i18n('projects.oasiumwellness.clientbullet2'),
                i18n('projects.oasiumwellness.clientbullet3'),
                i18n('projects.oasiumwellness.clientbullet4'),
              ],
            },
            {
              title: i18n('projects.tabs.admin'),
              paragraphs: [i18n('projects.oasiumwellness.admindesc')],
              bullets: [
                i18n('projects.oasiumwellness.adminbullet1'),
                i18n('projects.oasiumwellness.adminbullet2'),
                i18n('projects.oasiumwellness.adminbullet3'),
              ],
            },
          ],
        },
      },
      {
        id: "orang-bot",
        companyName: "OrangBot",
        type: "Personal",
        category: ["Full Stack", "AI"],
        shortDescription:
          i18n('projects.orangbot.description'),
        websiteLink:
          "https://orang-bot.vercel.app/",
        githubLink: "https://github.com/kaylan44/orang-bot",
        techStack: ["Next.js", "React", "Typescript", "Tailwind CSS", "RAG", "Vercel"],
        startDate: new Date("2026-12-18"),
        endDate: new Date("2026-12-18"),
        companyLogoImg: orangBotHero,
        pagesInfoArr: [
          {
            title: i18n('projects.tabs.appOverview'),
            description:
              i18n('projects.orangbot.tab1desc'),
            imgArr: [orangBotHero, orangBotChat],
          },
          {
            title: i18n('projects.tabs.mobile'),
            description:
              i18n('projects.orangbot.tab2desc'),
            imgArr: [orangBotMobile],
            imgDisplay: "phone",
          },
        ],
        descriptionDetails: {
          paragraphs: [
            i18n('projects.orangbot.detailsdesc'),
          ],
          bullets: [
            i18n('projects.orangbot.bullet1'),
            i18n('projects.orangbot.bullet2'),
            i18n('projects.orangbot.bullet3'),
            i18n('projects.orangbot.bullet4'),
            i18n('projects.orangbot.bullet5'),
          ],
        },
      },
      {
        id: "modular-apartment-3d",
        companyName: "Modular Apartment 3D",
        type: "Personal",
        category: ["Frontend", "UI/UX", "Three.js"],
        shortDescription:
          i18n('projects.modularapartment3d.description'),
        websiteLink:
          "https://modular-apartment-3d.vercel.app/",
        githubLink: "https://github.com/kaylan44/modular-apartment-3d",
        techStack: ["Next.js", "React", "Typescript", "Three.js", "WebGL", "Tailwind CSS"],
        startDate: new Date("2026-12-17"),
        endDate: new Date("2026-12-17"),
        companyLogoImg: modularApartmentNightIsland,
        pagesInfoArr: [
          {
            title: i18n('projects.tabs.configurator3d'),
            description:
              i18n('projects.modularapartment3d.tab1desc'),
            imgArr: [modularApartmentHero],
          },
          {
            title: i18n('projects.tabs.mobile'),
            description:
              i18n('projects.modularapartment3d.tab2desc'),
            imgArr: [modularApartmentMobile, modularApartmentMobilePanel],
            imgDisplay: "phone",
          },
        ],
        descriptionDetails: {
          paragraphs: [
            i18n('projects.modularapartment3d.detailsdesc'),
          ],
          bullets: [
            i18n('projects.modularapartment3d.bullet1'),
            i18n('projects.modularapartment3d.bullet2'),
            i18n('projects.modularapartment3d.bullet3'),
            i18n('projects.modularapartment3d.bullet4'),
            i18n('projects.modularapartment3d.bullet5'),
          ],
        },
      },
      {
        id: "invoice-llm-analyzer",
        companyName: "Invoice LLM Analyzer",
        type: "Personal",
        category: ["Full Stack", "Backend", "AI"],
        shortDescription:
          i18n('projects.invoicellmanalyzer.description'),
        websiteLink:
          "https://invoice-llm-analyzer.vercel.app/",
        githubLink: "https://github.com/kaylan44/invoice-llm-analyzer",
        techStack: ["Next.js", "React", "Tailwind CSS", "Typescript", "Python", "FastAPI", "PostgreSQL", "RAG", "Docker"],
        startDate: new Date("2026-11-01"),
        endDate: new Date("2026-11-27"),
        companyLogoImg: invoiceLlmHero,
        pagesInfoArr: [
          {
            title: i18n('projects.tabs.invoiceDashboard'),
            description:
              i18n('projects.invoicellmanalyzer.desktopdesc'),
            imgArr: [invoiceLlmHero],
          },
          {
            title: i18n('projects.tabs.invoiceDetail'),
            description:
              i18n('projects.invoicellmanalyzer.detaildesc'),
            imgArr: [invoiceLlmDetailView],
          },
          {
            title: i18n('projects.tabs.humanReview'),
            description:
              i18n('projects.invoicellmanalyzer.reviewdesc'),
            imgArr: [invoiceLlmValidation],
          },
        ],
        descriptionDetails: {
          paragraphs: [
            i18n('projects.invoicellmanalyzer.detailsdesc'),
          ],
          bullets: [
            i18n('projects.invoicellmanalyzer.bullet1'),
            i18n('projects.invoicellmanalyzer.bullet2'),
            i18n('projects.invoicellmanalyzer.bullet3'),
            i18n('projects.invoicellmanalyzer.bullet4'),
            i18n('projects.invoicellmanalyzer.bullet5'),
          ],
        },
      },
      {
        id: "horizons-possibles",
        companyName: "Horizons Possibles",
        type: "Professional",
        category: ["Frontend", "UI/UX", "Web Dev"],
        shortDescription:
          i18n('projects.horizonspossibles.description'),
        websiteLink:
          "https://horizonspossibles.com/",
        techStack: ["React", "Next.js", "Tailwind CSS"],
        startDate: new Date("2026-10-01"),
        endDate: new Date("2026-11-01"),
        companyLogoImg: horizonsCover,
        pagesInfoArr: [
          {
            title: i18n('projects.tabs.homepage'),
            description:
              i18n('projects.horizonspossibles.desktopdesc'),
            imgArr: [horizonsHomepage],
          },
          {
            title: i18n('projects.tabs.testimonials'),
            description:
              i18n('projects.horizonspossibles.temoignagesdesc'),
            imgArr: [horizonsTemoignages],
          },
          {
            title: i18n('projects.tabs.countryPages'),
            description:
              i18n('projects.horizonspossibles.paysdesc'),
            imgArr: [horizonsPaysHero],
          },
        ],
        descriptionDetails: {
          paragraphs: [
            i18n('projects.horizonspossibles.detailsdesc'),
          ],
          bullets: [
            i18n('projects.horizonspossibles.bullet1'),
            i18n('projects.horizonspossibles.bullet2'),
            i18n('projects.horizonspossibles.bullet3'),
            i18n('projects.horizonspossibles.bullet4'),
          ],
        },
      },
      {
        id: "vocabio",
        companyName: "Vocabio",
        type: "Personal",
        category: ["Full Stack", "Backend", "Mobile Dev"],
        shortDescription:
          i18n('projects.vocabio.description'),
        websiteLink:
          "https://vocabio.vercel.app/",
        githubLink: "https://github.com/kaylan44/vocabio-backend",
        techStack: ["React Native", "Node.js", "express.js", "PostgreSQL", "Socket.io", "Typescript"],
        startDate: new Date("2025-09-01"),
        endDate: new Date("2026-10-01"),
        companyLogoImg: vocabioOverview,
        pagesInfoArr: [
          {
            title: i18n('projects.tabs.appOverview'),
            description:
              i18n('projects.vocabio.desktopdesc'),
            imgArr: [vocabioOverview],
          },
          {
            title: i18n('projects.tabs.vocabularyArticles'),
            description:
              i18n('projects.vocabio.mobiledesc'),
            imgArr: [vocabioFeatures],
          },
          {
            title: i18n('projects.tabs.statsMessaging'),
            description:
              i18n('projects.vocabio.articlesdesc'),
            imgArr: [vocabioStats],
          },
        ],
        descriptionDetails: {
          paragraphs: [
            i18n('projects.vocabio.detailsdesc'),
          ],
          bullets: [
            i18n('projects.vocabio.bullet1'),
            i18n('projects.vocabio.bullet2'),
            i18n('projects.vocabio.bullet3'),
            i18n('projects.vocabio.bullet4'),
            i18n('projects.vocabio.bullet5'),
          ],
        },
      },            
      {
        id: "data-viz",
        companyName: "DataViz",
        type: "Professional",
        category: ["Frontend", "Data Viz", "UI/UX"],
        shortDescription:
          i18n('projects.dataviz.description'),
        websiteLink:
          "https://data-viz-delta.vercel.app/",
        githubLink: "https://github.com/kaylan44/data-viz",
        techStack: ["Vue.js", "ECharts"],
        startDate: new Date("2026-09-01"),
        endDate: new Date("2026-10-01"),
        companyLogoImg: dataVizPortfolio,
        pagesInfoArr: [
          {
            title: i18n('projects.tabs.dashboardOverview'),
            description:
              i18n('projects.dataviz.desktopdesc'),
            imgArr: [dataVizPortfolio, dataVizOilLng],
          },
          {
            title: i18n('projects.tabs.mapView'),
            description:
              i18n('projects.dataviz.mapdesc'),
            imgArr: [dataVizMap],
          },
        ],
        descriptionDetails: {
          paragraphs: [
            i18n('projects.dataviz.detailsdesc'),
          ],
          bullets: [
            i18n('projects.dataviz.bullet1'),
            i18n('projects.dataviz.bullet2'),
            i18n('projects.dataviz.bullet3'),
            i18n('projects.dataviz.bullet4'),
          ],
        },
      },
      {
        id: "swan-lessons",
        companyName: "Swan Lessons",
        type: "Professional",
        category: ["Frontend", "UI/UX", "Web Dev"],
        shortDescription:
          i18n('projects.swanlessons.description'),
        websiteLink:
          "https://swanlessons.vercel.app/",
        githubLink: "https://github.com/kaylan44/swan-teacher",
        techStack: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Sanity"],
        startDate: new Date("2026-04-01"),
        endDate: new Date("2026-04-15"),
        companyLogoImg: swanHomepage,
        pagesInfoArr: [
          {
            title: i18n('projects.tabs.desktopOverview'),
            description:
              i18n('projects.swanlessons.desktopdesc'),
            imgArr: [swanDesktop1, swanDesktop2],
          },
          {
            title: i18n('projects.tabs.mobileOverview'),
            description:
              i18n('projects.swanlessons.mobiledesc'),
            imgArr: [swanMobile],
          },
        ],
        descriptionDetails: {
          paragraphs: [
            i18n('projects.swanlessons.detailsdesc'),
          ],
          bullets: [
            i18n('projects.swanlessons.bullet1'),
            i18n('projects.swanlessons.bullet2'),
            i18n('projects.swanlessons.bullet3'),
            i18n('projects.swanlessons.bullet4'),
            i18n('projects.swanlessons.bullet5'),
          ],
        },
      },
      {
        id: "andromeda",
        companyName: "Andromeda Italian Restaurant",
        type: "Personal",
        category: ["Mobile Dev", "UI/UX"],
        shortDescription:
          i18n('projects.andromeda.description'),
        websiteLink:
          "https://andromeda-italia.vercel.app/",
        githubLink: "https://github.com/kaylan44/andromeda-italia",
        techStack: ["React", "Next.js", "Tailwind CSS"],
        startDate: new Date("2026-03-01"),
        endDate: new Date("2022-03-10"),
        companyLogoImg: andromedaHomepage,
        pagesInfoArr: [
          {
            title: i18n('projects.tabs.desktopOverview'),
            description:
              i18n('projects.andromeda.desktopdesc'),
            imgArr: [andromedaHomepage, andromedadesktop1, andromedadesktop2],
            videoSrc: "/projects/andromeda/andromeda-video-desktop.mp4",
          },
          {
            title: i18n('projects.tabs.mobileOverview'),
            description:
              i18n('projects.andromeda.mobiledesc'),
            imgArr: [andromedamobilefolio],
            videoSrc: "/projects/andromeda/andromeda-video-mobile.mp4",
          },
        ],
        descriptionDetails: {
          paragraphs: [
            i18n('projects.andromeda.detailsdesc'),
          ],
          bullets: [
            i18n('projects.andromeda.bullet1'),
            i18n('projects.andromeda.bullet2'),
            i18n('projects.andromeda.bullet3'),
            i18n('projects.andromeda.bullet4')
          ],
        },
      },
      {
        id: "bali-jewelry",
        companyName: "Bali Jewelry",
        type: "Professional",
        category: ["Shopify", "UI/UX", "Web Dev"],
        shortDescription:
          i18n('projects.balijewelry.description'),
        websiteLink:
          "https://gabyjewelry.myshopify.com/",
        techStack: ["Shopify", "Liquid"],
        startDate: new Date("2026-01-01"),
        endDate: new Date("2022-01-15"),
        companyLogoImg: balijewelryhome,
        pagesInfoArr: [
          {
            title: i18n('projects.tabs.desktopOverview'),
            description:
              i18n('projects.balijewelry.desktopdesc'),
            imgArr: [],
            arcadeSrc: "https://demo.arcade.software/1m80zVyE9TuNDnaf6PcI?embed&embed_mobile=tab&embed_desktop=inline&show_copy_link=true",
          },
          {
            title: i18n('projects.tabs.mobileOverview'),
            description:
              i18n('projects.balijewelry.mobiledesc'),
            imgArr: [],
            arcadeSrc: "https://demo.arcade.software/xyLgIw9sOKnV0WAUl75M?embed&embed_mobile=tab&embed_desktop=inline&show_copy_link=true",
          },
        ],
        descriptionDetails: {
          paragraphs: [
            i18n('projects.balijewelry.detailsdesc'),
          ],
          bullets: [
            i18n('projects.balijewelry.bullet1'),
            i18n('projects.balijewelry.bullet2'),
            i18n('projects.balijewelry.bullet3'),
            i18n('projects.balijewelry.bullet4')
          ],
        },
      },
      // {
      //   id: "next-dashboard",
      //   companyName: "Next Dashboard",
      //   type: "Personal",
      //   category: ["Mobile Dev", "Full Stack", "UI/UX", "Backend"],
      //   shortDescription:
      //     i18n('projects.nextdashboard.description'),
      //   websiteLink:
      //     "https://nextjs-dashboard-app-three-delta.vercel.app/",
      //   techStack: ["React", "Next.js", "PostgreSQL"],
      //   startDate: new Date("2026-01-15"),
      //   endDate: new Date("2022-01-30"),
      //   companyLogoImg: dashdesktop1,
      //   pagesInfoArr: [
      //     {
      //       title: "Desktop Overview",
      //       description:
      //         i18n('projects.nextdashboard.desktopdesc'),
      //       imgArr: [dashdesktop1, dashdesktop2, dashdesktop3],
      //     },
      //     {
      //       title: "Mobile Overview",
      //       description:
      //         i18n('projects.nextdashboard.mobiledesc'),
      //       imgArr: [dashmobile],
      //     },
      //   ],
      //   descriptionDetails: {
      //     paragraphs: [
      //       i18n('projects.nextdashboard.detailsdesc'),
      //     ],
      //     bullets: [
      //       i18n('projects.nextdashboard.bullet1'),
      //       i18n('projects.nextdashboard.bullet2'),
      //       i18n('projects.nextdashboard.bullet3'),
      //       i18n('projects.nextdashboard.bullet4'),
      //       i18n('projects.nextdashboard.bullet5')
      //     ],
      //   },
      // },
    ]
  )
}


export async function getProjects(): Promise<ProjectInterface[]> {
  const projects = await createProjects();
  return projects;
}

export async function getFeaturedProjects(): Promise<ProjectInterface[]> {
  const projects = await getProjects();
  return projects.slice(0, 6);
}