export type FabricCategory =
  | "Grey Shirting"
  | "Polyester Knits"
  | "Cotton Fabrics";

export const COMPANY_INFO = {
  name: "Radhe Radhe Synthetics Pvt. Ltd.",
  shortName: "Radhe Radhe Synthetics",
  established: 2000,
  primaryEmail: "Radheradhesynthetics@gmail.com",
  secondaryEmail: "info@radheradhesynthetics.in",
  phonePlaceholder: "[INSERT_CLIENT_PHONE_NUMBER]",
  whatsappHref:
    "https://wa.me/?text=Hello%20Radhe%20Radhe%20Synthetics%2C%20I%20would%20like%20to%20request%20a%20bulk%20grey%20fabric%20quote.",
  headOffice: {
    label: "Head Office (Mumbai)",
    address:
      "5th Floor, Office No. 508, Accord Classic, Village Pahadi Eksar, Next to Anupam Theatre, Goregaon East, Mumbai – 400063",
  },
  manufacturingUnit: {
    label: "Manufacturing Unit (Bhiwandi)",
    address:
      "Survey No. 22/27, Gala No. 1, Warghede Compound (Near Laxmi Compound), Opposite Indian Oil Petrol Pump, Shelar, Bhiwandi-Wada Road, Khoni, Bhiwandi, Thane, Maharashtra – 421308",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Fabrics", href: "/fabrics" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

export const HERO_TRUST_ITEMS = [
  "25+ Years Legacy",
  "100 Shirting Looms",
  "24 Knitting Machines",
  "Grey (Unfinished) Only",
] as const;

export const KPI_METRICS = [
  {
    value: "25+",
    label: "Years of Legacy (Est. 2000)",
    tag: "HERITAGE",
    detail: "Three-generation grey fabric manufacturing stewardship",
  },
  {
    value: "3.5–4L m",
    label: "Monthly Shirting Capacity",
    tag: "WEAVING OUTPUT",
    detail: "High-uniformity grey (unfinished) shirting",
  },
  {
    value: "50–60T",
    label: "Monthly Knitting Capacity",
    tag: "KNIT OUTPUT",
    detail: "Unfinished single & double jersey grey circular knits",
  },
  {
    value: "124",
    label: "Looms & Circular Knitting Machines",
    tag: "BHIWANDI MILL",
    detail: "100 Sulzer/Rapier looms + 24 circular knitting machines",
  },
] as const;

export interface FabricCardData {
  id: string;
  division: "weaving" | "knitting";
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  fibers: string;
  machinery: string;
  monthlyOutput: string;
  moq: string;
  leadTime: string;
  constructions: string[];
  applications: string[];
  ctaLabel: string;
  categoryValue: FabricCategory;
}

export const FABRIC_PORTFOLIO: FabricCardData[] = [
  {
    id: "grey-shirting",
    division: "weaving",
    badge: "WOVEN DIVISION • GREY ONLY",
    title: "Fancy Grey Shirting Fabrics (Woven, Unfinished)",
    subtitle:
      "Exclusively manufactured and supplied in unfinished grey (greige) loom state for bulk apparel buyers and wholesale converters.",
    image: "/images/grey-shirting-rolls.webp",
    imageAlt: "Stacked grey unfinished woven shirting fabric rolls in textile mill warehouse",
    fibers: "Polyester & Cotton (Grey / Unfinished)",
    machinery: "100 Advanced Looms — Sulzer (PU Looms) & Rapier (SM-93)",
    monthlyOutput: "3.5 Lakh – 4 Lakh Metres / Month",
    moq: "500 kg",
    leadTime: "Delivery timelines depend on order size and fabric specifications.",
    constructions: [
      "Plain & Poplin Grey Shirting",
      "Twill & Structured Grey Weaves",
      "Dobby & Fancy Grey Shirting",
      "Poly-Cotton & 100% Cotton Grey Blends",
    ],
    applications: [
      "Formal & Casual Shirting",
      "Uniforms & Institutional",
      "Wholesale Grey Converters",
    ],
    ctaLabel: "Inquire for Grey Shirting",
    categoryValue: "Grey Shirting",
  },
  {
    id: "knitted-fabrics",
    division: "knitting",
    badge: "KNITTING DIVISION • GREY ONLY",
    title: "Grey Knitted Fabrics (Unfinished Garment & Activewear)",
    subtitle:
      "Exclusively supplied in unfinished grey state with consistent GSM and loop recovery across Single Jersey and Double Jersey constructions.",
    image: "/images/knitted-fabric-textiles.webp",
    imageAlt: "Close-up of unfinished grey circular knitted polyester and cotton fabric rolls",
    fibers: "Polyester (Garment & Activewear) & Cotton — Grey (Unfinished)",
    machinery: "24 Circular Knitting Machines (Single Jersey & Double Jersey)",
    monthlyOutput: "50 – 60 Tonnes / Month",
    moq: "1 Tonne Minimum",
    leadTime: "Delivery timelines depend on order size and fabric specifications.",
    constructions: [
      "Grey Single Jersey (Polyester & Cotton)",
      "Grey Double Jersey & Interlock",
      "Grey Activewear Performance Knits",
      "Grey Pique, Rib & Structured Knits",
    ],
    applications: [
      "Sportswear & Activewear",
      "T-Shirts & Casualwear",
      "Bulk Garment Manufacturers",
    ],
    ctaLabel: "Inquire for Grey Knits",
    categoryValue: "Polyester Knits",
  },
];

export const INFRASTRUCTURE_DIVISIONS = [
  {
    tag: "DIVISION 01 • BHIWANDI",
    title: "Weaving Division (100 Looms)",
    description:
      "High-volume grey (unfinished) shirting production engineered for uniform pick density and crisp selvedge stability across bulk runs.",
    machines: ["Sulzer (PU Looms)", "Rapier (SM-93)"],
    metrics: [
      { label: "Total Installed Looms", value: "100 Units" },
      { label: "Monthly Output", value: "3.5–4 Lakh Metres" },
      { label: "Minimum Order Qty", value: "500 kg" },
    ],
  },
  {
    tag: "DIVISION 02 • BHIWANDI",
    title: "Knitting Division (24 Circular Machines)",
    description:
      "Precision grey Single Jersey & Double Jersey circular knitting engineered for consistent GSM, clean loop geometry, and high-yield garment supply.",
    machines: ["Wellknit", "Pai Lung", "Bai Yuan", "Welltex", "Unitex"],
    metrics: [
      { label: "Circular Machines", value: "24 Units" },
      { label: "Monthly Output", value: "50–60 Tonnes" },
      { label: "Minimum Order Qty", value: "1 Tonne Minimum" },
    ],
  },
] as const;

export const QUALITY_PILLARS = [
  {
    step: "01",
    title: "Lot-Verified Yarn Sourcing",
    detail: "Consistent yarn denier, twist, and count inspection before warping or creel loading.",
  },
  {
    step: "02",
    title: "Calibrated Tension & Loop Control",
    detail: "Continuous beam tension and circular feeder calibration to prevent barre and reed marks.",
  },
  {
    step: "03",
    title: "GSM, Reed-Pick & Defect Inspection",
    detail: "Every grey roll undergoes illuminated inspection tables for width, weight, and flaw grading.",
  },
  {
    step: "04",
    title: "Moisture-Safe Packing & Dispatch",
    detail: "Tagged grey roll packing from Bhiwandi with pan-India transport coordination.",
  },
] as const;

export const LEGACY_MILESTONES = [
  {
    year: "2000",
    title: "Foundation in Textile Manufacturing",
    description:
      "Founded by Mr. Manakchand Rameshwar Agarwal with a singular focus on honest grey fabric quality and reliable mill supply.",
  },
  {
    year: "2008–2016",
    title: "Weaving & Family Stewardship Expansion",
    description:
      "Expanded alongside Mrs. Kalawati Devi Agarwal and Mr. Kamal Kishore Agarwal, scaling Bhiwandi weaving capacity with Sulzer PU and Rapier SM-93 looms.",
  },
  {
    year: "2018–Present",
    title: "Circular Knitting & Modern Scale",
    description:
      "Under third-generation Director Mr. Hitesh Agarwal, integrated 24 circular knitting machines (Wellknit, Pai Lung, Bai Yuan, Welltex, Unitex) delivering 124-machine scale.",
  },
] as const;

export const CORE_VALUES = [
  {
    index: "01",
    title: "Commitment to Quality",
    description:
      "Rigorous yarn inspection, calibrated loom tension, and consistent GSM control across every grey batch dispatched from Bhiwandi.",
  },
  {
    index: "02",
    title: "Ethical Business Practices",
    description:
      "Transparent specifications, honest weight and metreage accounting, and dependable delivery commitments with zero surprises.",
  },
  {
    index: "03",
    title: "Long-Term Client Relationships",
    description:
      "Built to serve recurring wholesale buyers, garment exporters, and fabric converters with dedicated monthly capacity allocation.",
  },
  {
    index: "04",
    title: "Tradition with Innovation",
    description:
      "Combining over 25 years of family textile stewardship with modern Sulzer, Rapier, and multi-brand circular knitting precision.",
  },
] as const;

export const CLIENT_SECTORS = [
  "Domestic Shirting & Apparel Brands",
  "Garment Export Houses",
  "Wholesale Grey Fabric Buyers",
  "Activewear & Athleisure Labels",
  "Institutional & Uniform Suppliers",
  "Wholesale Fabric Converters",
] as const;

export const FAQ_ITEMS = [
  {
    question: "Do you supply grey (unfinished) fabrics only?",
    answer:
      "Yes. Radhe Radhe Synthetics Pvt. Ltd. exclusively manufactures and supplies grey (unfinished) fabrics—both woven grey shirting and circular grey knitted fabrics in polyester and cotton. We do not supply dyed, printed, bleached, or finished fabrics.",
  },
  {
    question: "What are your minimum order quantities (MOQs)?",
    answer:
      "Our minimum order quantity is 500 kg for Woven Grey Shirting Fabrics and 1 Tonne minimum for Grey Circular Knitted Fabrics (Polyester and Cotton).",
  },
  {
    question: "What are your delivery timelines?",
    answer:
      "Delivery timelines depend on order size and fabric specifications. Please share your target quantity and weave or knit construction for an accurate dispatch schedule.",
  },
  {
    question: "What is your monthly production capacity?",
    answer:
      "Across our Bhiwandi facility, our 100 weaving looms produce 3.5–4 Lakh metres of grey shirting per month, while our 24 circular knitting machines deliver 50–60 tonnes of grey knitted fabric every month.",
  },
  {
    question: "How can we request grey fabric samples or place a bulk order?",
    answer:
      "Submit your requirements through our Contact page inquiry form, email Radheradhesynthetics@gmail.com, or message us directly on WhatsApp with your fabric construction, blend, GSM or reed-pick specs, and target monthly volume.",
  },
  {
    question: "Can we visit your Bhiwandi mill or Mumbai head office?",
    answer:
      "Yes. Buyers and merchandising teams are welcome to inspect grey fabric swatches at our Goregaon East, Mumbai head office or schedule a mill floor walkthrough at our Bhiwandi manufacturing unit.",
  },
] as const;
