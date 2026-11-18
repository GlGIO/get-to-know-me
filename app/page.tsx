import Image from "next/image";
import CursorEffects from "./CursorEffects";
import ProfileChat from "./ProfileChat";
import RecruiterTools from "./RecruiterTools";
import { getRecruiterPrompt } from "@/lib/profile";
import fotoMinha from "@/assets/Fotominha.png";

export default function HomePage() {
  const recruiterPrompt = getRecruiterPrompt();
  return (
    <>
      <div className="cursor" aria-hidden="true"></div>
      <div className="dot-grid" aria-hidden="true"></div>

      <header className="nav-wrap">
        <nav>
          <a href="/" className="nav-wordmark">Giovanni Sandrini</a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#projects">Projects</a>
            <a href="mailto:sandrini.dev@gmail.com">Email</a>
          </div>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-meta">
              <span className="hero-index">001</span>
              <span className="hero-role">Senior Product Engineer · AI & B2B SaaS</span>
            </div>

            <div className="hero-split">
              <div className="hero-photo-col">
                <div className="hero-photo-wrap">
                  <Image
                    src={fotoMinha}
                    alt="Giovanni Sandrini"
                    fill
                    sizes="360px"
                    className="hero-photo"
                    priority
                  />
                </div>
              </div>
              <h1 className="hero-name">
                <span className="hero-line">GIOVANNI</span>
                <span className="hero-line">
                  SANDRINI<span className="accent">.</span>
                </span>
              </h1>
            </div>

            <div className="hero-bottom">
              <div className="hero-data">
                <div className="data-item">
                  <span className="data-label">Location</span>
                  <span className="data-value">Itajaí, BR</span>
                </div>
                <div className="data-div"></div>
                <div className="data-item">
                  <span className="data-label">Focus</span>
                  <span className="data-value">AI products · Full-stack · B2B SaaS</span>
                </div>
                <div className="data-div"></div>
                <div className="data-item">
                  <span className="data-label">Experience</span>
                  <span className="data-value">5+ years</span>
                </div>
              </div>
              <a href="#about" className="hero-scroll" aria-label="Scroll down">
                <span>Scroll</span>
                <svg
                  width="14"
                  height="22"
                  viewBox="0 0 14 22"
                  fill="none"
                  aria-hidden="true"
                >
                  <line
                    x1="7"
                    y1="0"
                    x2="7"
                    y2="18"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <polyline
                    points="1,12 7,19 13,12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* STATS STRIP */}
        <div className="stats-strip">
          <div className="stats-inner">
            <div className="stat-item">
              <span className="stat-num">
                90<span className="accent">%</span>
              </span>
              <span className="stat-label">AI harness runs with no human interaction</span>
            </div>
            <span className="stat-sep">—</span>
            <div className="stat-item">
              <span className="stat-num">
                <span className="accent">~</span>50M
              </span>
              <span className="stat-label">Records moved in a multi-tenant migration</span>
            </div>
            <span className="stat-sep">—</span>
            <div className="stat-item">
              <span className="stat-num">
                +10<span className="accent">%</span>
              </span>
              <span className="stat-label">Checkout conversion</span>
            </div>
            <span className="stat-sep">—</span>
            <div className="stat-item">
              <span className="stat-num">
                5<span className="accent">+</span>
              </span>
              <span className="stat-label">Years shipping products</span>
            </div>
          </div>
        </div>

        {/* ABOUT */}
        <section className="section" id="about">
          <div className="section-inner reveal">
            <div className="section-header">
              <span className="section-num">002</span>
              <span className="section-title">About</span>
            </div>
            <div className="about-content">
              <p className="about-lead">
                I build AI-native B2B products end to end, where the
                architecture, the user experience and the business outcome
                all matter at the same time.
              </p>
              <p className="about-body">
                Five years shipping across B2B SaaS, commerce and logistics.
                TypeScript and Node.js are my core, with React, Next.js and
                Vue/Nuxt on the web and a long Flutter background on mobile.
                Today I lead architecture and delivery across three products
                and mentor two developers.
              </p>
              <p className="about-body">
                Most of my recent work is applied AI in production: LLM
                features with tool calling, RAG, evals and prompt versioning,
                and agent workflows that change how a whole engineering team
                ships. I reach for the boring, durable solution first; AI shows
                up where it removes real work.
              </p>
            </div>
          </div>
        </section>

        {/* STACK */}
        <section className="section" id="stack">
          <div className="section-inner reveal">
            <div className="section-header">
              <span className="section-num">003</span>
              <span className="section-title">Stack</span>
            </div>
            <div className="stack-rows">
              <div className="stack-row">
                <span className="stack-cat">Core</span>
                <div className="stack-tags">
                  <span>TypeScript</span>
                  <span>JavaScript</span>
                  <span>Node.js</span>
                  <span>SQL</span>
                </div>
              </div>
              <div className="stack-row">
                <span className="stack-cat">Web & mobile</span>
                <div className="stack-tags">
                  <span>React</span>
                  <span>Next.js</span>
                  <span>Vue / Nuxt</span>
                  <span>Flutter</span>
                </div>
              </div>
              <div className="stack-row">
                <span className="stack-cat">Services & data</span>
                <div className="stack-tags">
                  <span>NestJS</span>
                  <span>Fastify</span>
                  <span>PostgreSQL</span>
                  <span>Redis</span>
                  <span>MongoDB</span>
                </div>
              </div>
              <div className="stack-row">
                <span className="stack-cat">Cloud & delivery</span>
                <div className="stack-tags">
                  <span>AWS Lambda</span>
                  <span>SQS / SNS</span>
                  <span>Docker</span>
                  <span>CI/CD</span>
                  <span>GitHub Actions</span>
                  <span>Playwright</span>
                </div>
              </div>
              <div className="stack-row">
                <span className="stack-cat">Applied AI</span>
                <div className="stack-tags">
                  <span>LLM apps</span>
                  <span>RAG</span>
                  <span>Tool calling</span>
                  <span>Agents</span>
                  <span>Evals</span>
                  <span>Prompt versioning</span>
                  <span>MCP</span>
                  <span>Claude Code</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WORK */}
        <section className="section" id="work">
          <div className="section-inner reveal">
            <div className="section-header">
              <span className="section-num">004</span>
              <span className="section-title">Work</span>
            </div>
            <div className="work-list">
              <div className="work-item">
                <span className="work-num">01</span>
                <div className="work-body">
                  <div className="work-top">
                    <h3 className="work-title">Retail Technology Company</h3>
                    <span className="work-period">2025 — Present</span>
                  </div>
                  <p className="work-desc">
                    Senior Software Engineer at a technology company for retail
                    with several solutions. I lead architecture and end-to-end
                    delivery across three products and mentor two developers.
                  </p>
                  <div className="work-projects">
                    <div className="work-project work-project--featured">
                      <div className="work-project-featured-copy">
                        <span className="work-project-label">AI Engineering Harness</span>
                        <p className="work-project-desc">
                          Helped implement an internal harness that lets coding
                          agents take a feature from spec to pull request, with
                          tests and review gates and a human approval at the
                          end. About 90% of runs finish with no human
                          interaction, and small and medium features run in
                          about 2-3 hours.
                        </p>
                      </div>
                    </div>
                    <div className="work-project work-project--secondary">
                      <span className="work-project-label">Customer CRM</span>
                      <p className="work-project-desc">
                        Led the CRM&apos;s migration to multi-tenant so it could
                        serve other companies: more than 100 tables and about
                        50 million records, with agents writing the code under
                        my review.
                      </p>
                    </div>
                    <div className="work-project work-project--secondary">
                      <span className="work-project-label">AI Marketing Product</span>
                      <p className="work-project-desc">
                        Worked on an AI workflow that turns campaign inputs into
                        promotion-ready assets, cutting creation time by more
                        than 95%.
                      </p>
                    </div>
                    <div className="work-project work-project--secondary">
                      <span className="work-project-label">Commerce App</span>
                      <p className="work-project-desc">
                        Checkout improvements in the commerce app that
                        contributed to a conversion increase of up to 10%.
                      </p>
                    </div>
                  </div>
                  <div className="work-tags">
                    <span>TypeScript</span>
                    <span>Node.js</span>
                    <span>React</span>
                    <span>Nuxt</span>
                    <span>PostgreSQL</span>
                    <span>AI Agents</span>
                  </div>
                </div>
              </div>

              <div className="work-item">
                <span className="work-num">02</span>
                <div className="work-body">
                  <div className="work-top">
                    <h3 className="work-title">Seller CRM</h3>
                    <span className="work-period">2023 — 2025</span>
                  </div>
                  <p className="work-desc">
                    Built and maintained a seller-facing CRM handling 100+
                    orders/day and over $1M/month in operations. Improved the
                    system from both sides: product behavior for operators and
                    backend foundations that cut infrastructure costs by 30%
                    and made complex pricing logic possible.
                  </p>
                  <div className="work-tags">
                    <span>Node.js</span>
                    <span>AWS Lambda</span>
                    <span>Flutter</span>
                    <span>NoSQL</span>
                    <span>Rules Engine</span>
                  </div>
                </div>
              </div>

              <div className="work-item">
                <span className="work-num">03</span>
                <div className="work-body">
                  <div className="work-top">
                    <h3 className="work-title">Field Operations Checklist</h3>
                    <span className="work-period">2022 — 2023</span>
                  </div>
                  <p className="work-desc">
                    Delivered an offline-first checklist platform used in
                    100+ daily field operations, with configurable templates,
                    resilient sync, and a reusable white-label structure.
                    Integrated ML-based vision to support cargo inspections
                    and cut manual verification time by 75%.
                  </p>
                  <div className="work-tags">
                    <span>Flutter</span>
                    <span>ML Kit</span>
                    <span>Offline-first</span>
                    <span>Clean Architecture</span>
                    <span>White-label</span>
                  </div>
                </div>
              </div>

              <div className="work-item">
                <span className="work-num">04</span>
                <div className="work-body">
                  <div className="work-top">
                    <h3 className="work-title">B2B Management Suite</h3>
                    <span className="work-period">2021 — 2022</span>
                  </div>
                  <p className="work-desc">
                    Built an app that consolidated 60+ management tools into
                    one experience for 200+ B2B clients. Used no-code MVPs to
                    validate new workflows before moving the best ones into the
                    product roadmap, and supported adoption by training
                    consultants on the rollout.
                  </p>
                  <div className="work-tags">
                    <span>Flutter</span>
                    <span>Firebase</span>
                    <span>No-code MVPs</span>
                    <span>Enablement</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section" id="projects">
          <div className="section-inner reveal">
            <div className="section-header">
              <span className="section-num">005</span>
              <span className="section-title">Projects</span>
            </div>
            <div className="work-list">
              <div className="work-item">
                <span className="work-num">01</span>
                <div className="work-body">
                  <div className="work-top">
                    <h3 className="work-title">Speakmate</h3>
                    <span className="work-period">Personal project</span>
                  </div>
                  <p className="work-company">
                    <a
                      href="https://speakmate.sandrinidev.com.br/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-company-link"
                    >
                      speakmate.sandrinidev.com.br
                    </a>{" "}
                    · Live
                  </p>
                  <p className="work-desc">
                    A real-time AI English teacher, built from zero. The
                    conversation runs over WebRTC with a real-time voice model;
                    the transcript is then checked against a syllabus and
                    skills, and the lessons adapt over time. It is live:
                    five free speaking minutes, then a monthly plan. I use it
                    every week.
                  </p>
                  <div className="work-tags">
                    <span>Next.js</span>
                    <span>WebRTC</span>
                    <span>Real-time voice AI</span>
                    <span>TypeScript</span>
                  </div>
                </div>
              </div>

              <div className="work-item">
                <span className="work-num">02</span>
                <div className="work-body">
                  <div className="work-top">
                    <h3 className="work-title">know-me</h3>
                    <span className="work-period">Open source</span>
                  </div>
                  <p className="work-desc">
                    An npm package for developer portfolios: a chat widget plus
                    an MCP server, so AI tools can query a developer&apos;s
                    profile directly. This site runs it: the chat in the corner
                    and the endpoint in the AI Briefing below.
                  </p>
                  <div className="work-tags">
                    <span>TypeScript</span>
                    <span>React</span>
                    <span>MCP</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI BRIEFING — for recruiters */}
        <section className="section" id="ai-briefing">
          <div className="section-inner reveal">
            <div className="section-header">
              <span className="section-num">006</span>
              <span className="section-title">AI Briefing</span>
            </div>
            <p className="rt-lead">
              Got a JD? Drop my full profile into your AI of choice and ask for
              a fit assessment. No install, no signup.
            </p>
            <p className="rt-body">
              The briefing is auto-generated from my profile. Copy it or open
              it pre-filled in ChatGPT or Claude — paste your role description
              right after, and the AI will tell you whether to reach out.
            </p>
            <RecruiterTools prompt={recruiterPrompt} />
          </div>
        </section>

        {/* CONTACT */}
        <section className="section section--contact" id="contact">
          <div className="section-inner reveal">
            <div className="section-header">
              <span className="section-num">007</span>
              <span className="section-title">Contact</span>
            </div>
            <h2 className="contact-heading">
              Let&apos;s build
              <br />
              something<span className="accent">.</span>
            </h2>
            <a href="mailto:sandrini.dev@gmail.com" className="contact-email">
              sandrini.dev@gmail.com
            </a>
            <div className="contact-links">
              <a
                href="https://www.linkedin.com/in/sandrinidev"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span>© 2026 Giovanni Sandrini</span>
        <span>Built with Next.js</span>
      </footer>

      <CursorEffects />
      <ProfileChat />
    </>
  );
}
