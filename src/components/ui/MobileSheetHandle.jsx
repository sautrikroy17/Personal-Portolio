import { useRef } from "react";

export default function MobileSheetHandle({ label }) {
  const start = useRef(null);
  const dragged = useRef(false);

  function reset(event) {
    start.current = null;
    const dialog = event.currentTarget.closest("dialog");
    delete dialog.dataset.sheetDragging;
    dialog.style.removeProperty("--sheet-drag");
  }

  return (
    <button
      type="button"
      className="mobile-sheet-handle"
      aria-label={label}
      onPointerDown={event => {
        if (event.button !== 0 || !event.isPrimary) return;
        start.current = event.clientY;
        dragged.current = false;
        event.currentTarget.closest("dialog").dataset.sheetDragging = "true";
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={event => {
        if (start.current === null) return;
        const distance = Math.max(0, event.clientY - start.current);
        if (Math.abs(event.clientY - start.current) > 8) dragged.current = true;
        event.currentTarget.closest("dialog").style.setProperty("--sheet-drag", distance + "px");
      }}
      onPointerUp={event => {
        if (start.current === null) return;
        const dismiss = event.clientY - start.current >= 64;
        reset(event);
        if (dismiss) event.currentTarget.closest("dialog").close();
      }}
      onPointerCancel={reset}
      onLostPointerCapture={reset}
      onClick={event => {
        if (!dragged.current || event.detail === 0) event.currentTarget.closest("dialog").close();
        dragged.current = false;
      }}
    >
      <span aria-hidden="true" />
    </button>
  );
}
