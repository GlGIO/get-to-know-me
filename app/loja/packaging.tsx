import type { CSSProperties, ReactNode } from "react";
import type { StaticImageData } from "next/image";
import abasteceShot from "@/assets/abastece_shop.png";
import checklistShot from "@/assets/checklist_screenshot.png";

export type Aisle = "home" | "work";

export type Media =
  | { type: "image"; src: StaticImageData; alt: string }
  | { type: "video"; src: string; title: string };

/**
 * Visual packaging for each product. Side projects take their copy from
 * know-me.yaml (`projects`); day-job products carry it in `info`, mirroring /details.
 */
export interface Packaging {
  /** Must match `projects[].name` in know-me.yaml for side projects. */
  name: string;
  aisle: Aisle;
  /** Company and period, for day-job products. */
  maker?: string;
  info?: { description: string; stack: string[]; url: string | null };
  media?: Media;
  slug: string;
  /** Box size in px: width, height, depth. */
  w: number;
  h: number;
  d: number;
  /** Price-tag line hanging off the shelf. */
  tag: string;
  /** Shorter name for the price tag, when the full name is long. */
  tagName?: string;
  /** Short category shown in the inspect view. */
  kind: string;
  /** What Bip says when you hover the product. */
  quip: string;
  /** Colors used by the side, top and back faces. */
  vars: CSSProperties;
  front: ReactNode;
  side: ReactNode;
  top?: ReactNode;
}

const WAVE = [18, 34, 52, 40, 70, 88, 60, 96, 74, 46, 82, 58, 30, 44, 22];

export const PACKAGING: Packaging[] = [
  {
    name: "Speakmate",
    slug: "speakmate",
    aisle: "home",
    w: 150,
    h: 214,
    d: 64,
    tag: "Live · paid plan",
    kind: "AI voice tutor",
    quip: "Careful, that one talks back. In English!",
    vars: { "--pk": "#3a2a8c", "--pk-2": "#2a1d6b", "--pk-ink": "#fffdf5" } as CSSProperties,
    front: (
      <div className="pk pk-speak">
        <span className="pk-kicker">Real-time voice tutor</span>
        <div className="pk-wave" aria-hidden="true">
          {WAVE.map((h, i) => (
            <span key={i} style={{ "--h": `${h}%`, "--i": i } as CSSProperties} />
          ))}
        </div>
        <strong className="pk-name">Speak&shy;mate</strong>
        <span className="pk-foot">It talks back. In English.</span>
      </div>
    ),
    side: <span className="pk-spine">Speakmate · voice</span>,
  },
  {
    name: "Igrejar",
    slug: "igrejar",
    aisle: "home",
    w: 140,
    h: 236,
    d: 58,
    tag: "Web + app + API",
    kind: "Church management platform",
    quip: "Web panel, mobile app and API. A whole parish in one box.",
    vars: { "--pk": "#fffdf5", "--pk-2": "#e7dfc9", "--pk-ink": "#13323a" } as CSSProperties,
    front: (
      <div className="pk pk-igrejar">
        <span className="pk-kicker">Church management</span>
        <div className="pk-arch" aria-hidden="true">
          {["#2f5fd0", "#e5432d", "#f2b632", "#2f5fd0", "#3c9a6b", "#e5432d", "#f2b632", "#3c9a6b", "#2f5fd0", "#e5432d", "#f2b632", "#2f5fd0"].map(
            (c, i) => (
              <span key={i} style={{ background: c }} />
            ),
          )}
        </div>
        <strong className="pk-name">Igrejar</strong>
        <span className="pk-foot">Web · App · API</span>
      </div>
    ),
    side: <span className="pk-spine">Igrejar · comunidade</span>,
  },
  {
    name: "Pokerzinho",
    slug: "pokerzinho",
    aisle: "home",
    w: 250,
    h: 124,
    d: 96,
    tag: "For my poker group",
    kind: "Tournament kit",
    quip: "Runs his poker group's nights: ranking, live timer, TV mode.",
    vars: { "--pk": "#1d6a45", "--pk-2": "#14513a", "--pk-ink": "#fffdf5" } as CSSProperties,
    front: (
      <div className="pk pk-poker">
        <div className="pk-chips" aria-hidden="true">
          <span style={{ "--c": "#e5432d" } as CSSProperties} />
          <span style={{ "--c": "#fffdf5" } as CSSProperties} />
          <span style={{ "--c": "#13323a" } as CSSProperties} />
        </div>
        <div className="pk-poker-copy">
          <span className="pk-kicker">Tournament kit</span>
          <strong className="pk-name">Poker&shy;zinho</strong>
          <span className="pk-foot">Ranking · live timer · TV mode</span>
        </div>
      </div>
    ),
    side: <span className="pk-spine pk-spine--short">♠ ♥ ♣ ♦</span>,
    top: <span className="pk-top-felt">Shuffle up and deal</span>,
  },
  {
    name: "Apaga o 7x1",
    slug: "7x1",
    aisle: "home",
    w: 132,
    h: 176,
    d: 26,
    tag: "Free to play",
    kind: "Web card game",
    quip: "Finally, a chance to fix 2014.",
    vars: { "--pk": "#ffd23f", "--pk-2": "#0b8a4a", "--pk-ink": "#0d3b26" } as CSSProperties,
    front: (
      <div className="pk pk-7x1">
        <span className="pk-kicker">Card game</span>
        <span className="pk-7x1-erase">Apaga o</span>
        <strong className="pk-7x1-score">
          <span className="pk-7x1-seven">7</span>×1
        </strong>
        <span className="pk-foot">Rewrite the 2014 semi-final</span>
      </div>
    ),
    side: <span className="pk-spine pk-spine--short">7×1</span>,
  },
  {
    name: "know-me",
    slug: "know-me",
    aisle: "home",
    w: 156,
    h: 156,
    d: 156,
    tag: "Open source · npm",
    kind: "npm package",
    quip: "Handle with care! That package is half of my brain.",
    vars: { "--pk": "#c99f72", "--pk-2": "#b48a5e", "--pk-ink": "#2b1d10" } as CSSProperties,
    front: (
      <div className="pk pk-kraft">
        <span className="pk-stamp">npm i @glgio/know-me</span>
        <strong className="pk-name">know-me</strong>
        <span className="pk-foot">Contains: 1 chat widget, 1 MCP server</span>
        <span className="pk-arrows" aria-hidden="true">
          ↑↑ <small>this side up</small>
        </span>
      </div>
    ),
    side: <span className="pk-fragile">Fragile · handle with tokens</span>,
    top: <span className="pk-tape" aria-hidden="true" />,
  },
  /* ---------------- Day job ---------------- */
  {
    name: "Cartazi",
    slug: "cartazi",
    aisle: "work",
    maker: "Yandeh · 2026–now",
    w: 140,
    h: 204,
    d: 46,
    tag: "AI · 2k assets/mo",
    kind: "AI marketing product",
    quip: "Describe an offer, get a tabloid, banner or video in minutes.",
    info: {
      description:
        "A self-serve product for retailers: describe the offer and the AI creates a promo tabloid (PDF to print or PNG for WhatsApp), a banner with the store's products, prices and style, or an 8-second video for WhatsApp and Stories. Built from zero, driving the architecture and product decisions: a Nuxt monorepo in TypeScript with LLM tool calling, multimodal image and video generation, RAG over each customer's purchases and multi-provider generation with fallback. Evals and prompt versioning cut images that needed a regeneration from about 1 in 10 to 1% or less. Campaign creation went from 2-3 hours with designers to 2-3 minutes.",
      stack: ["Nuxt", "TypeScript", "LLM tool calling", "Multimodal generation", "RAG", "Evals"],
      url: "https://cartazi.com.br/",
    },
    media: {
      type: "video",
      src: "https://static-b2b.yandeh.com.br/tabloide_maker/videos/midia-pro-mkt.mp4",
      title: "Cartazi creating a promo video",
    },
    vars: { "--pk": "#e5432d", "--pk-2": "#b52f1c", "--pk-ink": "#fff4dc" } as CSSProperties,
    front: (
      <div className="pk pk-cartazi">
        <span className="pk-kicker">AI promo maker</span>
        <span className="pk-burst" aria-hidden="true">
          <b>OFERTA!</b>
        </span>
        <strong className="pk-name">Cartazi</strong>
        <span className="pk-foot">Tabloid · banner · video in 2 min</span>
      </div>
    ),
    side: <span className="pk-spine">Cartazi · AI</span>,
  },
  {
    name: "AI Engineering Harness",
    slug: "harness",
    tagName: "AI Harness",
    aisle: "work",
    maker: "Yandeh · 2025–now",
    w: 140,
    h: 146,
    d: 96,
    tag: "~90% hands-free runs",
    kind: "Coding-agent harness",
    quip: "Spec in, pull request out. 20+ developers across five teams use it.",
    info: {
      description:
        "Proposed and built, with a staff engineer, the company's harness for coding agents, shipped as a Claude Code plugin. I owned the workflows and the integrations with internal tools. Pilot Feature takes a spec to a pull request: preflight checks, spec sign-off, plan, implementation, migrations scored before they run in staging, tests as a real user and an adversarial AI review before the human one. Agents never merge or deploy. 20+ developers across five teams use it; about 90% of runs finish with no human interaction.",
      stack: ["Claude Code plugin", "Coding agents", "TypeScript", "CI/CD", "AI review"],
      url: null,
    },
    vars: { "--pk": "#1b1a2e", "--pk-2": "#2c2a48", "--pk-ink": "#7cf5c8" } as CSSProperties,
    front: (
      <div className="pk pk-harness">
        <span className="pk-kicker">Pilot Feature</span>
        <strong className="pk-name">AI Harness</strong>
        <span className="pk-flow" aria-hidden="true">
          spec <i>→</i> plan <i>→</i> PR
        </span>
        <span className="pk-foot">Humans approve.</span>
      </div>
    ),
    side: <span className="pk-spine pk-spine--short">⚙</span>,
    top: <span className="pk-handle" aria-hidden="true" />,
  },
  {
    name: "SmartCare",
    slug: "smartcare",
    aisle: "work",
    maker: "Yandeh · 2025–now",
    w: 136,
    h: 150,
    d: 74,
    tag: "Multi-tenant · 50M rows",
    kind: "Support & sales CRM",
    quip: "122 tables, 50 million records, one hour of downtime. Smooth.",
    info: {
      description:
        "Led the move of our support and sales CRM to multi-tenant so it could be sold to other companies: a shared schema with tenant and organization IDs, a tenant-injecting data layer and Postgres row-level security. Agents wrote 40,000+ lines under my review across 122 tables and about 50 million records, and a CI/CD gate logs in as real users of two tenants after each deploy to prove no data leaks. Cutover with one hour of announced downtime, no rollback, no incident. Also built the CloudTalk voice integration, moved outbound messaging to SNS/SQS with Lambda consumers (99.9% delivered) and shipped AI ticket categorization.",
      stack: ["Node.js", "PostgreSQL", "Row-level security", "SNS / SQS", "AWS Lambda", "AI agents"],
      url: null,
    },
    vars: { "--pk": "#fffdf5", "--pk-2": "#d9efe6", "--pk-ink": "#1b1a2e" } as CSSProperties,
    front: (
      <div className="pk pk-care">
        <span className="pk-cross" aria-hidden="true" />
        <strong className="pk-name">Smart&shy;Care</strong>
        <span className="pk-foot">Support &amp; sales CRM · now multi-tenant</span>
      </div>
    ),
    side: <span className="pk-spine">SmartCare · CRM</span>,
  },
  {
    name: "Abastece Shop",
    slug: "abastece",
    tagName: "Abastece",
    aisle: "work",
    maker: "Yandeh · 2025",
    w: 132,
    h: 196,
    d: 62,
    tag: "Checkout · up to +10%",
    kind: "E-commerce app for retailers",
    quip: "New checkout, up to 10% more conversion. Retailers noticed.",
    info: {
      description:
        "Our e-commerce app for retailers. Redesigned the Flutter checkout state management and payment validation, contributing to a conversion increase of up to 10%.",
      stack: ["Flutter", "Dart", "State management", "Payments"],
      url: "https://play.google.com/store/apps/details?id=br.com.yandeh.compras&hl=pt_BR",
    },
    media: { type: "image", src: abasteceShot, alt: "Screenshot of the Abastece Shop app" },
    vars: { "--pk": "#ff9e3d", "--pk-2": "#1d8a55", "--pk-ink": "#1b1a2e" } as CSSProperties,
    front: (
      <div className="pk pk-abastece">
        <span className="pk-kicker">B2B e-commerce app</span>
        <span className="pk-cart" aria-hidden="true">🛒</span>
        <strong className="pk-name">Abastece Shop</strong>
        <span className="pk-foot">Fresh checkout inside</span>
      </div>
    ),
    side: <span className="pk-spine">Abastece · app</span>,
  },
  {
    name: "Seller App",
    slug: "seller",
    aisle: "work",
    maker: "Gruppe · 2023–2025",
    w: 150,
    h: 126,
    d: 60,
    tag: "~$1M/month in orders",
    kind: "Seller CRM",
    quip: "Moved to Lambda for the monthly peak. 30% cheaper to run.",
    info: {
      description:
        "Built and maintained a seller-facing CRM handling 100+ orders/day and about $1M/month in operations. Moved the backend to serverless on AWS Lambda to absorb a monthly order peak, cutting infrastructure costs by 30%. Designed a configurable discount rules engine so customer pricing needed no one-off code, built the React sales portal and a Flutter product from zero to one.",
      stack: ["Node.js", "AWS Lambda", "React", "Flutter", "NoSQL", "Rules engine"],
      url: "https://gruppe.com.br/",
    },
    vars: { "--pk": "#23356b", "--pk-2": "#17244d", "--pk-ink": "#ffd27a" } as CSSProperties,
    front: (
      <div className="pk pk-seller">
        <span className="pk-kicker">Seller CRM</span>
        <strong className="pk-name">Seller App</strong>
        <span className="pk-ledger" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="pk-foot">100+ orders/day</span>
      </div>
    ),
    side: <span className="pk-spine pk-spine--short">$</span>,
  },
  {
    name: "Logi360 Checklist",
    slug: "logi360",
    tagName: "Logi360",
    aisle: "work",
    maker: "Tecadi Labs · 2022–2023",
    w: 124,
    h: 184,
    d: 22,
    tag: "Offline-first · ML Kit",
    kind: "Field operations app",
    quip: "Works with no signal in a warehouse. Checks cargo with ML, too.",
    info: {
      description:
        "Delivered an offline-first checklist platform used in 100+ daily field operations, with configurable templates, resilient sync and a reusable white-label structure. Integrated Google ML Kit to support cargo inspections and cut manual verification time by 75%.",
      stack: ["Flutter", "ML Kit", "Offline-first", "Clean Architecture", "White-label"],
      url: "https://play.google.com/store/apps/details?id=br.com.tecadilabs.checklist_app&hl=pt_BR",
    },
    media: { type: "image", src: checklistShot, alt: "Screenshot of the Logi360 Checklist app" },
    vars: { "--pk": "#c99f72", "--pk-2": "#8a6440", "--pk-ink": "#1b1a2e" } as CSSProperties,
    front: (
      <div className="pk pk-clipboard">
        <span className="pk-clip" aria-hidden="true" />
        <div className="pk-sheet">
          <strong className="pk-name">Logi360</strong>
          <span className="pk-check">Seal intact</span>
          <span className="pk-check">Cargo counted</span>
          <span className="pk-check">Photo taken</span>
          <span className="pk-foot">Checklist · offline</span>
        </div>
      </div>
    ),
    side: <span className="pk-spine pk-spine--short">✓</span>,
  },
  {
    name: "GASS App",
    slug: "gass",
    aisle: "work",
    maker: "GASS · 2021–2022",
    w: 134,
    h: 140,
    d: 84,
    tag: "60+ tools in one app",
    kind: "Restaurant management app",
    quip: "Sixty restaurant tools folded into one app. Like a good lasagna.",
    info: {
      description:
        "Built a Flutter app that consolidated 60+ management tools into one experience for 200+ B2B clients of a restaurant management consultancy. Used no-code MVPs to validate new workflows before moving the best ones into the product roadmap, and supported adoption by training consultants on the rollout.",
      stack: ["Flutter", "Firebase", "No-code MVPs", "Enablement"],
      url: "https://sistemagass.com/",
    },
    vars: { "--pk": "#fffdf5", "--pk-2": "#e5432d", "--pk-ink": "#1b1a2e" } as CSSProperties,
    front: (
      <div className="pk pk-gass">
        <span className="pk-kicker">Restaurant management</span>
        <strong className="pk-name">GASS App</strong>
        <span className="pk-foot">200+ B2B clients</span>
      </div>
    ),
    side: <span className="pk-spine pk-spine--short">🍝</span>,
    top: <span className="pk-gass-top" aria-hidden="true" />,
  },
];

export function hostOf(url: string | null): string | null {
  if (!url) return null;
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return null;
  }
}
