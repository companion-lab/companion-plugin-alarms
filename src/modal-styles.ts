// Styles for the alarm editor sheet, inlined: plugin bundles cannot rely on
// the host loading a separate stylesheet. They read the settings window's
// design tokens so the dialog matches the rest of the app.

let injected = false;

export function injectModalStyles(): void {
  if (injected || typeof document === "undefined") return;
  injected = true;
  const style = document.createElement("style");
  style.id = "alarms-modal-styles";
  style.textContent = ALARMS_MODAL_CSS;
  document.head.appendChild(style);
}

const ALARMS_MODAL_CSS = `
/* ── Alarm editor sheet ──────────────────────────────────────────────────
   The overlay and its pop animation are the host's; the sheet inside is
   ours: a titled header, a scrolling body and a pinned action bar. */
.modal-card.alarms-sheet {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 480px;
  max-height: min(88vh, 760px);
  max-height: min(88dvh, 760px);
  padding: 0;
  overflow: hidden;
  background:
    radial-gradient(120% 90% at 100% 0%, rgba(168, 85, 247, 0.14), transparent 55%),
    linear-gradient(145deg, rgba(255, 255, 255, 0.05), transparent 40%),
    #0d0821;
  border-color: rgba(168, 85, 247, 0.22);
  box-shadow:
    0 30px 80px rgba(0, 0, 0, 0.6),
    0 0 60px rgba(168, 85, 247, 0.12);
}
.alarms-sheet-head {
  flex: none;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px 14px 14px 18px;
  border-bottom: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.015);
}
.alarms-sheet-heading {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 11px;
}
.alarms-sheet-icon {
  flex: none;
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(168, 85, 247, 0.28);
  border-radius: 10px;
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.22), rgba(59, 130, 246, 0.12));
  color: var(--accent-soft);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
.alarms-sheet-titles {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.alarms-sheet-title {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.15px;
  color: var(--text-primary);
}
.alarms-sheet-sub {
  margin: 0;
  font-size: 11.5px;
  line-height: 1.3;
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.alarms-sheet-head .modal-x { margin-top: -3px; }
.alarms-sheet-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 16px 18px 4px;
  scrollbar-gutter: stable;
}
.alarms-sheet-foot {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 18px;
  border-top: 1px solid var(--border-subtle);
  background: rgba(255, 255, 255, 0.02);
}

/* ── Fields ─────────────────────────────────────────────────────────────── */
.alarms-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
}
.alarms-field:last-child { margin-bottom: 8px; }
.alarms-label {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-secondary);
}
.alarms-labelrow {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
.alarms-summary {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  color: var(--accent-soft);
}
.alarms-hint {
  font-size: 11.5px;
  line-height: 1.4;
  color: var(--text-muted);
}
/* Host inputs, softened to match the sheet (the clock popover keeps its
   borderless boxes). */
.alarms-sheet input:not([type="checkbox"]):not([type="radio"]):not(.alarms-clock-box) {
  border-radius: 9px !important;
  border-color: rgba(255, 255, 255, 0.1) !important;
  background: rgba(8, 4, 22, 0.55) !important;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.alarms-sheet input:not([type="checkbox"]):not([type="radio"]):not(.alarms-clock-box):focus {
  outline: none;
  border-color: rgba(168, 85, 247, 0.55) !important;
  box-shadow: 0 0 0 3px rgba(168, 85, 247, 0.12);
}

/* ── Weekday pills ─────────────────────────────────────────────────────── */
.alarms-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 5px;
}
.alarms-day {
  padding: 7px 0;
  border: 1px solid var(--border-subtle);
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.03);
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}
.alarms-day:hover { background: rgba(255, 255, 255, 0.06); color: var(--text-primary); }
.alarms-day[aria-pressed="true"] {
  background: var(--accent-subtle);
  border-color: rgba(168, 85, 247, 0.45);
  color: var(--accent-soft);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
.alarms-day:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: 1px;
}

/* ── Sound choice cards ────────────────────────────────────────────────── */
.alarms-sounds {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}
.alarms-sound {
  display: flex;
  flex-direction: column;
  gap: 1px;
  align-items: flex-start;
  padding: 8px 10px;
  border: 1px solid var(--border-subtle);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.03);
  color: var(--text-secondary);
  text-align: left;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease;
}
.alarms-sound:hover { background: rgba(255, 255, 255, 0.06); }
.alarms-sound strong { font-size: 12px; font-weight: 600; color: var(--text-primary); }
.alarms-sound span { font-size: 10.5px; color: var(--text-muted); }
.alarms-sound[aria-pressed="true"] {
  background: var(--accent-subtle);
  border-color: rgba(168, 85, 247, 0.45);
}
.alarms-sound[aria-pressed="true"] strong { color: var(--accent-soft); }
.alarms-sound:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: 1px;
}

@media (max-width: 480px) {
  .alarms-sheet-head { padding: 14px 12px 12px 14px; }
  .alarms-sheet-body { padding: 14px 14px 4px; }
  .alarms-sheet-foot { padding: 10px 14px; }
}
`;
