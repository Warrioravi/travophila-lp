import {
  ChartColumn,
  Factory,
  CircleDollarSign,
  Users,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Target,
  UserRound,
  FileText,
  RefreshCw,
  Layers,
  Building2,
  type LucideIcon,
} from 'lucide-react';

export type Accent = 'emerald' | 'blue';

export const accentStyles: Record<Accent, string> = {
  emerald:
    'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/30',
  blue: 'bg-blue-100 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900/30',
};

export type Service = {
  icon: LucideIcon;
  accent: Accent;
  title: string;
  summary: string;
  short: string;
  items: string[];
};

export const services: Service[] = [
  {
    icon: ChartColumn,
    accent: 'emerald',
    title: 'Market Research & Strategy',
    summary: 'Know how big the prize is, who is competing for it, and the best way in.',
    short: 'Market sizing, competitive intelligence, market entry and go-to-market planning.',
    items: [
      'Market sizing & growth forecasting',
      'Market entry & opportunity assessment',
      'Competitive intelligence & benchmarking',
      'Go-to-market strategy',
      'White-space & unmet-demand analysis',
      'Patent & technology landscape mapping',
    ],
  },
  {
    icon: Factory,
    accent: 'blue',
    title: 'Feasibility & Plant Setup',
    summary: 'Test a project from every angle before committing capital, then plan it properly.',
    short: 'Market, financial and technical feasibility, CAPEX modelling and site selection.',
    items: [
      'Market, financial & technical feasibility',
      'Greenfield & brownfield evaluation',
      'CAPEX / OPEX modelling',
      'Site selection analysis',
      'Equipment & technology recommendations',
      'Regulatory & compliance assessment',
    ],
  },
  {
    icon: CircleDollarSign,
    accent: 'emerald',
    title: 'Pricing & Procurement',
    summary: 'Buy smarter and price with confidence using up-to-date cost and supplier insight.',
    short: 'Price trend tracking, raw material costs, supplier evaluation and sourcing.',
    items: [
      'Monthly / quarterly price trend tracking',
      'Raw material cost analysis',
      'Competitor price benchmarking',
      'Supplier identification & evaluation',
      'Procurement & sourcing strategy',
      'Supply chain optimisation',
    ],
  },
  {
    icon: Users,
    accent: 'blue',
    title: 'Customer & Consumer Research',
    summary: 'Hear directly from buyers, users and channel partners, and act on what they say.',
    short: 'Surveys, interviews, brand tracking, NPS and product testing.',
    items: [
      'B2B & consumer surveys',
      'Focus groups & in-depth interviews',
      'Product & concept testing',
      'Brand perception & tracking',
      'Customer satisfaction & NPS',
      'Mystery shopping & retail audits',
    ],
  },
  {
    icon: ShieldCheck,
    accent: 'emerald',
    title: 'Transaction & Investment Support',
    summary: 'Independent market evidence for acquisitions, partnerships and investments.',
    short: 'Commercial due diligence, target screening and partner search.',
    items: [
      'Commercial due diligence',
      'Acquisition target screening',
      'JV & strategic partner search',
      'Sell-side market positioning',
      'Investment committee support',
    ],
  },
  {
    icon: Sparkles,
    accent: 'blue',
    title: 'Custom Studies & Analysts',
    summary: 'Research capacity on demand, for a single question or an ongoing programme.',
    short: 'Bespoke projects and dedicated analysts working as part of your team.',
    items: [
      'Bespoke one-off research projects',
      'Dedicated analyst teams (on-site / remote)',
      'Policy & regulatory tracking',
      'Industry reports & market briefings',
      'Ongoing competitor & price monitoring',
    ],
  },
];

export const industries: { name: string; desc: string; focus?: boolean }[] = [
  { name: 'Leather & Footwear', desc: 'Tanning, finished leather, footwear, leather goods, exports', focus: true },
  { name: 'Aerospace & Defence', desc: 'Aerostructures, components, MRO, defence manufacturing', focus: true },
  { name: 'Metals & Mining', desc: 'Steel, aluminium, non-ferrous, castings, forgings, recycling', focus: true },
  { name: 'Chemicals & Materials', desc: 'Specialty, bulk, polymers, coatings, advanced materials' },
  { name: 'Automotive & EV', desc: 'Auto components, tyres, EV ecosystem' },
  { name: 'Industrial Manufacturing', desc: 'Engineering goods, machinery, automation' },
  { name: 'Textiles & Fashion', desc: 'Apparel, technical textiles, lifestyle brands' },
  { name: 'Food & Agriculture', desc: 'Processing, agri inputs, packaged foods' },
  { name: 'Energy & Power', desc: 'Renewables, storage, transmission' },
  { name: 'Healthcare', desc: 'Medical devices, pharma, healthcare services' },
  { name: 'Travel & Hospitality', desc: 'Tourism demand, hotels, travel services' },
  { name: 'Consumer & Retail', desc: 'FMCG, durables, D2C, retail channels' },
];

export const steps = [
  { title: 'Frame the question', desc: 'Agree on the decision, scope, geographies and success criteria.' },
  { title: 'Desk research', desc: 'Trade data, company filings, industry databases and policy review.' },
  { title: 'Primary research', desc: 'Interviews with buyers, suppliers and experts, plus surveys and site visits.' },
  { title: 'Model & validate', desc: 'Build market, cost and financial models and test them against the evidence.' },
  { title: 'Recommend', desc: 'Board-ready findings, a roadmap and support with the next steps.' },
];

export const engagementModels = [
  { icon: FileText, accent: 'emerald' as Accent, title: 'Project-based study', desc: 'A defined scope, timeline and deliverable, such as a market assessment, feasibility report or due-diligence study.' },
  { icon: RefreshCw, accent: 'blue' as Accent, title: 'Ongoing intelligence', desc: 'Monthly or quarterly tracking of prices, competitors, policy and demand signals, delivered as briefings and dashboards.' },
  { icon: UserRound, accent: 'emerald' as Accent, title: 'Dedicated analyst', desc: 'An analyst or small team working as an extension of your organisation, remote or on-site.' },
];

export type CaseStudy = {
  id: string;
  tab: string;
  badge: string;
  title: string;
  client: string;
  challenge: string;
  approach: string[];
  outcomes: { icon: LucideIcon; title: string; desc: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'leather',
    tab: 'Leather',
    badge: 'Leather & Footwear · India Market Assessment',
    title: "Assessing India's finished leather and footwear market",
    client: 'Client profile: European leather chemicals and finishing-materials supplier evaluating India',
    challenge:
      "The client wanted to understand the size and direction of India's leather and footwear industry before deciding how much to invest in the country. Information was scattered, much of the industry is fragmented across clusters, and the shift towards non-leather and chrome-free products made demand hard to read.",
    approach: [
      'Sized the Indian market for finished leather, leather footwear, non-leather footwear and leather goods, split by domestic and export demand',
      'Mapped the major manufacturing clusters (Tamil Nadu, Uttar Pradesh, West Bengal and others) by product focus, scale and buyer base',
      'Profiled the leading tanneries, footwear makers and domestic brands, and the chemical and material suppliers that serve them',
      'Interviewed tannery owners, footwear manufacturers, brand sourcing teams and industry associations',
      'Reviewed government schemes, environmental norms and the rules affecting tannery operations and growth',
    ],
    outcomes: [
      { icon: ChartColumn, title: 'Market size & outlook', desc: 'Current market size and a five-year outlook by product segment and end market' },
      { icon: Layers, title: 'Cluster & value-chain map', desc: 'Where demand sits across the clusters and how value flows from hides to brands' },
      { icon: Users, title: 'Competitive landscape', desc: 'Profiles of the key manufacturers, suppliers and their market positions' },
      { icon: Target, title: 'Priority segments', desc: 'The customer segments and regions with the strongest demand for the client' },
    ],
  },
  {
    id: 'aerospace',
    tab: 'Aerospace',
    badge: 'Aerospace · India Market Assessment',
    title: "Mapping India's aerospace components and MRO market",
    client: 'Client profile: international aerospace components company evaluating the Indian market',
    challenge:
      "Rising airline fleets, defence indigenisation and global OEMs sourcing more from India had drawn the client's attention. Leadership needed an independent view of how large the opportunity really was, which segments were growing fastest, and who the established players were.",
    approach: [
      "Sized India's aerospace market across civil aircraft components, defence aerospace and maintenance, repair and overhaul (MRO)",
      'Mapped the supply chain: OEM sourcing programmes, Tier-1 and Tier-2 suppliers, public-sector undertakings and private manufacturers',
      'Profiled the main aerospace manufacturing hubs and MRO facilities across the country',
      'Interviewed procurement heads, supplier-development managers, MRO operators and industry experts',
      'Reviewed defence procurement, offset, indigenisation and MRO policies that shape demand',
    ],
    outcomes: [
      { icon: ChartColumn, title: 'Segment-wise market sizing', desc: 'Market size and growth outlook for components, defence aerospace and MRO' },
      { icon: Building2, title: 'Ecosystem map', desc: 'Key OEMs, suppliers, public-sector players and hubs, and how they connect' },
      { icon: TrendingUp, title: 'Demand drivers', desc: 'Fleet growth, defence programmes and sourcing shifts driving future demand' },
      { icon: Target, title: 'Opportunity shortlist', desc: 'The product categories and customer groups with the best fit for the client' },
    ],
  },
  {
    id: 'metals',
    tab: 'Metals',
    badge: 'Metals · India Market Assessment',
    title: "Assessing India's aluminium extrusions market",
    client: 'Client profile: global aluminium products company evaluating demand in India',
    challenge:
      "India's spending on infrastructure, housing, renewable energy and electric vehicles was lifting demand for aluminium extrusions. The client needed to know how large the market was, which end uses mattered most, how pricing worked and how competitive it had become, before deciding its India strategy.",
    approach: [
      'Sized the Indian aluminium extrusions market and forecast demand by end use: building and construction, solar, transport and EVs, electrical and industrial',
      'Mapped domestic producers by capacity, region and product range, and tracked imports',
      'Analysed price trends for billets and extrusions and how prices are set across the value chain',
      'Interviewed fabricators, distributors, builders, solar EPC firms and automotive buyers about purchasing behaviour',
      'Reviewed quality control orders, standards and trade measures affecting the market',
    ],
    outcomes: [
      { icon: ChartColumn, title: 'Market size & forecast', desc: 'Demand by end-use segment, with a five-year outlook' },
      { icon: Factory, title: 'Competitor landscape', desc: 'Profiles of the main domestic producers and importers, with their capacity and positioning' },
      { icon: CircleDollarSign, title: 'Pricing insights', desc: 'Price trends and margins across billets, extrusions and finished profiles' },
      { icon: Users, title: 'Buyer insights', desc: 'What buyers value, how they choose suppliers, and the segments that are underserved' },
    ],
  },
];
