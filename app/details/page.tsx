import Image from "next/image";
import CursorEffects from "../CursorEffects";
import ProfileChat from "../ProfileChat";
import RecruiterTools from "../RecruiterTools";
import WorkVideoPreview from "../WorkVideoPreview";
import { getRecruiterPrompt } from "@/lib/profile";
import abasteceShopImage from "@/assets/abastece_shop.png";
import checklistImage from "@/assets/checklist_screenshot.png";
import fotoMinha from "@/assets/Fotominha.png";

export default function DetailsPage() {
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
            <a
              href="https://github.com/GlGIO"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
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
                    <h3 className="work-title">Yandeh Product Suite</h3>
                    <span className="work-period">2025 — Present</span>
                  </div>
                  <p className="work-company">
                    <a
                      href="https://yandeh.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-company-link"
                    >
                      Yandeh
                    </a>{" "}
                    · Business Tech in Retail · $100M GMV
                  </p>
                  <p className="work-desc">
                    Senior Software Engineer. I lead architecture and
                    end-to-end delivery across three products and mentor two
                    developers. Started on the e-commerce app and moved in
                    January 2026 to the innovation squad that owns the AI
                    products.
                  </p>
                  <div className="work-projects">
                    <div className="work-project work-project--featured">
                      <div className="work-project-featured-copy">
                        <span className="work-project-label">
                          <a
                            href="https://cartazi.com.br/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="work-company-link"
                          >
                            Cartazi
                          </a>{" "}
                          · AI marketing product
                        </span>
                        <p className="work-project-desc">
                          A self-serve product for retailers: describe the
                          offer and the AI creates a promo tabloid (PDF to
                          print or PNG for WhatsApp), a banner with the
                          store&apos;s products, prices and style, or an
                          8-second video for WhatsApp and Stories.
                        </p>
                        <p className="work-project-desc">
                          Built from zero, driving the architecture and the
                          product decisions: a Nuxt monorepo in TypeScript with
                          LLM tool calling, multimodal image and video
                          generation, RAG over each customer&apos;s purchases,
                          and multi-provider generation with fallback. Evals
                          and prompt versioning cut images that needed a
                          regeneration from about 1 in 10 to 1% or less.
                          Campaign creation went from 2-3 hours with designers
                          to 2-3 minutes, and it now produces about 2,000
                          assets a month.
                        </p>
                      </div>
                      <WorkVideoPreview
                        src="https://static-b2b.yandeh.com.br/tabloide_maker/videos/midia-pro-mkt.mp4"
                        title="Cartazi video"
                      />
                    </div>
                    <div className="work-project work-project--secondary">
                      <span className="work-project-label">AI Engineering Harness</span>
                      <p className="work-project-desc">
                        Proposed and built, with a staff engineer, the
                        company&apos;s harness for coding agents, shipped as a
                        Claude Code plugin. I owned the workflows and the
                        integrations with internal tools. Pilot Feature takes a
                        spec to a pull request: preflight checks, spec sign-off,
                        plan, implementation, migrations scored before they run
                        in staging, tests as a real user and an adversarial AI
                        review before the human one. Agents never merge or
                        deploy. 20+ developers across five teams use it; about
                        90% of runs finish with no human interaction.
                      </p>
                    </div>
                    <div className="work-project work-project--secondary">
                      <span className="work-project-label">SmartCare · Multi-tenant migration</span>
                      <p className="work-project-desc">
                        Led the move of our support and sales CRM to
                        multi-tenant so it could be sold to other companies.
                        Chose a shared schema with tenant and organization IDs
                        over a deployment or a schema per client, with a
                        tenant-injecting data layer and Postgres row-level
                        security. Agents wrote 40,000+ lines under my review
                        across 122 tables and about 50 million records. A CI/CD
                        gate logs in as real users of two tenants after each
                        deploy to prove no data leaks. Cutover with one hour of
                        announced downtime, no rollback, no incident.
                      </p>
                    </div>
                    <div className="work-project work-project--secondary">
                      <span className="work-project-label">SmartCare · Integrations and AI</span>
                      <p className="work-project-desc">
                        Built the CloudTalk voice integration through webhooks:
                        calls reach the agent with customer data, a transcript
                        and an automatic ticket, over a hundred calls a day.
                        Moved outbound messaging from an in-process queue to
                        SNS/SQS with Lambda consumers; 99.9% of campaign sends
                        are delivered. Shipped AI ticket categorization and
                        action suggestions for agents during client
                        onboardings, and I am designing the AI flows for the
                        support and sales service.
                      </p>
                    </div>
                    <div className="work-project work-project--secondary">
                      <div className="work-split">
                        <div className="work-split-copy">
                          <span className="work-project-label">
                            Abastece Shop
                          </span>
                          <p className="work-project-desc">
                            Our e-commerce app for retailers. Redesigned the
                            Flutter checkout state management and payment
                            validation, contributing to a conversion increase
                            of up to 10%.
                          </p>
                        </div>
                        <div className="work-side-media">
                          <a
                            href="https://play.google.com/store/apps/details?id=br.com.yandeh.compras&hl=pt_BR"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="work-shot-link"
                            aria-label="Abrir Abastece Shop na Play Store"
                          >
                            <Image
                              src={abasteceShopImage}
                              alt="Screenshot do app Abastece Shop"
                              className="work-shot-image"
                            />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="work-tags">
                    <span>TypeScript</span>
                    <span>Node.js</span>
                    <span>Nuxt</span>
                    <span>React</span>
                    <span>Flutter</span>
                    <span>PostgreSQL</span>
                    <span>SQS / SNS</span>
                    <span>AI Agents</span>
                  </div>
                </div>
              </div>

              <div className="work-item">
                <span className="work-num">02</span>
                <div className="work-body">
                  <div className="work-top">
                    <h3 className="work-title">Seller App</h3>
                    <span className="work-period">2023 — 2025</span>
                  </div>
                  <p className="work-company">
                    <a
                      href="https://gruppe.com.br/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-company-link"
                    >
                      Gruppe
                    </a>{" "}
                    · Software House · 50 logistics clients
                  </p>
                  <p className="work-desc">
                    Built and maintained a seller-facing CRM handling 100+
                    orders/day and about $1M/month in operations. Moved the
                    backend to serverless on AWS Lambda to absorb a monthly
                    order peak, cutting infrastructure costs by 30%. Designed a
                    configurable discount rules engine so customer pricing
                    needed no one-off code, built the React sales portal and a
                    Flutter product from zero to one.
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
                  <div className="work-split">
                    <div className="work-split-copy">
                      <div className="work-top">
                        <h3 className="work-title">Logi360 - Checklist</h3>
                        <span className="work-period">2022 — 2023</span>
                      </div>
                      <p className="work-company">
                        <a
                          href="https://www.tecadilabs.com.br/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="work-company-link"
                        >
                          Tecadi Labs
                        </a>{" "}
                        · Logistics · 300K+ m² warehousing
                      </p>
                      <p className="work-desc">
                        Delivered an offline-first checklist platform used in
                        100+ daily field operations, with configurable
                        templates, resilient sync, and a reusable white-label
                        structure. Integrated Google ML Kit to support cargo
                        inspections and cut manual verification time by 75%.
                      </p>
                    </div>
                    <div className="work-side-media">
                      <a
                        href="https://play.google.com/store/apps/details?id=br.com.tecadilabs.checklist_app&hl=pt_BR"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-shot-link work-shot-link--wide"
                        aria-label="Abrir Logi360 Checklist na Play Store"
                      >
                        <Image
                          src={checklistImage}
                          alt="Screenshot do app Logi360 Checklist"
                          className="work-shot-image"
                        />
                      </a>
                    </div>
                  </div>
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
                    <h3 className="work-title">GASS App</h3>
                    <span className="work-period">2021 — 2022</span>
                  </div>
                  <p className="work-company">
                    <a
                      href="https://sistemagass.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-company-link"
                    >
                      GASS
                    </a>{" "}
                    · Restaurant Management Consultancy
                  </p>
                  <p className="work-desc">
                    Built a Flutter app that consolidated 60+ management tools
                    into one experience for 200+ B2B clients. Used no-code
                    MVPs to validate new workflows before moving the best ones
                    into the product roadmap, and supported adoption by
                    training consultants on the rollout.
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
                    skills, and the lessons adapt over time. I started it because my paid English course felt repetitive,
                    and used it to learn WebRTC and how voice models work
                    underneath. The hardest parts were voice latency and giving
                    useful feedback while the person is still speaking. It is live:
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
                  <p className="work-company">
                    <a
                      href="https://www.npmjs.com/package/@glgio/know-me"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-company-link"
                    >
                      @glgio/know-me on npm
                    </a>{" "}
                    · Open source
                  </p>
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
              The briefing is auto-generated from{" "}
              <a
                href="/api/profile.md"
                target="_blank"
                rel="noopener noreferrer"
                className="rt-link"
              >
                /api/profile.md
              </a>
              . Copy it or open it pre-filled in ChatGPT or Claude — paste
              your role description right after, and the AI will tell you
              whether to reach out.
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
                href="https://github.com/GlGIO"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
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
