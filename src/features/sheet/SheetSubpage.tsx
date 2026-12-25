import { type ReactNode, useEffect, useRef } from "react";

interface SheetSubpageProps {
  open: boolean;
  headingId: string;
  heading: string;
  closeLabel: string;
  onClose: () => void;
  children: ReactNode;
}

export function SheetSubpage({ open, headingId, heading, closeLabel, onClose, children }: SheetSubpageProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    rootRef.current?.querySelector<HTMLElement>("input, select, textarea")?.focus();
    return () => {
      if (opener?.isConnected) opener.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="sheet-subpage"
      ref={rootRef}
      role="group"
      aria-labelledby={headingId}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        e.stopPropagation();
        onClose();
      }}
    >
      <img className="sheet-top-ink" src="/assets/ui/top_frame.webp" width={960} height={160} alt="" aria-hidden="true" />
      <div className="sheet-bar">
        <div className="sheet-title-ornate">
          <h3 className="sheet-title" id={headingId}>{heading}</h3>
        </div>
        <button type="button" className="sheet-close-sprite" aria-label={closeLabel} onClick={onClose} />
      </div>
      <div className="sheet-body">{children}</div>
    </div>
  );
}
