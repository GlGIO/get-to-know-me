/** Work history printed as a shop receipt. Mirrors the anonymized copy on the home page. */

interface Line {
  item: string;
  period: string;
  where: string;
  notes: string[];
}

const LINES: Line[] = [
  {
    item: "Senior Software Engineer",
    period: "2025–now",
    where: "Retail tech company · AI products",
    notes: [
      "AI harness: ~90% of agent runs need no human touch",
      "Multi-tenant CRM migration, ~50M records",
      "AI marketing workflow: creation time −95%",
      "Checkout work: conversion up to +10%",
    ],
  },
  {
    item: "Seller CRM",
    period: "2023–2025",
    where: "100+ orders/day · $1M+/month",
    notes: ["Infrastructure costs −30%", "Complex pricing rules engine"],
  },
  {
    item: "Field Operations Checklist",
    period: "2022–2023",
    where: "Offline-first · Flutter",
    notes: ["ML vision for cargo inspections", "Manual verification time −75%"],
  },
  {
    item: "B2B Management Suite",
    period: "2021–2022",
    where: "200+ B2B clients",
    notes: ["60+ tools merged into one app"],
  },
];

interface Props {
  printed: boolean;
  openToWork: boolean;
}

export default function Receipt({ printed, openToWork }: Props) {
  return (
    <div className={`receipt ${printed ? "receipt--printed" : ""}`} id="receipt" aria-hidden={!printed}>
      <div className="receipt-paper">
        <p className="r-center r-strong">SANDRINI &amp; CIA.</p>
        <p className="r-center">Itajaí, BR · sandrinidev.com.br</p>
        <p className="r-center">Giovanni Sandrini · Senior Product Engineer</p>
        <p className="r-rule" />
        <p className="r-row r-head">
          <span>QTY ITEM</span>
          <span>PERIOD</span>
        </p>
        {LINES.map((l) => (
          <div key={l.item} className="r-line">
            <p className="r-row r-strong">
              <span>1 {l.item}</span>
              <span>{l.period}</span>
            </p>
            <p className="r-indent">{l.where}</p>
            {l.notes.map((n) => (
              <p key={n} className="r-indent r-note">
                {n}
              </p>
            ))}
          </div>
        ))}
        <p className="r-rule" />
        <p className="r-row r-strong">
          <span>SUBTOTAL YEARS</span>
          <span>5+</span>
        </p>
        <p className="r-row">
          <span>CORE</span>
          <span>TS · Node · React · Next · Flutter</span>
        </p>
        <p className="r-row">
          <span>APPLIED AI</span>
          <span>RAG · tools · agents · evals</span>
        </p>
        <p className="r-rule" />
        <p className="r-row r-strong r-total">
          <span>STATUS</span>
          <span>{openToWork ? "OPEN TO NEW ROLES" : "NOT LOOKING"}</span>
        </p>
        <p className="r-indent">Remote from Brazil · overlaps US hours</p>
        <p className="r-rule" />
        <div className="r-links">
          <a href="mailto:sandrini.dev@gmail.com">sandrini.dev@gmail.com</a>
          <a href="https://www.linkedin.com/in/sandrinidev" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://github.com/GlGIO" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="/details">Full details</a>
        </div>
        <p className="r-center r-small">AI agents: POST /api/mcp · GET /api/profile.md</p>
        <span className="r-barcode" aria-hidden="true" />
        <p className="r-center r-small">Thanks for stopping by. Volte sempre!</p>
      </div>
    </div>
  );
}
