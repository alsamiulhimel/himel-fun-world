"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { PosterDesign, PosterElement } from "@/lib/design";

type PosterProps = {
  design: PosterDesign;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  onMove?: (id: string, x: number, y: number) => void;
  className?: string;
};

export function Poster({ design, selectedId, onSelect, onMove, className = "" }: PosterProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ id: string; startX: number; startY: number; x: number; y: number } | null>(null);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / design.width));
    observer.observe(outer);
    return () => observer.disconnect();
  }, [design.width]);

  function pointerDown(event: PointerEvent<HTMLDivElement>, element: PosterElement) {
    if (!onSelect && !onMove) return;
    event.stopPropagation();
    onSelect?.(element.id);
    if (!onMove) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { id: element.id, startX: event.clientX, startY: event.clientY, x: element.x, y: element.y };
  }

  function pointerMove(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || !onMove) return;
    onMove(drag.id, drag.x + (event.clientX - drag.startX) / scale, drag.y + (event.clientY - drag.startY) / scale);
  }

  function pointerUp() {
    dragRef.current = null;
  }

  return (
    <div ref={outerRef} className={`poster-outer ${design.background.transparent ? "poster-transparent" : ""} ${className}`} style={{ aspectRatio: `${design.width} / ${design.height}` }} onClick={() => onSelect?.("")}>
      <div
        className="poster-canvas"
        style={{
          width: design.width,
          height: design.height,
          transform: `scale(${scale})`,
          background: design.background.transparent ? "transparent" : `linear-gradient(${design.background.angle}deg, ${design.background.from}, ${design.background.to})`,
        }}
      >
        {design.elements.map((element) => {
          const style: CSSProperties = {
            left: element.x,
            top: element.y,
            width: element.width,
            height: element.height,
            transform: `translate(-50%, -50%) rotate(${element.rotation}deg)`,
            opacity: element.opacity ?? 1,
            color: element.color,
            backgroundColor: element.type === "shape" ? element.backgroundColor : undefined,
            borderRadius: element.borderRadius,
            fontSize: element.fontSize,
            fontFamily: element.fontFamily,
            fontWeight: element.fontWeight,
            textAlign: element.align,
            justifyContent: element.align === "left" ? "flex-start" : element.align === "right" ? "flex-end" : "center",
          };
          return (
            <div
              key={element.id}
              className={`poster-element poster-${element.type} ${selectedId === element.id ? "selected" : ""} ${onMove ? "draggable" : ""}`}
              style={style}
              onPointerDown={(event) => pointerDown(event, element)}
              onClick={(event) => event.stopPropagation()}
              onPointerMove={pointerMove}
              onPointerUp={pointerUp}
              onPointerCancel={pointerUp}
              data-element-id={element.id}
            >
              {element.type === "image" && element.src ? <img src={element.src} alt="" draggable={false} /> : element.text}
            </div>
          );
        })}
      </div>
    </div>
  );
}
