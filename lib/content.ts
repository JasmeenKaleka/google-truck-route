import {
  BookOpen,
  Cable,
  CircleDollarSign,
  Compass,
  Fuel,
  Globe2,
  ShieldAlert,
  Truck
} from "lucide-react";

export const brand = {
  name: "Google Truck Route",
  location: "North America",
  totalViews: "",
  subscribers: "2.45K+",
  email: "calgarylife22@gmail.com",
  youtube: "https://www.youtube.com/@googletruckroute",
  whatsapp: "https://whatsapp.com/channel/0029VaEm1Zc5Ui2QSG0z780e",
  instagram: "https://instagram.com/googletruckroute",
  tiktok: "https://tiktok.com/@googletruckroute",
  facebook: "https://facebook.com/share/17SNgUJsSh",
  tvcWebsite: "https://example.com/tvc"
};

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://google-truck-route.vercel.app",
  description: "Practical trucking education, consultation, and industry updates for drivers across North America.",
  supportEmail: brand.email
};

export const audienceMetric = brand.totalViews
  ? { label: "Total Views", value: brand.totalViews }
  : { label: "Subscribers", value: brand.subscribers };

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/videos", label: "Videos" },
  { href: "/insights", label: "Insights" },
  { href: "/dispatch-course", label: "Dispatch Course" },
  { href: "/consultation", label: "Consultation" },
  { href: "/contact", label: "Contact" }
];

export const topics = [
  {
    title: "Company Driver vs Owner Operator",
    body: "Clear comparisons on risk, control, cash flow, maintenance exposure, and lifestyle.",
    icon: Truck
  },
  {
    title: "Trucking Salary Reality",
    body: "Practical income expectations after deductions, unpaid time, taxes, and road expenses.",
    icon: CircleDollarSign
  },
  {
    title: "Canadian Trucking Industry",
    body: "Real context for newcomers learning regulations, carriers, weather, and regional freight.",
    icon: Compass
  },
  {
    title: "Freight Economics",
    body: "How rates, lanes, brokers, capacity, and market cycles affect drivers on the ground.",
    icon: Cable
  },
  {
    title: "Cross Border Trucking",
    body: "Canada and USA road realities, paperwork pressure, inspections, and planning habits.",
    icon: Globe2
  },
  {
    title: "Lease Purchase Risks",
    body: "A grounded look at contracts, payments, repair liability, and exit problems.",
    icon: ShieldAlert
  },
  {
    title: "Fuel Costs",
    body: "Why fuel management, routing, idle time, and surcharge math can decide profitability.",
    icon: Fuel
  },
  {
    title: "Industry Truths",
    body: "Straight talk on dispatch pressure, detention, fatigue, expectations, and discipline.",
    icon: BookOpen
  }
];

export const videos = [
  {
    title: "Company Driver or Owner Operator: What Actually Changes",
    category: "Career Decisions",
    duration: "14:28",
    summary: "Risk, freedom, fixed costs, and the hidden math behind both paths."
  },
  {
    title: "The Real Cost of Running a Truck in Canada",
    category: "Freight Economics",
    duration: "18:05",
    summary: "Fuel, insurance, tires, maintenance, payments, and the cash buffer drivers need."
  },
  {
    title: "Cross Border Trucking: Canada to USA Basics",
    category: "Cross Border",
    duration: "11:42",
    summary: "Border documents, inspection mindset, load timing, and road planning."
  },
  {
    title: "Lease Purchase Warning Signs",
    category: "Industry Truths",
    duration: "16:36",
    summary: "What to read before signing and why weekly deductions matter."
  },
  {
    title: "New Driver Expectations in Canadian Trucking",
    category: "Newcomers",
    duration: "12:19",
    summary: "Training, first-year learning curves, weather, patience, and safety habits."
  },
  {
    title: "Fuel Saving Habits That Protect Profit",
    category: "Operations",
    duration: "09:54",
    summary: "Simple operating decisions that compound over thousands of miles."
  }
];

export const testimonials = [
  {
    quote: "The advice feels like it comes from the road, not from an office brochure.",
    name: "New long-haul driver"
  },
  {
    quote: "Helped me understand the real numbers before thinking about my own truck.",
    name: "Owner operator candidate"
  },
  {
    quote: "Calm, direct explanations. No hype, just useful trucking context.",
    name: "Cross-border driver"
  }
];

export const insights = [
  {
    title: "What New Drivers Should Know Before Their First Winter",
    date: "Driver Guide",
    excerpt: "Winter trucking in Canada rewards patience, route awareness, and knowing when not to rush."
  },
  {
    title: "Why Gross Revenue Is Not Take-Home Income",
    date: "Money Reality",
    excerpt: "A strong week on paper can shrink quickly once fuel, deductions, repairs, and downtime enter the picture."
  },
  {
    title: "The Quiet Skill of Choosing Better Loads",
    date: "Operations",
    excerpt: "Good decisions often come from understanding lanes, timing, reload options, and risk."
  }
];
