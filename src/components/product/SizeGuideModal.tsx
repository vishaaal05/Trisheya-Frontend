import { useState } from 'react';
import { Ruler, X } from 'lucide-react';

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
  fit: string;
}

const SIZE_ROWS_INCHES = [
  { size: 'XS', chest: '40.0', shoulder: '19.5', length: '27.0' },
  { size: 'S', chest: '42.0', shoulder: '20.5', length: '28.0' },
  { size: 'M', chest: '44.0', shoulder: '21.5', length: '29.0' },
  { size: 'L', chest: '46.0', shoulder: '22.5', length: '30.0' },
  { size: 'XL', chest: '48.0', shoulder: '23.5', length: '31.0' },
  { size: 'XXL', chest: '50.5', shoulder: '24.5', length: '32.0' },
];

export function SizeGuideModal({ open, onClose, fit }: SizeGuideModalProps) {
  const [unit, setUnit] = useState<'in' | 'cm'>('in');

  if (!open) return null;

  const formatVal = (inchesStr: string) => {
    const val = Number(inchesStr);
    return unit === 'in' ? `${val.toFixed(1)}"` : `${Math.round(val * 2.54)} cm`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg border border-[#B39458]/50 bg-[#F7F3EA] p-6 text-[#17452F] shadow-2xl sm:p-8">
        <div className="flex items-start justify-between border-b border-[#17452F]/15 pb-4">
          <div className="flex items-center gap-2.5">
            <Ruler className="h-5 w-5 text-[#B39458]" />
            <div>
              <h3 className="font-editorial text-2xl font-medium">Atelier Size Guide</h3>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#17452F]/65">
                {fit} Silhouette Measurements
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="p-1 text-[#17452F]/60 hover:text-[#17452F]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <p className="text-xs text-[#17452F]/75">
            Garment measurements taken flat. For a relaxed drop-shoulder drape, stay true to size.
          </p>
          <div className="ml-3 flex shrink-0 border border-[#17452F]/30">
            <button
              type="button"
              onClick={() => setUnit('in')}
              className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                unit === 'in' ? 'bg-[#17452F] text-[#F7F3EA]' : 'text-[#17452F]'
              }`}
            >
              IN
            </button>
            <button
              type="button"
              onClick={() => setUnit('cm')}
              className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                unit === 'cm' ? 'bg-[#17452F] text-[#F7F3EA]' : 'text-[#17452F]'
              }`}
            >
              CM
            </button>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto border border-[#17452F]/15">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#17452F] text-[10px] uppercase tracking-[0.2em] text-[#F7F3EA]">
              <tr>
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3">Chest</th>
                <th className="px-4 py-3">Shoulder</th>
                <th className="px-4 py-3">Length</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#17452F]/10 bg-[#F2ECE0]">
              {SIZE_ROWS_INCHES.map((row) => (
                <tr key={row.size} className="hover:bg-[#EDE6D6]">
                  <td className="px-4 py-2.5 font-semibold text-[#17452F]">{row.size}</td>
                  <td className="px-4 py-2.5">{formatVal(row.chest)}</td>
                  <td className="px-4 py-2.5">{formatVal(row.shoulder)}</td>
                  <td className="px-4 py-2.5">{formatVal(row.length)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-[11px] text-[#17452F]/65">
          Need personalised fit assistance? Exchange any unworn piece within 14 days at zero cost.
        </p>
      </div>
    </div>
  );
}
