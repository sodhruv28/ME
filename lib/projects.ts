import type { categories } from "./categories";

export type Category = keyof typeof categories;

export type ProjectMedia = {
  type: "image" | "video";
  src: string;
  alt: string;
  width: number;
  height: number;
  poster?: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  industry: string;
  categories: Category[];
  disciplines?: string[];
  featured: boolean;
  desc: string;
  overview: string[];
  modules: { title: string; features: string[] }[];
  stack: string[];
  technologies: Record<string, string[]>;
  architecture: string;
  contribution?: string;
  challenge?: string;
  outcome?: string;
  media?: ProjectMedia[];
  liveUrl?: string;
  playStoreUrl?: string;
};

export const projects: Project[] = [
  {
    id: "01",
    slug: "aid-link",
    title: "Aid-Link",
    subtitle: "Enterprise Procurement & Contract Management Ecosystem",
    industry: "Procurement",
    categories: ["full-stack", "enterprise"],
    featured: true,
    desc: "An enterprise procurement ecosystem that brings tender discovery, bid management, supplier coordination, contract administration and document automation into a connected suite of applications.",
    overview: ["Aid-Link supports procurement teams and suppliers throughout the tender lifecycle, from discovering opportunities to managing bids, evaluating responses and maintaining supplier contracts.", "The ecosystem includes multiple applications and services covering public tender aggregation, procurement workflows, supplier management, contract administration, external integrations and automated communication."],
    modules: [
      {
        title: "Public Tenders",
        features: ["Tender discovery and aggregation", "Automated collection of procurement notices", "Searchable tender catalogue", "Supplier preferences", "Subscription management", "Email alerts", "Import reporting", "Administrative monitoring"]
      },
      {
        title: "Tender Management System — TMS",
        features: ["Tender creation and management", "Bid submission workflows", "Supplier response management", "Document handling", "Communication workflows", "Award decisions", "Tender archiving"]
      },
      {
        title: "Tender Notice Board — TNB",
        features: ["Supplier-facing tender information", "Tender opportunity browsing", "Procurement notice publication", "Supplier participation workflows", "Tender-related document access"]
      },
      {
        title: "Contract Lifecycle Management — CLM",
        features: ["Contract imports", "Supplier agreement management", "Document storage", "Extracted-text searching", "Renewal reminders", "Termination letter generation", "Signature requests", "Spreadsheet and PDF exports", "Configurable DocuSign integration"]
      },
      {
        title: "Tender Engine",
        features: ["Danish and European procurement workflows", "Tender deadlines", "Supplier declarations", "Bid opening and evaluation", "Award records", "EU notice formats", "XML and XSLT document processing"]
      },
      {
        title: "Monday.com Integration",
        features: ["OAuth-based integration", "GraphQL communication", "Board item synchronization", "Procurement workflow integration", "External platform connectivity"]
      },
      {
        title: "Marketing Motor",
        features: ["Contact list processing", "Email syntax validation", "Mail domain verification", "Scheduled campaigns", "Batch processing", "Bounce handling", "Brevo API integration"]
      },
      {
        title: "Tender Scrapers and Automation",
        features: ["Automated tender collection", "C#/.NET-based processing", "Browser automation", "HTML parsing", "Scraper monitoring", "Windows scraper agent"]
      }
    ],
    stack: ["React", "Node.js", "MongoDB", ".NET"],
    architecture: "The tender management and notice board interfaces share an API for bids, messages, documents and awards. Collection tools feed a searchable catalogue. The contract application indexes extracted document text, while a separate monday.com integration synchronizes board items through GraphQL.",
    technologies: {
      Frontend: ["React.js", "JavaScript", "Redux Toolkit", "Material UI"],
      Backend: ["Node.js", "Express.js"],
      Automation: ["C#", ".NET", "Selenium", "AngleSharp", "HtmlAgilityPack"],
      Integrations: ["GraphQL", "OAuth", "JWT", "Monday.com SDK", "Stripe", "DocuSign", "Brevo", "Nodemailer"],
      "Document processing": ["ExcelJS", "PDFKit", "pdfmake", "DOCX", "JSZip", "XML", "XSLT"],
      Testing: ["Playwright", "axe-core"],
      Database: ["MongoDB", "Mongoose"]
    },
    liveUrl: "https://aid-link.com/",
    media: [
      {
        type: "image",
        src: "/projects/aid-link.png",
        alt: "Aid-Link public tender subscription and pricing page",
        width: 1920,
        height: 1080
      }
    ],
    outcome: "The collection system covered 32 international sources. One recorded run processed 1,732 tenders from 27 sources in 1 hour and 33 minutes."
  },
  {
    id: "02",
    slug: "parth-saarthi",
    title: "Parth & Saarthi",
    subtitle: "Therapy Centre Management Ecosystem",
    industry: "Healthcare",
    categories: ["mobile", "full-stack"],
    featured: true,
    desc: "A healthcare management ecosystem connecting therapy centres, therapists and families through mobile applications and centralized administrative tools.",
    overview: ["Parth and Saarthi help therapy centres coordinate appointments, maintain session records, track progress and manage day-to-day operations across connected mobile and administrative applications.", "The ecosystem includes Flutter applications, a web-based administrative panel and a supporting website."],
    modules: [
      {
        title: "Appointments & care",
        features: ["Therapy appointment coordination", "Session record management", "Therapist management", "Centre administration", "Progress tracking", "Progress photo management"]
      },
      {
        title: "Centre operations",
        features: ["Reports and documents", "Attendance management", "Fee management", "Announcements"]
      },
      {
        title: "Mobile tools",
        features: ["Push notifications", "Camera and media integration", "Geolocation functionality"]
      }
    ],
    stack: ["Flutter", "Supabase", "GetX"],
    architecture: "Flutter clients use GetX for state and Supabase for shared records. Staff manage centre operations in a Flutter Web panel. OneSignal delivers notifications, and a separate Next.js website introduces the service.",
    technologies: {
      Mobile: ["Flutter", "Dart", "GetX", "Supabase", "OneSignal", "Dio"],
      Maps: ["Flutter Map"],
      Web: ["Next.js", "TypeScript", "Tailwind CSS"]
    },
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.parthcare.app",
    media: [
      {
        type: "image",
        src: "/projects/parth.jpeg",
        alt: "Parth mobile sign-in screen for therapy centre users",
        width: 722,
        height: 1600
      }
    ],
    contribution: "I rebuilt Parth as a Flutter mobile app and Flutter Web admin panel with GetX and Supabase. I independently prepared release builds, signed the app and managed publication in Google Play Console.",
    outcome: "Parth was published on Google Play."
  },
  {
    id: "03",
    slug: "mypartyphotos",
    title: "MyPartyPhotos",
    subtitle: "Interactive Event Photography Platform Website",
    industry: "Event photography",
    categories: ["creative-web"],
    disciplines: ["Creative Web Development", "Frontend Development", "Web Development"],
    featured: true,
    desc: "An interactive event photography website that demonstrates AI-powered photo discovery through scroll animations, visual storytelling and responsive layouts.",
    overview: [
      "MyPartyPhotos introduces photographers, event organizers and guests to a photo discovery service. A visitor can follow a reference photo through an animated search and see how the service presents matching event images.",
      "As visitors scroll, the website explains the photographer’s workflow, introduces the service and directs visitors to the mobile and desktop downloads."
    ],
    modules: [
      {
        title: "Photo discovery",
        features: ["Interactive photo discovery demonstration", "Animated photo search sequences", "Scroll-driven visual storytelling", "Photographer workflow presentation"]
      },
      {
        title: "Frontend experience",
        features: ["Responsive desktop and mobile layouts", "GSAP animation timelines", "Smooth scrolling", "Application download links"]
      },
      {
        title: "Audience and analytics",
        features: ["Newsletter API integration", "Meta Pixel integration", "Microsoft Clarity analytics", "SEO metadata"]
      }
    ],
    stack: ["Next.js", "TypeScript", "GSAP", "Lenis"],
    architecture: "The Next.js website uses GSAP timelines and ScrollTrigger to synchronize the search demonstration with scrolling. Lenis smooths the scrolling motion. The animation illustrates the product’s AI-powered matching process using a sequence of photos.",
    technologies: {
      Frontend: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
      Animation: ["GSAP", "ScrollTrigger", "Lenis"],
      Integrations: ["Newsletter API", "Meta Pixel", "Microsoft Clarity"],
      Deployment: ["Vercel configuration"]
    },
    media: [
      {
        type: "image",
        src: "/projects/mypartyphotos.png",
        alt: "MyPartyPhotos homepage showing a reference portrait surrounded by matching event photos and app download links",
        width: 1920,
        height: 1080
      }
    ],
    liveUrl: "https://mypartyphotos.com/",
    contribution: "I built the responsive marketing website with Next.js, React and TypeScript. I created the photo discovery demonstration and synchronized its transitions with GSAP and ScrollTrigger. I integrated Lenis for smooth scrolling and adapted the layouts for desktop and mobile."
  },
  {
    id: "04",
    slug: "ak-sales-erp",
    media: [
      {
        type: "image",
        src: "/projects/ak-sales-erp.png",
        alt: "AK Sales operations dashboard with billing, quotations and stock figures redacted",
        width: 1672,
        height: 941
      }
    ],
    title: "AK Sales ERP & CRM",
    subtitle: "Enterprise Resource & Operations Management",
    industry: "Manufacturing",
    categories: ["full-stack", "enterprise"],
    featured: true,
    desc: "An integrated business management platform connecting customer enquiries, quotations, production, inventory, invoicing and field-service operations.",
    overview: ["AK Sales ERP & CRM centralizes business workflows across sales, manufacturing, inventory and administration.", "The platform allows teams to manage operational records from initial customer enquiries through quotation, production, delivery and after-sales service."],
    modules: [
      {
        title: "Sales & access",
        features: ["Customer relationship management", "Lead management", "Quotation generation", "Company and role management"]
      },
      {
        title: "Production & stock",
        features: ["Bills of materials", "Manufacturing work orders", "Job cards", "Inventory tracking", "Stock movements"]
      },
      {
        title: "Delivery & service",
        features: ["Invoice management", "Dispatch notes", "Service agreements", "Field service management"]
      },
      {
        title: "Administration & exports",
        features: ["Employee attendance", "Payroll records", "QR code generation", "PDF and spreadsheet exports"]
      }
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "MySQL"],
    architecture: "The Next.js application uses Prisma to work with MySQL records. A quotation captures the proposed sale. Bills of materials and job cards describe the production work, while stock movements and dispatch notes record fulfillment.",
    technologies: {
      Web: ["Next.js", "React.js", "TypeScript"],
      Database: ["Prisma ORM", "MySQL"],
      Validation: ["Zod"],
      Interface: ["Tailwind CSS", "Radix UI"],
      Communication: ["Nodemailer"],
      Exports: ["jsPDF", "SheetJS"]
    }
  },
  {
    id: "05",
    slug: "cylinder-detection",
    media: [
      {
        type: "image",
        src: "/projects/cylinder-detection.png",
        alt: "CylinderWatch video upload with a sample cylinder detection and inspection mode options",
        width: 1920,
        height: 1080
      }
    ],
    title: "Cylinder Detection & Truck Inspection",
    subtitle: "AI-Powered Computer Vision Prototype",
    industry: "Industrial inspection",
    categories: ["ai"],
    featured: true,
    desc: "A computer vision prototype that processes recorded footage to detect, track and count cylinders while supporting visual inspection workflows.",
    overview: ["The application uses object detection, tracking and video processing to help reviewers examine cylinder movement and identify potential inspection issues in recorded footage.", "Users can upload video, configure the counting region, monitor processing jobs and review annotated results through a web interface."],
    modules: [
      {
        title: "Detection & tracking",
        features: ["Video upload and processing", "YOLO-based object detection", "Cylinder counting", "Object tracking", "Counting area calibration", "Annotated video generation"]
      },
      {
        title: "Inspection & review",
        features: ["Number plate recognition", "Wheel chock inspection", "Experimental damage analysis", "Processing job monitoring", "Detection result visualization"]
      }
    ],
    stack: ["Python", "YOLO", "OpenCV", "FastAPI"],
    architecture: "The React interface submits video jobs to FastAPI. YOLO locates cylinders in frames and ByteTrack follows them across frames. Reviewers can adjust the counting region and inspect annotated footage alongside job results. Damage analysis is experimental.",
    technologies: {
      Backend: ["Python", "FastAPI"],
      "Computer vision": ["PyTorch", "Ultralytics YOLO", "OpenCV", "ByteTrack", "EasyOCR"],
      Processing: ["NumPy", "FFmpeg"],
      Web: ["React.js", "TypeScript", "Vite", "Recharts"]
    }
  },
  {
    id: "06",
    slug: "marif",
    media: [
      {
        type: "image",
        src: "/projects/marif.png",
        alt: "Marif salon booking homepage with mobile service previews and app download links",
        width: 1920,
        height: 1080
      }
    ],
    title: "Marif",
    subtitle: "Salon Booking & Service Management Platform",
    industry: "Beauty & wellness",
    categories: ["mobile", "full-stack"],
    featured: true,
    desc: "A multi-platform salon booking ecosystem connecting customers, service providers and administrators through integrated mobile and web applications.",
    overview: ["Marif supports salon discovery, appointment booking, staff scheduling and service management across customer-facing mobile applications and administrative web portals.", "The platform includes multilingual interfaces, payment workflows, location-based functionality and customer communication tools."],
    modules: [
      {
        title: "Booking & scheduling",
        features: ["Salon discovery", "Appointment booking", "Provider dashboards", "Administrative dashboards", "Staff scheduling", "Service menu management"]
      },
      {
        title: "Commerce",
        features: ["Promotions", "Gift cards", "Invoice management", "Refund workflows", "Payment integration"]
      },
      {
        title: "Communication & localization",
        features: ["SMS and WhatsApp communication", "Push notifications", "Maps and geolocation", "Arabic and English localization"]
      }
    ],
    stack: ["Flutter", "Laravel", "Next.js", "Firebase"],
    architecture: "Customers book through Flutter. Staff manage availability and services through Next.js portals backed by Laravel. Stripe supports payment workflows, Twilio handles customer messages and Firebase Cloud Messaging delivers push notifications.",
    technologies: {
      Mobile: ["Flutter", "Dart", "GetX"],
      Web: ["Next.js", "React.js", "TypeScript"],
      Backend: ["PHP", "Laravel", "Laravel Sanctum"],
      Integrations: ["Stripe", "Twilio", "Firebase Cloud Messaging", "Google Maps"],
      Infrastructure: ["AWS SDK", "Sentry"]
    }
  },
  {
    id: "07",
    slug: "ftd-innovations",
    title: "FTD Innovations",
    subtitle: "Drone & Defence Commercial Platform",
    industry: "Drones & defence",
    categories: ["creative-web", "full-stack"],
    featured: false,
    desc: "A commercial product website presenting drone technologies, enterprise solutions and product integration options through interactive product experiences.",
    overview: ["FTD Innovations provides a digital product catalogue for enterprise buyers and developers, combining detailed product information, interactive storytelling and integrated enquiry workflows."],
    modules: [
      {
        title: "Product experience",
        features: ["Product catalogue", "Product detail pages", "Interactive product presentations", "Scroll-triggered animations", "SVG motion paths", "Coverflow-style product sliders"]
      },
      {
        title: "Commercial enquiries",
        features: ["Responsive viewport scaling", "Enterprise enquiry forms", "Brochure requests", "Express.js email service", "Amazon SES integration"]
      }
    ],
    stack: ["Next.js", "TypeScript", "GSAP", "AWS SES"],
    architecture: "Next.js renders the catalogue and product pages. GSAP controls scroll sequences and SVG paths. A separate Express service prepares enquiry and brochure emails for Amazon SES.",
    technologies: {
      Web: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
      Motion: ["GSAP", "Framer Motion"],
      Forms: ["React Hook Form"],
      Backend: ["Node.js", "Express.js", "Amazon SES"]
    },
    liveUrl: "https://ftd-innovations.com/",
    media: [
      {
        type: "image",
        src: "/projects/ftd.png",
        alt: "FTD product catalogue with a coverflow slider for drone components",
        width: 1920,
        height: 1080
      }
    ],
    contribution: "I developed the commercial website in Next.js and TypeScript, including GSAP scroll sequences, SVG motion paths and a coverflow product slider.",
    challenge: "Fixed-width canvases needed to scale with the viewport. I used a custom useViewportScale hook and adjusted the transform origin to keep the scene aligned across screen sizes."
  },
  {
    id: "08",
    slug: "sarab-dynamics",
    title: "Sarab Dynamics",
    subtitle: "Multilingual Autonomous Systems Website",
    industry: "Autonomous systems",
    categories: ["creative-web", "full-stack"],
    featured: false,
    desc: "A multilingual commercial website presenting autonomous systems and enterprise products to Arabic and English-speaking audiences.",
    overview: ["Sarab Dynamics combines a localized product catalogue, interactive product presentations and integrated enquiry functionality within a responsive web application."],
    modules: [
      {
        title: "Localized catalogue",
        features: ["Arabic and English localization", "Right-to-left interface support", "Product catalogue", "Product detail pages", "Enterprise product presentations", "Interactive transitions"]
      },
      {
        title: "Commercial enquiries",
        features: ["Contact forms", "Brochure enquiries", "Express.js email service", "Amazon SES integration"]
      }
    ],
    stack: ["Next.js", "i18next", "Express.js", "AWS SES"],
    architecture: "The React interface uses i18next for language selection and switches reading direction for Arabic. Product presentations use GSAP and Framer Motion. Express handles contact and brochure requests with Amazon SES.",
    technologies: {
      Web: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
      Localization: ["i18next", "React i18next"],
      Motion: ["GSAP", "Framer Motion"],
      Backend: ["Express.js", "Amazon SES"]
    }
  },
  {
    id: "09",
    slug: "mycardio-connect",
    title: "MyCardio Connect",
    subtitle: "Healthcare Product & Lead Management Platform",
    industry: "Healthcare",
    categories: ["full-stack"],
    featured: false,
    desc: "A healthcare product website with integrated demo requests, lead management, email notifications and authenticated administrative tools.",
    overview: ["MyCardio Connect helps prospective customers understand a cardiac care product and communicate with its team through structured enquiry and demonstration request workflows.", "The application validates submissions, stores leads and allows authorized administrators to review incoming requests."],
    modules: [
      {
        title: "Product & enquiries",
        features: ["Healthcare product presentation", "Service information", "Demo request forms", "Contact management"]
      },
      {
        title: "Lead management",
        features: ["Server-side input validation", "PostgreSQL lead storage", "Email notifications", "Administrative authentication", "Lead review dashboard", "Responsive design"]
      }
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Docker"],
    architecture: "Next.js validates demo requests on the server and stores leads in PostgreSQL. Email alerts notify staff, and authenticated administrators can review submissions in the dashboard.",
    technologies: {
      Web: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "GSAP"],
      Database: ["PostgreSQL"],
      Email: ["Nodemailer", "SMTP", "Resend"],
      Infrastructure: ["Docker Compose"]
    }
  },
];
