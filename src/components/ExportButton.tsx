import React, { useState } from 'react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { Download, FileText, Image as ImageIcon, Printer, Loader2, CheckCircle2 } from 'lucide-react';

interface ExportButtonProps {
  targetId: string;
  fileNamePrefix?: string;
}

export const ExportButton: React.FC<ExportButtonProps> = ({
  targetId = 'routine-export-card',
  fileNamePrefix = 'BGCTUB_Class_Routine',
}) => {
  const [isExporting, setIsExporting] = useState<'png' | 'pdf' | null>(null);
  const [exportSuccess, setExportSuccess] = useState<string | null>(null);
  const [scale, setScale] = useState<number>(2); // Default 2x high resolution

  const getTargetElement = (): HTMLElement | null => {
    const el = document.getElementById(targetId);
    if (!el) {
      alert(`Error: Could not find routine card element (#${targetId}) to export.`);
      return null;
    }
    return el;
  };

  const handleExportPng = async () => {
    const el = getTargetElement();
    if (!el) return;

    setIsExporting('png');
    setExportSuccess(null);

    try {
      // Small delay to ensure any CSS transitions or fonts are ready
      await new Promise((r) => setTimeout(r, 100));

      const dataUrl = await toPng(el, {
        cacheBust: true,
        pixelRatio: scale,
        backgroundColor: '#ffffff',
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left',
          width: el.scrollWidth + 'px',
          height: el.scrollHeight + 'px',
        },
      });

      const link = document.createElement('a');
      link.download = `${fileNamePrefix}_${new Date().toISOString().slice(0, 10)}.png`;
      link.href = dataUrl;
      link.click();

      setExportSuccess('PNG Image downloaded successfully!');
      setTimeout(() => setExportSuccess(null), 4000);
    } catch (err) {
      console.error('Failed to export PNG:', err);
      alert('Failed to generate PNG image. Please try again or use standard scale.');
    } finally {
      setIsExporting(null);
    }
  };

  const handleExportPdf = async () => {
    const el = getTargetElement();
    if (!el) return;

    setIsExporting('pdf');
    setExportSuccess(null);

    try {
      await new Promise((r) => setTimeout(r, 100));

      // Generate high-res PNG first for crisp printing in PDF
      const dataUrl = await toPng(el, {
        cacheBust: true,
        pixelRatio: Math.max(2, scale), // At least 2x for PDF print quality
        backgroundColor: '#ffffff',
      });

      // Create landscape A4 PDF: 297mm x 210mm
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
      });

      const imgProps = pdf.getImageProperties(dataUrl);
      const pdfWidth = pdf.internal.pageSize.getWidth(); // 297 mm
      const pdfHeight = pdf.internal.pageSize.getHeight(); // 210 mm

      // Leave a 10mm margin on all sides: usable width = 277mm, usable height = 190mm
      const margin = 10;
      const usableWidth = pdfWidth - margin * 2;
      const usableHeight = pdfHeight - margin * 2;

      // Calculate proportional dimensions to fit inside landscape A4
      const imgRatio = imgProps.width / imgProps.height;
      const usableRatio = usableWidth / usableHeight;

      let finalWidth = usableWidth;
      let finalHeight = usableWidth / imgRatio;

      if (usableRatio > imgRatio) {
        // Image is taller relative to ratio, constrain by height
        finalHeight = usableHeight;
        finalWidth = usableHeight * imgRatio;
      }

      // Center the image on the page
      const x = (pdfWidth - finalWidth) / 2;
      const y = (pdfHeight - finalHeight) / 2;

      pdf.addImage(dataUrl, 'PNG', x, y, finalWidth, finalHeight);
      pdf.save(`${fileNamePrefix}_${new Date().toISOString().slice(0, 10)}.pdf`);

      setExportSuccess('Landscape A4 PDF downloaded successfully!');
      setTimeout(() => setExportSuccess(null), 4000);
    } catch (err) {
      console.error('Failed to export PDF:', err);
      alert('Failed to generate PDF document. Please check console or try again.');
    } finally {
      setIsExporting(null);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-slate-900 text-white rounded-sm shadow-xl p-5 border border-slate-800">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-black flex items-center gap-2 text-white uppercase tracking-tight">
            <Download className="w-5 h-5 text-blue-400" />
            Export & Download Routine Card
          </h3>
          <p className="text-xs font-medium text-slate-300 mt-0.5">
            Exports ONLY the routine card above (Header + Grid + Teacher Legend) without the editor controls.
          </p>
        </div>

        {/* Resolution Scale Option */}
        <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-sm border border-slate-700 text-xs">
          <span className="text-slate-400 font-bold uppercase tracking-wider text-[11px]">Quality:</span>
          <button
            type="button"
            onClick={() => setScale(1)}
            className={`px-2 py-1.5 rounded-2xs font-bold transition-colors cursor-pointer uppercase ${
              scale === 1 ? 'bg-blue-900 text-white border border-blue-700' : 'text-slate-400 hover:text-white'
            }`}
          >
            1x (Fast)
          </button>
          <button
            type="button"
            onClick={() => setScale(2)}
            className={`px-2 py-1.5 rounded-2xs font-bold transition-colors cursor-pointer uppercase ${
              scale === 2 ? 'bg-blue-900 text-white border border-blue-700' : 'text-slate-400 hover:text-white'
            }`}
            title="Recommended for crisp printing and Retina screens"
          >
            2x (High-Res)
          </button>
          <button
            type="button"
            onClick={() => setScale(3)}
            className={`px-2 py-1.5 rounded-2xs font-bold transition-colors cursor-pointer uppercase ${
              scale === 3 ? 'bg-blue-900 text-white border border-blue-700' : 'text-slate-400 hover:text-white'
            }`}
          >
            3x (Ultra)
          </button>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Download PNG Button */}
          <button
            type="button"
            onClick={handleExportPng}
            disabled={isExporting !== null}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-black text-white bg-blue-900 hover:bg-blue-950 rounded-sm shadow-md border border-blue-700 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wide"
          >
            {isExporting === 'png' ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <ImageIcon className="w-4 h-4 text-blue-300" />
            )}
            {isExporting === 'png' ? 'Generating PNG...' : 'Download as Image (PNG)'}
          </button>

          {/* Download PDF Button */}
          <button
            type="button"
            onClick={handleExportPdf}
            disabled={isExporting !== null}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-black text-white bg-emerald-800 hover:bg-emerald-900 rounded-sm shadow-md border border-emerald-600 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wide"
          >
            {isExporting === 'pdf' ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <FileText className="w-4 h-4 text-emerald-300" />
            )}
            {isExporting === 'pdf' ? 'Generating PDF...' : 'Download as Landscape PDF'}
          </button>

          {/* Direct Print Button */}
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-black text-slate-200 bg-slate-800 hover:bg-slate-700 hover:text-white rounded-sm border border-slate-700 transition-colors cursor-pointer uppercase tracking-wide"
            title="Direct browser print or save to PDF"
          >
            <Printer className="w-4 h-4" />
            Print Routine
          </button>
        </div>

        {/* Success message badge */}
        {exportSuccess && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-900 border border-emerald-500 text-emerald-300 rounded-sm text-xs font-bold animate-fade-in uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{exportSuccess}</span>
          </div>
        )}
      </div>
    </div>
  );
};
