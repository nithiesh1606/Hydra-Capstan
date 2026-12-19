/**
 * UI module — manages HUD updates and overlays.
 */
export class UI {
  constructor() {
    this.statusEl = document.getElementById('hud-status');
  }

  setStatus(text) {
    if (this.statusEl) {
      this.statusEl.textContent = text;
    }
  }
}
