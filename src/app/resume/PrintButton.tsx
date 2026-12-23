'use client';

import { Download } from 'lucide-react';

export function PrintButton() {
  return (
    <div className="no-print flex flex-wrap items-center gap-x-5 gap-y-3">
      <button type="button" onClick={() => window.print()} className="button button-solid">
        <Download size={18} aria-hidden="true" />
        Save as PDF
      </button>
      <p className="text-soft">Opens the print window. Choose “Save as PDF” as the printer.</p>
    </div>
  );
}
