import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export default function OrbitalScene() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas.getContext("2d");
    if (!context) return;
    let frame,
      visible = true,
      w = 0,
      h = 0,
      pixelRatio = 1,
      start = 0,
      last = 0;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const count = coarse ? 54 : 96;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const points = Array.from({ length: count }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / count;
      const a = i * Math.PI * (3 - Math.sqrt(5));
      const radius = Math.sqrt(1 - y * y);
      return [Math.cos(a) * radius, y, Math.sin(a) * radius];
    });
    const edges = points.flatMap((a, i) =>
      points
        .slice(i + 1)
        .flatMap((b, j) =>
          (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2 <=
          (coarse ? 0.25 : 0.18)
            ? [[i, i + 1 + j]]
            : [],
        ),
    );
    function size() {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, coarse ? 1 : 1.35);
      canvas.width = Math.round(w * pixelRatio);
      canvas.height = Math.round(h * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      draw(performance.now());
    }
    function draw(time) {
      if (!w || !h) return;
      const t = reduced || coarse ? 0.6 : (time - start) * 0.00022;
      pointer.x += (pointer.tx - pointer.x) * 0.055;
      pointer.y += (pointer.ty - pointer.y) * 0.055;
      const radius = Math.min(w, h) * 0.33;
      const cx = w / 2,
        cy = h / 2;
      context.clearRect(0, 0, w, h);
      const ry = t + pointer.x * 0.36,
        rx = pointer.y * 0.24 - 0.17;
      const projected = points.map(([x, y, z]) => {
        const xx = x * Math.cos(ry) + z * Math.sin(ry);
        const zz = -x * Math.sin(ry) + z * Math.cos(ry);
        const yy = y * Math.cos(rx) - zz * Math.sin(rx);
        const depth = y * Math.sin(rx) + zz * Math.cos(rx);
        const scale = 1.8 / (2.8 - depth);
        return {
          x: cx + xx * radius * scale * 1.48,
          y: cy + yy * radius * scale * 1.48,
          z: depth,
        };
      });
      context.lineWidth = 0.7;
      for (const [i, j] of edges) {
        const p = projected[i],
          q = projected[j];
        context.strokeStyle =
          "rgba(110,222,210," + (0.1 + (p.z + q.z + 2) * 0.1) + ")";
        context.beginPath();
        context.moveTo(p.x, p.y);
        context.lineTo(q.x, q.y);
        context.stroke();
      }
      projected
        .sort((a, b) => a.z - b.z)
        .forEach((p, i) => {
          context.fillStyle =
            i % 12 === 0
              ? "#f8d6a6"
              : "rgba(142,238,225," + (0.38 + (p.z + 1) * 0.29) + ")";
          context.beginPath();
          context.arc(p.x, p.y, 1.1 + (p.z + 1) * 0.95, 0, Math.PI * 2);
          context.fill();
        });
      for (let i = 0; i < 3; i++) {
        context.strokeStyle = ["#9be4d94b", "#e0b77a34", "#426b8f62"][i];
        context.beginPath();
        context.ellipse(
          cx,
          cy,
          radius * (1.24 + i * 0.1),
          radius * (0.38 + i * 0.1),
          t * 0.13 + i * 1.05,
          0,
          Math.PI * 2,
        );
        context.stroke();
      }
    }
    function tick(time) {
      frame = undefined;
      if (!visible || document.hidden || reduced || coarse) return;
      if (time - last >= (coarse ? 48 : 25)) {
        draw(time);
        last = time;
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      if (visible && !document.hidden && !reduced && !coarse) {
        if (frame === undefined) frame = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(frame);
        frame = undefined;
      }
    }
    start = performance.now();
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    function onPointer(event) {
      const box = canvas.getBoundingClientRect();
      pointer.tx = ((event.clientX - box.left) / box.width) * 2 - 1;
      pointer.ty = ((event.clientY - box.top) / box.height) * 2 - 1;
    }
    canvas.addEventListener("pointermove", onPointer, { passive: true });
    size();
    sync();
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("pointermove", onPointer);
    };
  }, [reduced]);
  return <canvas ref={ref} className="orb-canvas" aria-hidden="true" />;
}
