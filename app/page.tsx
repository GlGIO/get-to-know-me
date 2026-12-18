import Image from "next/image";
import CursorEffects from "./CursorEffects";
import ProfileChat from "./ProfileChat";
import RecruiterTools from "./RecruiterTools";
import ShopSection from "./ShopSection";
import { shopFonts } from "./loja/fonts";
import type { ShopProject } from "./loja/Shop";
import { getProfile, getRecruiterPrompt } from "@/lib/profile";
import fotoMinha from "@/assets/Fotominha.png";
import "./loja/loja.css";

export default function HomePage() {
  const { profile } = getProfile();
  const recruiterPrompt = getRecruiterPrompt();
  const shopProjects: ShopProject[] = (profile.projects ?? []).map((project) => ({
    name: project.name,
    url: project.url ?? null,
    description: project.description ?? "",
    stack: project.stack ?? [],
  }));

  return (
    <>
      <div className="cursor" aria-hidden="true" />
      <div className="dot-grid" aria-hidden="true" />

      <header className="nav-wrap">
        <nav aria-label="Main navigation">
          <a href="/" className="nav-wordmark">Giovanni Sandrini</a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#shop">Projects</a>
            <a href="mailto:sandrini.dev@gmail.com">Email</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-meta">
              <span className="hero-index">001</span>
              <span className="hero-role">Senior Product Engineer · AI &amp; B2B SaaS</span>
            </div>

            <div className="hero-split">
              <div className="hero-photo-col">
                <div className="hero-photo-wrap">
                  <Image
                    src={fotoMinha}
                    alt="Giovanni Sandrini"
                    fill
                    sizes="(max-width: 768px) 150px, 200px"
                    className="hero-photo"
                    priority
                  />
                </div>
              </div>
              <h1 className="hero-name">
                <span className="hero-line">GIOVANNI</span>
                <span className="hero-line">SANDRINI<span className="accent">.</span></span>
              </h1>
            </div>

            <div className="hero-pitch">
              <p>
                I build and ship AI products across the stack, from architecture
                and user experience to launch and measurable results.
              </p>
              <div className="hero-actions">
                <a href="#shop">Explore my projects</a>
                <a href="mailto:sandrini.dev@gmail.com">Get in touch</a>
              </div>
            </div>

            <div className="hero-bottom">
              <div className="hero-data">
                <div className="data-item">
                  <span className="data-label">Location</span>
                  <span className="data-value">Itajaí, BR</span>
                </div>
                <div className="data-div" />
                <div className="data-item">
                  <span className="data-label">Focus</span>
                  <span className="data-value">AI products · Full-stack · B2B SaaS</span>
                </div>
                <div className="data-div" />
                <div className="data-item">
                  <span className="data-label">Experience</span>
                  <span className="data-value">5+ years</span>
                </div>
              </div>
              <a href="#about" className="hero-scroll" aria-label="Scroll to about">
                <span>Scroll</span>
                <svg width="14" height="22" viewBox="0 0 14 22" fill="none" aria-hidden="true">
                  <line x1="7" y1="0" x2="7" y2="18" stroke="currentColor" strokeWidth="1.5" />
                  <polyline points="1,12 7,19 13,12" stroke="currentColor" strokeWidth="1.5" fill="none" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        <div className="stats-strip" aria-label="Selected results">
          <div className="stats-inner">
            <div className="stat-item">
              <span className="stat-num">90<span className="accent">%</span></span>
              <span className="stat-label">AI harness runs with no human interaction</span>
            </div>
            <span className="stat-sep" aria-hidden="true">—</span>
            <div className="stat-item">
              <span className="stat-num"><span className="accent">~</span>50M</span>
              <span className="stat-label">Records moved in a multi-tenant migration</span>
            </div>
            <span className="stat-sep" aria-hidden="true">—</span>
            <div className="stat-item">
              <span className="stat-num">+10<span className="accent">%</span></span>
              <span className="stat-label">Checkout conversion</span>
            </div>
          </div>
        </div>

        <section className="section" id="about">
          <div className="section-inner reveal">
            <div className="section-header">
              <span className="section-num">002</span>
              <span className="section-title">About</span>
            </div>
            <div className="about-grid">
              <div className="about-content">
                <p className="about-lead">
                  I take B2B products from architecture to launch, then measure
                  what changed.
                </p>
                <p className="about-body">
                  Five years across commerce and logistics. TypeScript and Node.js
                  are my core; React, Next.js and Vue/Nuxt on the web; Flutter on
                  mobile. At Yandeh I lead delivery across three products and
                  mentor two developers.
                </p>
                <p className="about-body">
                  Recent work: production AI with tool calling, RAG, evals and
                  agent workflows. I use AI where it removes real work.
                </p>
              </div>
              <div className="about-aside">
                <div className="about-aside-heading">
                  <h3>Where I&apos;ve worked</h3>
                  <span>2021 — now</span>
                </div>
                <ol className="career-list">
                  {(profile.experience ?? []).map((job) => (
                    <li key={`${job.company}-${job.start}`}>
                      <strong>{job.company}</strong>
                      <span>{job.role}</span>
                      <small>{job.start} — {job.end ?? "Present"}</small>
                    </li>
                  ))}
                </ol>
                <div className="about-stack">
                  <h3>Core tools</h3>
                  <p>TypeScript · Node.js · React · Next.js · PostgreSQL · Flutter</p>
                  <p>LLM apps · RAG · Agents · Evals</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--shop" id="shop">
          <div className={`shop-transition ${shopFonts}`}>
            <div className="shop-transition-inner">
              <p className="shop-transition-kicker">003 / Projects, made tangible</p>
              <h2>Software, off the shelf.</h2>
              <p>
                Every box holds a real project, from work with teams to side projects.
                Pick one up for the story and stack, or ask Bip about the decisions behind it.
              </p>
            </div>
            <ShopSection projects={shopProjects} openToWork={profile.availability?.status === "open"} />
          </div>
        </section>

        <section className="section" id="ai-briefing">
          <div className="section-inner reveal">
            <div className="section-header">
              <span className="section-num">004</span>
              <span className="section-title">AI Briefing</span>
            </div>
            <p className="rt-lead">
              Got a JD? Drop my full profile into your AI of choice and ask for
              a fit assessment. No install, no signup.
            </p>
            <p className="rt-body">
              The briefing is generated from my profile. Copy it or open it in
              ChatGPT or Claude, then paste your role description to assess fit.
            </p>
            <RecruiterTools prompt={recruiterPrompt} />
          </div>
        </section>

        <section className="section section--contact" id="contact">
          <div className="section-inner reveal">
            <div className="section-header">
              <span className="section-num">005</span>
              <span className="section-title">Contact</span>
            </div>
            <h2 className="contact-heading">Let&apos;s build<br />something<span className="accent">.</span></h2>
            <a href="mailto:sandrini.dev@gmail.com" className="contact-email">
              sandrini.dev@gmail.com
            </a>
            <div className="contact-links">
              <a href="https://www.linkedin.com/in/sandrinidev" target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
              <a href="https://github.com/GlGIO" target="_blank" rel="noopener noreferrer">
                GitHub ↗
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
