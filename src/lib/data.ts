/**
 * All website copy lives here. Source: "Kemet Marketing Solutions: Website Content (USA Edition)".
 * Anything marked PLACEHOLDER is shown highlighted on the site; see PLACEHOLDERS.md for the full list.
 */

export const cta = {
  primary: { label: "Book a Free Strategy Call", href: "/contact#book" },
  secondary: { label: "Get a Free Marketing Audit", href: "/contact#book" },
  nav: { label: "Book a Call", href: "/contact#book" },
};

export const contact = {
  email: "sales@kemetmediagroup.com",
  phone: "+1 (559) 712-8024",
  phoneHref: "tel:+15597128024",
  address: "777 Minnewawa Ave, Suite 8",
  city: "Clovis, CA 93612, United States",
  mapUrl: "https://maps.app.goo.gl/4r6xZog2PqCbRTdJA",
  hours: "Mon to Fri, 9 AM to 6 PM PT",
  offices: ["USA", "KSA", "UAE", "Egypt"],
  // PLACEHOLDER: booking calendar link (Calendly, HubSpot, etc.)
  calendarUrl: "#",
  // PLACEHOLDER: WhatsApp number, e.g. https://wa.me/15597128024
  whatsappUrl: "#",
  company: "Kemet Publishing & Media Inc.",
  certification: "California Certified Small Business",
};

/** Office list shown on About, Contact and the footer. code matches a flag in components/Flags.tsx */
export type Location = {
  code: string;
  label: string;
  city: string;
  lines: string[];
  href?: string;
  note?: string;
  placeholderLines?: string[];
};

export const locations: Location[] = [
  {
    code: "USA",
    label: "United States (HQ)",
    city: "Clovis, CA",
    lines: ["777 Minnewawa Ave, Suite 8", "Clovis, CA 93612", "+1 (559) 712-8024", "Mon to Fri, 9 AM to 6 PM PT"],
    href: "https://maps.app.goo.gl/4r6xZog2PqCbRTdJA",
  },
  {
    code: "UAE",
    label: "United Arab Emirates",
    city: "Sharjah, UAE",
    lines: ["Sharjah, UAE", "Mon to Fri, 9 AM to 6 PM GST"],
    note: "Opening January 2027",
  },
  {
    code: "KSA",
    label: "Saudi Arabia",
    city: "Jeddah, KSA",
    lines: ["Jeddah, Saudi Arabia"],
  },
  {
    code: "EG",
    label: "Egypt",
    city: "Cairo, Egypt",
    lines: ["Fifth Settlement (El Tagamoa El Khames)", "New Cairo, Egypt"],
  },
];

export const socials = [
  { label: "Instagram", short: "IG", href: "https://www.instagram.com/kemetmarketingsolutions" },
  { label: "TikTok", short: "TT", href: "https://www.tiktok.com/@kemetmarketingsolutions" },
  { label: "YouTube", short: "YT", href: "https://youtube.com/@kemetmarketing" },
  { label: "Facebook", short: "FB", href: "https://www.facebook.com/kemetdigitalandsocial" },
  { label: "X", short: "X", href: "https://x.com/kemetmediagroup" },
  // PLACEHOLDER: LinkedIn company page link
  { label: "LinkedIn", short: "IN", href: "#" },
  // PLACEHOLDER: Snapchat profile link, e.g. https://www.snapchat.com/add/YOUR_USERNAME
  { label: "Snapchat", short: "SC", href: "#" },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const regions = ["United States", "UAE", "Saudi Arabia", "Egypt"];

/* ---------------------------------------------------------------- Services */

export type Service = {
  slug: string;
  index: string;
  title: string;
  /** One line used on cards, the home list and the menu. */
  short: string;
  headline: string;
  image: string;
  imagePlaceholder?: boolean;
  intro: string;
  included: { title: string; text: string }[];
  bestFor: string;
  howItWorks?: { title: string; text: string }[];
  note?: { title: string; text: string };
  cta: { label: string; href: string };
  relatedProject?: string;
  metaTitle?: string;
  metaDescription?: string;
};

export const services: Service[] = [
  {
    slug: "marketing-strategy",
    index: "01",
    title: "Strategy & Planning",
    short: "Know your market, your buyer and where to spend.",
    headline: "Marketing Strategy That Starts With Data",
    image: "/img/svc-strategy.webp",
    intro:
      "Before you spend a dollar, know who buys, why they buy and which channels reach them. We use AI analytics to turn market and customer data into a plan your team can act on.",
    included: [
      { title: "Market & competitor analysis", text: "Where you stand, where competitors are weak and where you can win." },
      { title: "Audience segmentation", text: "AI groups your buyers by demographics, behavior and intent." },
      { title: "Buying-behavior insights", text: "The triggers and objections behind a purchase decision." },
      { title: "Marketing audit", text: "A review of your current channels, spend and results." },
      { title: "Campaign roadmap", text: "Channel mix, budget split, timeline and KPIs." },
    ],
    bestFor: "Companies entering a new market, launching a product, or unsure where their budget is working.",
    cta: { label: "Get a Free Marketing Audit", href: "/contact#book" },
    relatedProject: "middle-east-fiber-cables",
  },
  {
    slug: "media-buying",
    index: "02",
    title: "Media Buying & Performance",
    short: "Reach the right people on TV, streaming, search and social, and pay less per result.",
    headline: "Media Buying and Performance Marketing",
    image: "/img/svc-media.webp",
    intro:
      "We place your brand where your customers already are, online and offline, and use AI to cut wasted spend so every dollar works harder.",
    included: [
      { title: "Traditional media", text: "TV, radio, billboards, print and direct mail, planned and negotiated for you." },
      { title: "Paid search & social", text: "Google, Meta, TikTok, LinkedIn, YouTube and Snapchat campaigns built for leads and sales." },
      { title: "Programmatic & streaming TV", text: "Display, CTV/OTT and native ads bought automatically to reach the right viewers." },
      { title: "E-commerce campaigns", text: "Google Shopping, Performance Max and catalog ads tuned for return on ad spend." },
      { title: "Budget control", text: "Daily pacing and AI bid adjustments against your cost-per-result targets." },
    ],
    bestFor: "Brands that want more leads or sales at a lower cost per result.",
    cta: { label: "Book a Free Strategy Call", href: "/contact#book" },
    relatedProject: "california-clean-solar",
  },
  {
    slug: "creative-content-web",
    index: "03",
    title: "Creative, Content & Web",
    short: "Brands, videos and websites that turn attention into customers.",
    headline: "Creative, Content and Websites That Convert",
    image: "/img/svc-branding.webp",
    intro:
      "Good targeting needs good creative. Our team builds the brand, the content and the website that turn attention into customers.",
    included: [
      { title: "Branding", text: "Logo, identity, messaging and packaging." },
      { title: "Campaign creative", text: "Concepts, copywriting, ad designs and print." },
      { title: "Video & social content", text: "Reels, stories, short-form video and branded films." },
      { title: "Websites & landing pages", text: "Fast, mobile-first sites built to convert, plus ongoing maintenance." },
    ],
    bestFor: "New brands, rebrands and businesses whose ads get clicks but not customers.",
    cta: { label: "Book a Free Strategy Call", href: "/contact#book" },
    relatedProject: "german-kitchen-studio",
  },
  {
    slug: "seo",
    index: "04",
    title: "SEO & Growth",
    short: "Get found on Google and in AI search, then win back visitors who didn't buy.",
    headline: "SEO and Growth: Get Found, Then Get Chosen",
    image: "/img/svc-seo.webp",
    intro:
      "Customers now search on Google and ask AI assistants like ChatGPT. We make sure your business shows up in both, then bring back the visitors who left without buying.",
    included: [
      { title: "SEO", text: "Keyword strategy, technical fixes, on-page content and link-building." },
      { title: "Local SEO", text: "Google Business Profile, reviews and map rankings." },
      { title: "GEO & AEO", text: "Content structured so AI search tools and answer engines cite your business." },
      { title: "Retargeting", text: "Personalized ads that win back past visitors and customers." },
      { title: "Tracking & dashboards", text: "Conversion tracking, funnel analysis and a live performance dashboard." },
    ],
    bestFor: "Businesses that want steady inbound leads without paying for every click.",
    cta: { label: "Get a Free SEO Audit", href: "/contact#book" },
    relatedProject: "truecare",
  },
  {
    slug: "ai-automation-agents",
    index: "05",
    title: "AI Automation & Agents",
    short: "AI assistants that answer leads, qualify them and keep your pipeline moving around the clock.",
    headline: "AI Automation and Agents for Marketing and Sales",
    image: "/img/svc-media.webp",
    imagePlaceholder: true,
    intro:
      "Most businesses lose leads in the gap between the ad and the first reply. We build AI agents and automations that answer every inquiry in seconds, qualify it, book the meeting and update your CRM, day and night, in English or Arabic. Your team spends its time on conversations that close.",
    included: [
      {
        title: "AI lead agents",
        text: "Chat and messaging assistants on your website, WhatsApp, Instagram and Facebook that answer questions, qualify leads and book appointments.",
      },
      {
        title: "CRM & sales automation",
        text: "New leads routed, scored and followed up automatically in HubSpot, Salesforce, Zoho or your current CRM.",
      },
      {
        title: "E-commerce automation",
        text: "Abandoned-cart, product-recommendation and post-purchase flows connected to Shopify or WooCommerce.",
      },
      {
        title: "Content workflows",
        text: "AI drafts of ads, posts and emails in multiple languages, reviewed and approved by our editors before anything is published.",
      },
      {
        title: "Automated reporting & alerts",
        text: "Dashboards that update themselves and alerts when spend, leads or costs move outside your targets.",
      },
    ],
    howItWorks: [
      { title: "Map", text: "We review your lead flow and find the manual steps that cost time or deals." },
      { title: "Build", text: "We design, train and connect the agent or automation to your tools." },
      { title: "Test", text: "We run it alongside your team until answers and handoffs are right." },
      { title: "Run & improve", text: "We monitor every conversation and improve the agent each month." },
    ],
    note: {
      title: "Built responsibly",
      text: "Every agent hands off to a person when it should, follows your brand voice, and is set up to respect the data-privacy laws in each market we serve.",
    },
    bestFor: "Businesses with steady lead volume, a small sales team, or customers who message after hours.",
    cta: { label: "Book an AI Automation Demo", href: "/contact#book" },
    metaTitle: "AI Automation & AI Agents for Marketing | Kemet",
    metaDescription:
      "AI agents and marketing automation that answer, qualify and book leads 24/7, connect your CRM and cut manual work. Built and managed by Kemet.",
  },
];

/* ---------------------------------------------------------------- Work */

export type Project = {
  slug: string;
  name: string;
  client: string;
  industry: string;
  country: string;
  image: string;
  imagePlaceholder?: boolean;
  tags: string[];
  /** Used by the Work page filter. */
  categories: string[];
  year: string;
  platforms: string;
  service: string;
  headline: string;
  summary: string;
  challenge: string;
  challengePlaceholder?: boolean;
  whatWeDid: string[];
  highlight: { value: string; label: string };
  results: { value: string; label: string; placeholder?: boolean }[];
  servicesUsed: string[];
  placeholder?: boolean;
};

export const projects: Project[] = [
  {
    slug: "truecare",
    name: "True Care Clinic",
    client: "True Care Clinic",
    industry: "Healthcare",
    country: "California, USA",
    image: "/img/truecare.png",
    tags: ["Website", "Performance", "SEO"],
    categories: ["Performance Marketing", "Web", "SEO"],
    year: "2025 to 2026",
    platforms: "Meta Ads, Google Ads, WordPress",
    service: "Website, Performance Marketing, SEO",
    headline: "A digital growth funnel for healthcare",
    summary: "3,200+ monthly site visits and 157+ five-star Google reviews within a year.",
    challenge:
      "True Care Clinic needed a stronger online presence to attract high-intent patients. Digital traffic was not turning into inquiries, messages and calls.",
    whatWeDid: [
      "Built a modern, mobile-first website focused on appointments.",
      "Ran targeted Meta and Google Ads campaigns for patient inquiries.",
      "Grew organic visibility with SEO and Google Business Profile work.",
    ],
    highlight: { value: "3,200+", label: "Monthly site visits" },
    results: [
      { value: "3,200+", label: "Monthly site visits" },
      { value: "157+", label: "Five-star Google reviews" },
      { value: "1 year", label: "To get there" },
    ],
    servicesUsed: ["seo", "media-buying", "creative-content-web"],
  },
  {
    slug: "california-clean-solar",
    name: "California Clean Solar",
    client: "California Clean Solar",
    industry: "Home services",
    country: "California, USA",
    image: "/img/ca-clean-solar.webp",
    imagePlaceholder: true,
    tags: ["Performance", "Local Services Ads"],
    categories: ["Performance Marketing"],
    year: "[Year]",
    platforms: "Google Local Services Ads",
    service: "Media Buying & Performance",
    headline: "3.5x return on ad spend from local search",
    summary: "3.5x return on ad spend in 12 months from Google Local Services Ads.",
    challenge: "[Two sentences on the challenge California Clean Solar faced before working with Kemet.]",
    challengePlaceholder: true,
    whatWeDid: [
      "Set up and managed Google Local Services Ads.",
      "[Second action to confirm]",
      "[Third action to confirm]",
    ],
    highlight: { value: "3.5x", label: "Return on ad spend" },
    results: [
      { value: "3.5x", label: "Return on ad spend" },
      { value: "12 months", label: "Time frame" },
      { value: "[Result 3]", label: "[Label to confirm]", placeholder: true },
    ],
    servicesUsed: ["media-buying"],
  },
  {
    slug: "middle-east-fiber-cables",
    name: "MEFC",
    client: "Middle East Fiber Cable Manufacturing",
    industry: "Industrial manufacturing",
    country: "Saudi Arabia",
    image: "/img/mefc.webp",
    tags: ["SEO", "LinkedIn", "Content"],
    categories: ["SEO", "Branding"],
    year: "2025 to 2026",
    platforms: "LinkedIn, Meta, Mailchimp",
    service: "Bilingual SEO, LinkedIn & Content",
    headline: "Industry authority through bilingual SEO and LinkedIn",
    summary: "Monthly website views up more than 1,000% after a bilingual SEO and LinkedIn program.",
    challenge:
      "MEFC needed a stronger, more consistent digital voice to show its expertise. It also wanted to position its leadership across the regional industrial market.",
    whatWeDid: [
      "Ran a bilingual (Arabic and English) SEO program for the website.",
      "Built CEO thought leadership on LinkedIn.",
      "Wrote a monthly newsletter and ongoing social content.",
    ],
    highlight: { value: "+1,000%", label: "Monthly website views" },
    results: [
      { value: "+1,000%", label: "Monthly website views" },
      { value: "2", label: "Languages: Arabic & English" },
      { value: "12", label: "Newsletters a year" },
    ],
    servicesUsed: ["seo", "creative-content-web", "marketing-strategy"],
  },
  {
    // PLACEHOLDER: the doc asks for a fourth featured case study. German Kitchen Studio is used until it is chosen.
    slug: "german-kitchen-studio",
    name: "German Kitchen Studio",
    client: "German Kitchen Studio (GKS)",
    industry: "Interior design & retail",
    country: "[Country]",
    image: "/img/gks.png",
    tags: ["Website", "Social Media"],
    categories: ["Web", "Branding"],
    year: "2024 to 2025",
    platforms: "WordPress, Meta",
    service: "Website Design & Development, Social Media",
    headline: "A premium digital showroom for interior living",
    summary: "A refined showroom for kitchens, bathrooms and living, built around booking appointments.",
    challenge:
      "German Kitchen Studio needed a website as polished as its showrooms. Visitors had to find products easily and book a design appointment.",
    whatWeDid: [
      "Designed and built a premium product catalog website.",
      "Organized kitchens, bathrooms, living, fittings and appliances into clear paths.",
      "Created an appointment journey for quotes and free consultations.",
    ],
    highlight: { value: "6", label: "Product categories organized" },
    results: [
      { value: "6", label: "Product categories" },
      { value: "[Result 2]", label: "[Label to confirm]", placeholder: true },
      { value: "[Result 3]", label: "[Label to confirm]", placeholder: true },
    ],
    servicesUsed: ["creative-content-web"],
    placeholder: true,
  },
];

export type GalleryItem = { name: string; type: string; categories: string[]; image?: string };

/** Additional projects from the doc. Items without an image show a highlighted placeholder. */
export const gallery: GalleryItem[] = [
  { name: "SF Shoply", type: "Website", categories: ["Web"], image: "/img/sfshoply.png" },
  { name: "Global Nexus Management", type: "Branding", categories: ["Branding"], image: "/img/gnm.jpeg" },
  { name: "Pacific Dental Clinic", type: "Website", categories: ["Web"], image: "/img/pacific.webp" },
  { name: "Kemyt Gallery Dubai", type: "[Service]", categories: [] },
  { name: "C4 Fresno", type: "[Service]", categories: [] },
  { name: "St. George Private Security", type: "[Service]", categories: [] },
  { name: "Gor & Associates", type: "[Service]", categories: [] },
  { name: "Stavros Catering", type: "Website", categories: ["Web"], image: "/img/stavros.png" },
  { name: "Urban Design Engineering", type: "Website", categories: ["Web"], image: "/img/urban.png" },
  { name: "Hero Express Way", type: "Website", categories: ["Web"], image: "/img/heroexp.png" },
  { name: "Luxury Limo OC", type: "Website", categories: ["Web"], image: "/img/limo.png" },
  { name: "Nami Sushi Bar", type: "Branding", categories: ["Branding"], image: "/img/nami.webp" },
];

export const workFilters = ["All", "Performance Marketing", "Web", "SEO", "Branding", "AI Automation"];

/* ---------------------------------------------------------------- Shared sections */

export const process = [
  {
    step: "01",
    title: "Discover",
    text: "A 30 to 45 minute call to understand your goals, numbers and current marketing.",
    image: "/img/svc-strategy.webp",
  },
  {
    step: "02",
    title: "Plan",
    text: "A strategy, channel mix and budget built on market and audience data.",
    image: "/img/svc-seo.webp",
  },
  {
    step: "03",
    title: "Launch",
    text: "Creative and campaigns go live, with AI tuning targeting and bids daily.",
    image: "/img/svc-media.webp",
  },
  {
    step: "04",
    title: "Report & improve",
    text: "A live dashboard plus a monthly review of what worked and what changes next.",
    image: "/img/svc-branding.webp",
  },
];

export const reasons = [
  { title: "AI on every campaign", text: "Machine learning adjusts targeting, bids and budgets as results come in." },
  { title: "Digital and traditional, together", text: "One team plans TV, radio, outdoor, streaming, search and social as one budget." },
  { title: "You see every dollar", text: "A live dashboard and plain-English monthly reports." },
  { title: "Local in every market", text: "U.S. headquarters in California, with a team on the ground in the UAE." },
];

export const values = [
  { title: "Results over promises", text: "We agree on the numbers up front and report against them." },
  { title: "Transparency", text: "You see what we spend, where and what it returns." },
  { title: "People + AI", text: "Technology speeds the work; experienced marketers own the decisions." },
];

export const team = [
  { name: "George Wahba", role: "Founder & CEO", image: "/img/team/george.webp" },
  { name: "Andrew Salib", role: "Technology Lead", image: "/img/team/andrew-salib.webp" },
  { name: "Beshoy Sabry", role: "Data Analyst Lead", image: "/img/team/beshoy-sabry.webp" },
  { name: "Andrew Nashaat", role: "Marketing Strategist", image: "/img/team/andrew-nashaat.webp" },
  { name: "Abanoub Mounir", role: "Art & Creative Lead", image: "/img/team/abanoub-mounir.webp" },
];

export const stats = [
  { value: 98, suffix: "%", label: "Client satisfaction" },
  { value: 120, suffix: "+", label: "Projects delivered" },
];

export const faqs = [
  {
    q: "Who do you work with?",
    a: "Growing and established businesses in the U.S. and the Middle East, from local service companies to e-commerce brands and manufacturers.",
  },
  {
    q: "Do you handle traditional media too?",
    a: "Yes. We plan and buy TV, radio, outdoor and print alongside digital, under one budget.",
  },
  {
    q: "How does AI change the results?",
    a: "It reviews performance continuously and shifts budget, bids and targeting toward what is working, so less money goes to what isn't.",
  },
  {
    q: "How do I know what I'm getting?",
    a: "You get a live dashboard and a monthly report that ties spend to leads, sales and return on ad spend.",
  },
  { q: "Is there a minimum contract?", a: "[Confirm terms]", placeholder: true },
  { q: "Do you work in Arabic?", a: "Yes. We create campaigns, content and AI agents in English and Arabic." },
];

/** PLACEHOLDER: replace with real articles when the blog launches. */
export const insights = [
  { title: "[Article title]", category: "AI", excerpt: "[One-line summary of the article.]" },
  { title: "[Article title]", category: "Advertising", excerpt: "[One-line summary of the article.]" },
  { title: "[Article title]", category: "Growth", excerpt: "[One-line summary of the article.]" },
];
