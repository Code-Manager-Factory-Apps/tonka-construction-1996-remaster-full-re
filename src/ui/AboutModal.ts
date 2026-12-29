/**
 * About & Credits modal with portable save export/import.
 * Built exclusively with safe DOM APIs (zero innerHTML, zero external requests).
 */

import { gameStore } from '../state/gameStore';

export class AboutModal {
  public readonly element: HTMLElement;

  private readonly statusText: HTMLParagraphElement;
  private readonly fileInput: HTMLInputElement;
  private readonly closeBtn: HTMLButtonElement;
  private openState = false;

  private readonly handleKeyDown = (event: KeyboardEvent): void => {
    if (this.openState && event.key === 'Escape') {
      event.preventDefault();
      this.close();
    }
  };

  constructor() {
    const backdrop = document.createElement('div');
    backdrop.className = 'tonka-modal-backdrop';
    backdrop.hidden = true;
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'tonka-about-title');

    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) {
        this.close();
      }
    });

    const dialog = document.createElement('div');
    dialog.className = 'tonka-modal-dialog';

    // Title bar
    const titleBar = document.createElement('div');
    titleBar.className = 'tonka-modal-titlebar';

    const titleSpan = document.createElement('span');
    titleSpan.textContent = 'About & Credits';

    const xBtn = document.createElement('button');
    xBtn.type = 'button';
    xBtn.className = 'tonka-btn';
    xBtn.textContent = 'X';
    xBtn.setAttribute('aria-label', 'Close About dialog');
    xBtn.addEventListener('click', () => this.close());

    titleBar.append(titleSpan, xBtn);

    // Body
    const body = document.createElement('div');
    body.className = 'tonka-modal-body';

    const heading = document.createElement('h2');
    heading.id = 'tonka-about-title';
    heading.className = 'tonka-modal-heading';
    heading.textContent = 'Tonka Construction (1996) — Fan Preservation Remaster';

    const intro = document.createElement('p');
    intro.className = 'tonka-modal-copy';
    intro.textContent =
      'This is an unofficial fan preservation build recreating the 1996 Tonka Construction CD-ROM experience offline in Tauri v2 and modern browsers. It is not affiliated with, endorsed by, or an official product of Hasbro or Tonka.';

    const creditsBox = document.createElement('div');
    creditsBox.className = 'tonka-modal-credits';

    const c1 = document.createElement('p');
    c1.textContent =
      'Original Game Art, Sprites & Audio: © 1996 Hasbro, Inc. / Media Station, Inc. All extracted visual and WAV assets originate from the 1996 Tonka Construction CD-ROM.';

    const c2 = document.createElement('p');
    c2.textContent =
      'Asset Extraction & Reverse-Engineering Tools: Quackster / TonkaReconstruction (dat_extractor.py, export_module_data.py, bin_parser.py).';

    const c3 = document.createElement('p');
    c3.textContent =
      'Controls: Click or tap hotspots to build and repair. Use Left/Right arrows or A/D to drive wide sites. Press F11 to toggle fullscreen.';

    creditsBox.append(c1, c2, c3);

    // Portable Save Export / Import
    const saveSection = document.createElement('div');
    saveSection.className = 'tonka-save-section';

    const saveTitle = document.createElement('h3');
    saveTitle.className = 'tonka-save-title';
    saveTitle.textContent = 'Portable Time-Card Saves (4 Slots)';

    const saveActions = document.createElement('div');
    saveActions.className = 'tonka-save-actions';

    const exportBtn = document.createElement('button');
    exportBtn.type = 'button';
    exportBtn.className = 'tonka-btn';
    exportBtn.textContent = 'Export Save (.json)';
    exportBtn.setAttribute('data-testid', 'about-export-save');
    exportBtn.addEventListener('click', () => {
      void this.handleExport();
    });

    const importBtn = document.createElement('button');
    importBtn.type = 'button';
    importBtn.className = 'tonka-btn';
    importBtn.textContent = 'Import Save (.json)';
    importBtn.setAttribute('data-testid', 'about-import-save');
    importBtn.addEventListener('click', () => {
      this.fileInput.value = '';
      this.fileInput.click();
    });

    this.fileInput = document.createElement('input');
    this.fileInput.type = 'file';
    this.fileInput.accept = 'application/json,.json';
    this.fileInput.className = 'tonka-sr-only';
    this.fileInput.setAttribute('aria-label', 'Import Tonka save JSON file');
    this.fileInput.addEventListener('change', () => {
      void this.handleImport();
    });

    saveActions.append(exportBtn, importBtn, this.fileInput);

    this.statusText = document.createElement('p');
    this.statusText.className = 'tonka-save-status';
    this.statusText.setAttribute('role', 'status');
    this.statusText.textContent = '';

    saveSection.append(saveTitle, saveActions, this.statusText);

    body.append(heading, intro, creditsBox, saveSection);

    // Footer
    const footer = document.createElement('div');
    footer.className = 'tonka-modal-footer';

    this.closeBtn = document.createElement('button');
    this.closeBtn.type = 'button';
    this.closeBtn.className = 'tonka-btn';
    this.closeBtn.textContent = 'Close';
    this.closeBtn.addEventListener('click', () => this.close());
    footer.append(this.closeBtn);

    dialog.append(titleBar, body, footer);
    backdrop.append(dialog);

    this.element = backdrop;
  }

  public isOpen(): boolean {
    return this.openState;
  }

  public open(): void {
    if (this.openState) return;
    this.openState = true;
    this.statusText.textContent = '';
    this.element.hidden = false;
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', this.handleKeyDown);
    }
    this.closeBtn.focus();
  }

  public close(): void {
    if (!this.openState) return;
    this.openState = false;
    this.element.hidden = true;
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', this.handleKeyDown);
    }
  }

  private async handleExport(): Promise<void> {
    try {
      const json = await gameStore.exportSaveJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'tonka96-timecards.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      this.statusText.textContent = 'Exported all 4 Time Cards to tonka96-timecards.json.';
    } catch {
      this.statusText.textContent = 'Unable to export save file.';
    }
  }

  private async handleImport(): Promise<void> {
    const file = this.fileInput.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await gameStore.importSaveJson(text, 'replace');
      this.statusText.textContent = `Imported Time Cards from ${file.name}.`;
    } catch {
      this.statusText.textContent = 'Invalid save file. Please select a valid Tonka 96 JSON bundle.';
    }
  }

  public destroy(): void {
    this.close();
  }
}
