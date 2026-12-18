"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import Box from "./Box";
import Clerk from "./Clerk";
import Receipt from "./Receipt";
import Image from "next/image";
import { PACKAGING, hostOf, type Aisle, type Packaging } from "./packaging";
import { Bell, Cat, Lamp, Printer, Robot, ShopWindow, type RobotMood } from "./art";

export interface ShopProject {
  name: string;
  url: string | null;
  description: string;
  stack: string[];
}

interface Product extends ShopProject {
  pack: Packaging;
}

interface Props {
  projects: ShopProject[];
  openToWork: boolean;
  embedded?: boolean;
  active?: boolean;
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** Keep the complete illustrated room visible in one desktop viewport. */
const STAGE_W = 1440;
const STAGE_H = 990;
const STAGE_MIN_VIEWPORT = 901;

export default function Shop({ projects, openToWork, embedded = false, active = true }: Props) {
  // Side projects read their copy from know-me.yaml; day-job products carry it inline.
  const allProducts: Product[] = PACKAGING.flatMap((pack) => {
    const p = projects.find((x) => x.name === pack.name);
    if (p) return [{ ...p, pack }];
    if (pack.info) return [{ name: pack.name, ...pack.info, pack }];
    return [];
  });
  const shelves: { aisle: Aisle; title: string; note: string; items: Product[] }[] = [
    { aisle: "work", title: "Day job", note: "Shipped with teams", items: allProducts.filter((p) => p.pack.aisle === "work") },
    { aisle: "home", title: "Side projects", note: "Built after hours", items: allProducts.filter((p) => p.pack.aisle === "home") },
  ];

  const [selected, setSelected] = useState<Product | null>(null);
  const [clerkOpen, setClerkOpen] = useState(false);
  const [anchor, setAnchor] = useState<{ right: number; top: number } | null>(null);
  const [question, setQuestion] = useState<{ text: string; id: number } | null>(null);
  const [printing, setPrinting] = useState(false);
  const [printed, setPrinted] = useState(false);
  const [ringing, setRinging] = useState(false);
  const [talking, setTalking] = useState(false);
  const [greeting, setGreeting] = useState(false);
  const [quip, setQuip] = useState<string | null>(null);
  const lastQuip = useRef<string>("");
  if (quip) lastQuip.current = quip;
  const [opened, setOpened] = useState(false);
  const opener = useRef<HTMLButtonElement | null>(null);
  const sceneRef = useRef<HTMLElement>(null);
  const robotRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  // Fit the complete room below the site's desktop navigation.
  useEffect(() => {
    const fit = () => {
      const scene = sceneRef.current;
      if (!scene) return;
      const w = document.documentElement.clientWidth;
      if (w < STAGE_MIN_VIEWPORT) {
        scene.style.removeProperty("--fit");
      } else {
        const availableHeight = window.innerHeight - (embedded ? 60 : 0);
        const k = Math.min(w / STAGE_W, availableHeight / STAGE_H, 1);
        scene.style.setProperty("--fit", k.toFixed(4));
      }
    };
    fit();
    window.addEventListener("resize", fit);
    // Open the shop once the frame is sized, so the intro plays in place.
    const raf = requestAnimationFrame(() => setOpened(true));
    return () => {
      window.removeEventListener("resize", fit);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Bip waves hello at the end of the intro.
  useEffect(() => {
    if (!opened || reduced || !active) return;
    const t = window.setTimeout(() => {
      setGreeting(true);
      window.setTimeout(() => setGreeting(false), 900);
    }, 2100);
    return () => window.clearTimeout(t);
  }, [opened, reduced, active]);

  // Pointer drives Bip's eyes and the multiplane parallax.
  useEffect(() => {
    if (reduced || !active) return;
    let raf = 0;
    const scene = sceneRef.current;
    const layers = ([
      [".window", -5, -3],
      [".signboard", -6, -2],
      [".shelves", -10, -4],
    ] as const).map(([selector, x, y]) => ({ element: scene?.querySelector<HTMLElement>(selector), x, y }));
    const onMove = (e: globalThis.PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const robot = robotRef.current;
        if (robot) {
          const r = robot.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height * 0.3);
          const len = Math.hypot(dx, dy) || 1;
          const k = Math.min(1, len / 400);
          robot.style.setProperty("--ex", `${((dx / len) * 9 * k).toFixed(2)}px`);
          robot.style.setProperty("--ey", `${((dy / len) * 6 * k).toFixed(2)}px`);
        }
        if (window.innerWidth >= STAGE_MIN_VIEWPORT) {
          const px = (e.clientX / window.innerWidth) * 2 - 1;
          const py = (e.clientY / window.innerHeight) * 2 - 1;
          for (const { element, x, y } of layers) {
            if (element) element.style.translate = `${(px * x).toFixed(1)}px ${(py * y).toFixed(1)}px`;
          }
        }
      });
    };
    const onResize = () => {
      if (window.innerWidth < STAGE_MIN_VIEWPORT) {
        for (const { element } of layers) element?.style.removeProperty("translate");
      }
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
      for (const { element } of layers) element?.style.removeProperty("translate");
    };
  }, [reduced, active]);

  /** Where the chat balloon should sit so it points at Bip, if he is on screen. */
  const anchorBesideBip = () => {
    const r = robotRef.current?.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    if (!r || vw < STAGE_MIN_VIEWPORT) return null;
    if (r.bottom < 0 || r.top > window.innerHeight || r.left < 420) return null;
    const padH = Math.min(560, window.innerHeight - 60);
    const top = Math.max(16, Math.min(r.top + r.height * 0.28 - 136, window.innerHeight - padH - 16));
    return { right: Math.round(vw - r.left + 22), top: Math.round(top) };
  };

  const openClerk = () => {
    setQuip(null);
    setAnchor(anchorBesideBip());
    setClerkOpen(true);
  };

  const mood: RobotMood = ringing || greeting ? "surprised" : talking || quip ? "talking" : clerkOpen ? "listening" : "idle";

  const ringBell = () => {
    setRinging(true);
    window.setTimeout(() => setRinging(false), 900);
    window.setTimeout(openClerk, reduced ? 0 : 380);
  };

  const askAbout = (p: Product) => {
    setSelected(null);
    setQuestion({ text: `Tell me about ${p.name}. What was hard about building it?`, id: Date.now() });
    openClerk();
  };

  const printReceipt = () => {
    if (printed) {
      document.getElementById("receipt")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    setPrinting(true);
    window.setTimeout(
      () => {
        setPrinting(false);
        setPrinted(true);
        window.setTimeout(
          () => document.getElementById("receipt")?.scrollIntoView({ behavior: "smooth", block: "start" }),
          60,
        );
      },
      reduced ? 0 : 900,
    );
  };

  const closeInspect = useCallback(() => {
    setSelected(null);
    opener.current?.focus();
  }, []);

  const showQuip = (p: Product | null) => {
    if (clerkOpen) return;
    setQuip(p ? p.pack.quip : null);
  };

  return (
    <div className={`shop ${embedded ? "shop--embedded" : ""} ${active ? "" : "shop--paused"}`}>
      <section ref={sceneRef} className={`scene ${opened ? "is-open" : ""}`} aria-label="The shop">
        <div className="stage">
          <div className="lamp lamp--a" aria-hidden="true">
            <Lamp shade="#1f8a70" />
            <span className="lamp-cone">
              {Array.from({ length: 4 }, (_, i) => (
                <i key={i} className="mote" style={{ "--m": i } as CSSProperties} />
              ))}
            </span>
          </div>
          <div className="lamp lamp--b" aria-hidden="true">
            <Lamp shade="#e5432d" />
            <span className="lamp-cone">
              {Array.from({ length: 4 }, (_, i) => (
                <i key={i} className="mote" style={{ "--m": i + 3 } as CSSProperties} />
              ))}
            </span>
          </div>

          <header className="signboard">
            <span className="sign-chain sign-chain--l" aria-hidden="true" />
            <span className="sign-chain sign-chain--r" aria-hidden="true" />
            {embedded ? (
              <h2 className="sign">Sandrini <span className="sign-amp">&amp;</span> Cia.</h2>
            ) : (
              <h1 className="sign">Sandrini <span className="sign-amp">&amp;</span> Cia.</h1>
            )}
            <p className="sign-est">Software made by hand · Itajaí, BR · since 2021</p>
          </header>

          <div className="window" aria-hidden="true">
            <ShopWindow />
            <a className={`plaque ${openToWork ? "" : "plaque--closed"}`} href="mailto:sandrini.dev@gmail.com" tabIndex={-1}>
              {openToWork ? "Open" : "Closed"}
            </a>
          </div>

          <div className="shelves">
            {shelves.map(({ aisle, title, note, items }) => (
              <div key={aisle} className={`shelf shelf--${aisle}`} role="group" aria-label={`${title} products`}>
                <div className="shelf-heading">
                  <h3>{title}</h3>
                  <span>{note}</span>
                </div>
                <div className="shelf-items">
                  {items.map((p, i) => (
                  <div key={p.pack.slug} className="shelf-slot" style={{ "--n": i } as CSSProperties}>
                    <button
                      type="button"
                      className="shelf-item"
                      onClick={(e) => {
                        opener.current = e.currentTarget;
                        setQuip(null);
                        setSelected(p);
                      }}
                      onPointerEnter={(e) => e.pointerType === "mouse" && showQuip(p)}
                      onPointerLeave={() => showQuip(null)}
                      onFocus={() => showQuip(p)}
                      onBlur={() => showQuip(null)}
                      aria-label={`Pick up ${p.name}: ${p.pack.kind}`}
                      style={{ "--w": `${p.pack.w}px`, "--h": `${p.pack.h}px` } as CSSProperties}
                    >
                      <span className="shelf-shadow" aria-hidden="true" />
                      <span className="box-wiggle">
                        <Box pack={p.pack} stack={p.stack} url={p.url} />
                      </span>
                    </button>
                    <span className="tag">
                      <strong>{p.pack.tagName ?? p.name}</strong>
                      <span>{p.pack.tag}</span>
                    </span>
                  </div>
                  ))}
                </div>
                <div className="plank" aria-hidden="true">
                  <span className="bracket bracket--l" />
                  <span className="bracket bracket--r" />
                </div>
              </div>
            ))}
          </div>

          <div className="robot-spot" ref={robotRef}>
            <p className={`quip ${quip ? "quip--on" : ""}`} aria-live="polite">
              {quip ?? lastQuip.current}
            </p>
            <button type="button" className="robot-btn" onClick={openClerk} aria-label="Talk to Bip, the AI clerk">
              <Robot mood={mood} />
            </button>
          </div>

          <div className="counter" id="counter">
            <div className="countertop" aria-hidden="true" />
            <div className="counter-front" aria-hidden="true" />

            <div className="chalkboard">
              <p className="chalk-eyebrow">Today&apos;s special</p>
              <p className="chalk-text">
                Hi, I&apos;m Giovanni, a senior product engineer. These shelves hold what I&apos;ve built with teams and after hours.
              </p>
              <p className="chalk-hint">Pick one up ↑</p>
            </div>

            <div className="counter-props">
              <span className="cat" aria-hidden="true">
                <Cat />
                <span className="zzz">
                  <i>z</i>
                  <i>z</i>
                  <i>Z</i>
                </span>
              </span>

              <button
                type="button"
                className={`prop printer ${printing ? "printer--printing" : ""} ${printed ? "printer--done" : ""}`}
                onClick={printReceipt}
                aria-controls="receipt"
                aria-expanded={printed}
              >
                <Printer />
                <span className="prop-label">
                  <strong>{printed ? "See my receipt" : "Print my receipt"}</strong>
                  <span>Work history, the short version</span>
                </span>
              </button>

              <button type="button" className={`prop bell ${ringing ? "bell--ring" : ""}`} onClick={ringBell}>
                <span className="ding" aria-hidden="true">
                  Ding!
                </span>
                <Bell />
                <span className="prop-label">
                  <strong>Ring for Bip</strong>
                  <span>The AI clerk knows my work</span>
                </span>
              </button>
            </div>
          </div>
          <div className="light-wash" aria-hidden="true" />
        </div>

        <div className="scene-light" aria-hidden="true" />
        <div className="scene-dark" aria-hidden="true" />
      </section>

      <Receipt printed={printed} openToWork={openToWork} />

      {!embedded && (
        <footer className="shop-foot">
          <span>Sandrini &amp; Cia. · prototype</span>
          <a href="/">See the current site</a>
        </footer>
      )}

      {selected && <Inspect product={selected} onClose={closeInspect} onAsk={askAbout} />}

      <Clerk
        open={clerkOpen}
        onClose={() => setClerkOpen(false)}
        question={question}
        onBusyChange={setTalking}
        anchor={anchor}
      />
    </div>
  );
}

interface InspectProps {
  product: Product;
  onClose: () => void;
  onAsk: (p: Product) => void;
}

function Inspect({ product, onClose, onAsk }: InspectProps) {
  const reduced = usePrefersReducedMotion();
  const rotation = useRef({ x: -12, y: -30 });
  const stageRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLElement | null>(null);
  const drag = useRef<{ x: number; y: number; rx: number; ry: number } | null>(null);
  const touched = useRef(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const host = hostOf(product.url);

  const turnBox = (x: number, y: number) => {
    rotation.current = { x, y };
    boxRef.current ??= stageRef.current?.querySelector<HTMLElement>(".box--big") ?? null;
    if (boxRef.current) boxRef.current.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`;
  };

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  // Turn slowly until the visitor grabs it.
  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(t - last, 50);
      last = t;
      if (!drag.current && !touched.current) turnBox(rotation.current.x, rotation.current.y + dt * 0.02);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    touched.current = true;
    drag.current = { x: e.clientX, y: e.clientY, rx: rotation.current.x, ry: rotation.current.y };
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    turnBox(Math.max(-70, Math.min(70, d.rx - (e.clientY - d.y) * 0.4)), d.ry + (e.clientX - d.x) * 0.5);
  };
  const onUp = () => {
    drag.current = null;
  };
  const onKeyRotate = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = 15;
    const map: Record<string, [number, number]> = {
      ArrowLeft: [0, -step],
      ArrowRight: [0, step],
      ArrowUp: [step, 0],
      ArrowDown: [-step, 0],
    };
    const delta = map[e.key];
    if (!delta) return;
    e.preventDefault();
    touched.current = true;
    turnBox(Math.max(-70, Math.min(70, rotation.current.x + delta[0])), rotation.current.y + delta[1]);
  };

  return (
    <div className="inspect" role="dialog" aria-modal="true" aria-labelledby="inspect-title">
      <div className="inspect-backdrop" onClick={onClose} />
      <div className="inspect-body">
        <div
          ref={stageRef}
          className="inspect-stage"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onKeyDown={onKeyRotate}
          tabIndex={0}
          role="img"
          aria-label={`${product.name} box. Drag or use the arrow keys to turn it around.`}
        >
          <span className="box-pop">
            <Box pack={product.pack} stack={product.stack} url={product.url} rx={-12} ry={-30} className="box--big" />
          </span>
          <span className="inspect-hint">Drag to turn it around · the back has the ingredients</span>
        </div>

        <article className="card">
          <button ref={closeRef} type="button" className="card-close" onClick={onClose} aria-label="Put it back on the shelf">
            ×
          </button>
          <span className="card-kind">{product.pack.kind}</span>
          {product.pack.maker && <span className="card-maker">{product.pack.maker}</span>}
          <h2 id="inspect-title" className="card-title">
            {product.name}
          </h2>
          {product.pack.media?.type === "image" && (
            <Image
              src={product.pack.media.src}
              alt={product.pack.media.alt}
              className="card-media"
              sizes="(max-width: 900px) 90vw, 360px"
            />
          )}
          {product.pack.media?.type === "video" && (
            <video
              className="card-media"
              src={product.pack.media.src}
              title={product.pack.media.title}
              muted
              loop
              playsInline
              autoPlay={!reduced}
              controls
              preload="metadata"
            />
          )}
          <p className="card-desc">{product.description}</p>
          <div className="card-stack" aria-label="Built with">
            {product.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <div className="card-actions">
            {product.url && (
              <a className="btn btn--primary" href={product.url} target="_blank" rel="noreferrer">
                {host === "play.google.com" ? "Open on Google Play" : `Open ${host ?? "the site"}`} ↗
              </a>
            )}
            <button type="button" className="btn" onClick={() => onAsk(product)}>
              Ask Bip about it
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
