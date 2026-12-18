"use client";

import { useEffect, useRef, useState } from "react";
import Shop, { type ShopProject } from "./loja/Shop";

interface Props {
  projects: ShopProject[];
  openToWork: boolean;
}

export default function ShopSection({ projects, openToWork }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const [nearby, setNearby] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const update = () => {
      const bounds = element.getBoundingClientRect();
      const isNearby = bounds.top < window.innerHeight + 500 && bounds.bottom > -500;
      setNearby(isNearby);
      if (isNearby) setMounted(true);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={container} className={`shop-embed ${nearby ? "shop-embed--active" : ""}`}>
      {mounted ? (
        <Shop projects={projects} openToWork={openToWork} embedded active={nearby} />
      ) : (
        <div className="shop-embed-loading" aria-hidden="true">Opening the shop…</div>
      )}
    </div>
  );
}
