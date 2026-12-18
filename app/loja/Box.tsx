import type { CSSProperties } from "react";
import { hostOf, type Packaging } from "./packaging";

interface Props {
  pack: Packaging;
  stack: string[];
  url: string | null;
  /** Rotation in degrees. Omit to let CSS place the box. */
  rx?: number;
  ry?: number;
  className?: string;
}

/** A CSS 3D cuboid dressed in the product's packaging. */
export default function Box({ pack, stack, url, rx, ry, className }: Props) {
  const style = {
    ...pack.vars,
    "--w": `${pack.w}px`,
    "--h": `${pack.h}px`,
    "--d": `${pack.d}px`,
    ...(rx !== undefined && ry !== undefined ? { transform: `rotateX(${rx}deg) rotateY(${ry}deg)` } : {}),
  } as CSSProperties;

  return (
    <div className={`box box--${pack.slug} ${className ?? ""}`} style={style} aria-hidden="true">
      <div className="face face--front">{pack.front}</div>
      <div className="face face--back">
        <div className="label">
          <strong className="label-title">Ingredients</strong>
          <span className="label-rule" />
          <ul>
            {stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <span className="label-rule" />
          <span className="label-small">Made by hand by Giovanni Sandrini</span>
          {hostOf(url) && <span className="label-small">{hostOf(url)}</span>}
          <span className="label-barcode" />
        </div>
      </div>
      <div className="face face--right">{pack.side}</div>
      <div className="face face--left">{pack.side}</div>
      <div className="face face--top">{pack.top}</div>
      <div className="face face--bottom" />
    </div>
  );
}
