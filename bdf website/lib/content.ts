/**
 * All site copy and data lives here.
 * Edit this file to change wording — no JSX changes needed.
 */

export const nav = [
  { href: "/about-bdf", label: "Branding" },
  { href: "/the-campaign", label: "The Campaign" },
  { href: "/download-assets", label: "Download Assets" },
] as const;

/** Every downloadable asset is served from the Hostinger subdomain. */
const CDN = "https://downloads.vipmindslb.com";
const KIT = `${CDN}/bdf-media-kit`;
const VISUALS = `${KIT}/key%20visuals`;
const VIDEOS = `${CDN}/videos`;

export const site = {
  title: "BDF",
  campaign: "FIRST & LAST",
  launchDate: "21 JULY 2026",
  signature: "Between Home and Away",
  fullKitHref: `${CDN}/BDF%20-%20Media%20kit.zip`,
};

/* ---------------------------------------------------------------- Branding */

export const brandOverview: string[] = [
  "Operated by PAC, Beirut Duty Free is a leading travel retail destination serving passengers at Beirut Rafic Hariri International Airport. PAC Beirut Duty Free combines international retail standards with distinctly Lebanese service, hospitality and character.",
  "Its retail environment brings together major international brands and a carefully selected range of Lebanese products. Recognized through several industry and brand awards, PAC Beirut Duty Free has also been selected by major international brands to pilot new concepts and initiatives for the region, reflecting its position as an important market within Middle Eastern travel retail.",
  "PAC Beirut Duty Free is one of the last places travelers experience before leaving Lebanon and one of the first to welcome them when they return. This role inspired *First & Last*, a film created to recognize the people, relationships and emotions surrounding every departure and homecoming. It is also the idea behind the brand signature, *Between Home and Away*.",
  "PAC Beirut Duty Free continues to evolve its retail experience, services and digital presence around the needs of today’s travelers, while remaining ready to welcome them home and always looking forward to seeing them again.",
];

export const brandSignature: string[] = [
  "*Between Home and Away* is the long-term brand signature of Beirut Duty Free, operated by Phoenicia Aer Rianta Company (PAC), and the foundation of its future communication.",
  "It reflects the unique place the brand occupies between departure and arrival, goodbye and welcome home. It expresses Beirut Duty Free’s commitment to creating meaningful connections with travelers throughout their journey.",
  "As the brand continues to evolve, *Between Home and Away* will guide future campaigns, customer experiences, retail initiatives and digital communication, creating a consistent and recognizable identity across every touchpoint.",
];

export type SpecRow = {
  label: string;
  values: (string | { text: string; href?: string; underline?: boolean })[];
  gapAfter?: number;
};

export const quickFacts: SpecRow[] = [
  { label: "Established", values: ["1996"] },
  { label: "Location", values: ["Beirut–Rafic Hariri International Airport. Beirut, Lebanon"] },
  { label: "Operator", values: ["PAC Duty Free S.A.L."] },
  { label: "Passengers served", values: ["7 Million travelers annually"] },
  {
    label: "Retail categories",
    values: [
      "Beauty & Cosmetics", "Fragrances", "Watches & Jewelry", "Fashion & Accessories",
      "Confectionery", "Wines & Spirits", "Tobacco",
      "Electronics & Travel Accessories", "Local Gifts & Lebanese Specialties",
    ],
  },
  { label: "Brand signature", values: ["Between Home and Away"] },
  { label: "Campaign launch", values: ["First & Last — July 2026"] },
  { label: "Website", values: [{ text: "www.beirutdutyfree.com", href: "https://www.beirutdutyfree.com/" }] },
  {
    label: "Social media",
    values: [
      { text: "Instagram: @beirutdutyfree", href: "https://www.instagram.com/beirutdutyfree/?hl=en" },
      { text: "Facebook: Beirut Duty Free", href: "https://www.facebook.com/BeirutDutyFree/" },
      { text: "LinkedIn: Beirut Duty Free", href: "https://www.linkedin.com/company/beirut-duty-free-shops" },
      { text: "YouTube: Beirut Duty Free", href: "https://www.youtube.com/user/Beirutdutyfree" },
    ],
  },
];

/* ---------------------------------------------------------------- Campaign */

export const campaignOverview: string[] = [
  "*First & Last* introduces a new direction for PAC Beirut Duty Free.",
  "Created by VIPMINDS US LLC and directed by Samir Syriani, the film was developed around the brand signature *Between Home and Away*. The campaign shifts the focus from products to people, recognizing the emotions surrounding travel and the experiences shared by generations of Lebanese families.",
  "Rooted in the Lebanese experience, the film reflects a reality in which leaving is rarely a simple departure and returning is never just an arrival. For the Lebanese creative and production team behind it, the story felt deeply personal. Everyone involved recognized something of their own experience in its goodbyes, distance and homecomings.",
  "The film is PAC Beirut Duty Free’s tribute to those leaving in search of new opportunities, those coming back to the people they love and those waiting to welcome them home.",
  "Featuring original music composed specifically for the film by Anthony Sahyoun, *First & Last* marks the beginning of PAC Beirut Duty Free’s next chapter, placing storytelling, customer experience and long-term brand building at the heart of its communication.",
];

/**
 * The one destination every "watch the film" button points at — the landing
 * page pill and the campaign page's film tab both read this.
 */
export const fullFilmHref = `${VIDEOS}/Beirut%20Duty%20Free%20Brand%20Film%202026%20120sec.mp4`;

export const films = [
  { id: "full", label: "Full film",         src: fullFilmHref,                                                            poster: "/brand/bg-campaign.webp", note: "First & Last — full film · 2 minutes · 3840×2160" },
  { id: "departure", label: "Departure version", src: `${VIDEOS}/Beirut%20Duty%20Free%20Brand%20Film%202026_49sec_Departure.mp4`, poster: "/brand/bg-inner.webp",    note: "Departure version · 49 seconds · 3840×2160" },
  { id: "arrival", label: "Arrival version",  src: `${VIDEOS}/Beirut%20Duty%20Free%20Brand%20Film%202026_49sec_Arrival.mp4`,     poster: "/brand/bg-landing.webp",  note: "Arrival version · 49 seconds · 3840×2160" },
] as const;

export const campaignFacts: SpecRow[] = [
  { label: "Operator", values: ["Phoenicia Aer Rianta Company S.A.L. (PAC)"] },
  { label: "Brand", values: ["Beirut Duty Free"] },
  { label: "Brand signature", values: ["Between Home and Away"] },
  { label: "Campaign", values: ["FIRST & LAST"] },
  { label: "Launch date", values: ["Tuesday 21 July, 2026"] },
  { label: "Main film", values: ["Length: 2 minutes", "Size: 3840 px x 2160 px", "Horizontal"] },
  {
    label: "TV variation",
    values: [
      { text: "Departure version", underline: true }, "Length: 49 seconds", "Size: 3840 px x 2160 px", "Horizontal",
      { text: "Arrival version", underline: true }, "Length: 49 seconds", "Size: 3840 px x 2160 px", "Horizontal",
    ],
  },
  {
    label: "Additional formats",
    values: [
      "2 min Vertical with Subtitles", "49 seconds Vertical — Departure", "49 seconds Vertical — Arrival",
      "Media Type — Identical Size",
      "2 min — 832 × 1144 px", "2 min — 832 × 1248 px",
      "2 min — 1290 × 688 px", "2 min — 960 × 1040 px",
    ],
  },
  { label: "Markets", values: ["Lebanon", "International Digital Audience", "Lebanese Diaspora"] },
  { label: "Languages", values: ["Lebanese Arabic", "English Subtitled Versions"] },
  {
    label: "Target audience",
    values: [
      "Lebanese travelers", "Lebanese diaspora", "Families welcoming loved ones home",
      "International visitors traveling through Beirut", "Frequent flyers", "Airport shoppers",
    ],
  },
  {
    label: "Media channels",
    values: [
      "Television", "YouTube", "Instagram", "Facebook",
      "LinkedIn", "Cinemas", "Beirut Duty Free Website", "PR & Editorial Coverage",
    ],
  },
];

export const campaignCredits: SpecRow[] = [
  { label: "Client", values: ["PAC Beirut Duty Free", "Chairman: Mohammed Zaidan", "Business General Manager: Antoine Massé"] },
  { label: "Agency", values: ["VIPMINDS US LLC", "Creative Director: Norka Abou Chakra", "Account Director: Aline Bakhos"] },
  {
    label: "Production",
    values: [
      "Director: Samir Syriani", "Executive Producer: Chantale Habr",
      "Director of Photography: Pierre Moarkesh", "Assistant Director: Dzovig Torikian",
      "Music Composer: Anthony Sahyoun",
    ],
  },
  { label: "Cast", values: ["RABIH EL AHMAR", "JOY HALLAK"] },
];

/* --------------------------------------------------------------- Downloads */

export type DownloadItem = { label: string; href: string };

export const brandingAssets: DownloadItem[] = [
  { label: "Logo", href: `${CDN}/signature.zip` },
  { label: "Style guide", href: `${CDN}/media%20kit.zip` },
];

export const keyVisualAssets: DownloadItem[] = [
  { label: "Key visual 1", href: `${VISUALS}/Beirut%20Duty%20Free-Visual-1.png` },
  { label: "Key visual 2", href: `${VISUALS}/Beirut%20Duty%20Free-Visual-2.png` },
  { label: "Key visual 3", href: `${VISUALS}/Beirut%20Duty%20Free-Visual-3.png` },
];

export const videoAssets: DownloadItem[] = [
  { label: "Two-minute film", href: `${VIDEOS}/Beirut%20Duty%20Free%20Brand%20Film%202026%20120sec.mp4` },
  { label: "Arrival film", href: `${VIDEOS}/Beirut%20Duty%20Free%20Brand%20Film%202026_49sec_Arrival.mp4` },
  { label: "Departure film", href: `${VIDEOS}/Beirut%20Duty%20Free%20Brand%20Film%202026_49sec_Departure.mp4` },
];

/** Two buttons, each a zip already built and sitting on the CDN. */
export const campaignAssets: DownloadItem[] = [
  { label: "Key visuals", href: `${CDN}/keyvisuals.zip` },
  { label: "Videos", href: `${CDN}/videos.zip` },
];

export const prAssets: DownloadItem[] = [
  { label: "Brand announcement — English", href: `${CDN}/Brand%20announcement%20english.zip` },
  { label: "Brand announcement — Arabic", href: `${CDN}/Brand%20announcement%20Arabic.zip` },
  { label: "Film announcement — English", href: `${CDN}/film%20announcement%20english.zip` },
  { label: "Film announcement — Arabic", href: `${CDN}/film%20announcement%20arabic.zip` },
];

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/beirutdutyfree/?hl=en" },
  { name: "Facebook", href: "https://www.facebook.com/BeirutDutyFree/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/beirut-duty-free-shops" },
  { name: "YouTube", href: "https://www.youtube.com/user/Beirutdutyfree" },
] as const;

/* ----------------------------------------------------------- Media contact */

export const mediaContact = {
  agency: "VIPMINDS US LLC, Agency of Record for Beirut Duty Free",
  email: "norka@vipmindslb.com",
  phone: "+961 3 373882",
};
