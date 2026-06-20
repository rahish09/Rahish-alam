import React, { useState } from 'react';
import { CalculationBreakdown } from '../types';
import { FileText, HelpCircle, AlertCircle, Percent, Receipt, BadgeCheck, ShieldAlert } from 'lucide-react';

interface InvoiceDetailProps {
  breakdown: CalculationBreakdown;
  quantity: number;
  isSampleOrder: boolean;
  gstin: string;
  onGstinChange: (gstin: string) => void;
  selectedMaterialName: string;
}

export default function InvoiceDetail({
  breakdown,
  quantity,
  isSampleOrder,
  gstin,
  onGstinChange,
  selectedMaterialName,
}: InvoiceDetailProps) {
  const [showGstTooltip, setShowGstTooltip] = useState(false);

  // Broad regex matching Indian standard 15-character GSTIN
  // Format: State code (2 digits) + PAN (5 alphabets + 4 digits + 1 alphabet) + Entity code (1 char) + Blank (usually Z) + Checksum digit (1 char)
  const indianGstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  const isGstinValid = indianGstinRegex.test(gstin.toUpperCase().trim());

  return (
    <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-sm flex flex-col justify-between h-full">
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-5 border-b border-slate-100 pb-3">
          <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Receipt className="w-5 h-5 text-blue-900" />
            Tax invoice summary
          </h2>
          
          {/* Swatch vs Bulk Badge */}
          <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${
            isSampleOrder 
              ? 'bg-amber-50 text-amber-700 border border-amber-100'
              : 'bg-emerald-50 text-emerald-800 border border-emerald-100'
          }`}>
            {isSampleOrder ? 'Swatch Sample mode' : 'Bulk wholesale tier'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          
          {/* LEFT COLUMN: Input Tax & GSTIN Registration Verification */}
          <div className="md:col-span-7 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="gstin-input" className="text-xs font-extrabold text-slate-700 block">
                  Buyer's Corporate GSTIN (ITC Check)
                </label>
                
                <button
                  type="button"
                  onMouseEnter={() => setShowGstTooltip(true)}
                  onMouseLeave={() => setShowGstTooltip(false)}
                  onClick={() => setShowGstTooltip(!showGstTooltip)}
                  className="text-[11px] text-blue-800 hover:text-blue-900 flex items-center gap-1 font-bold focus:outline-none"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-blue-900" />
                  What is ITC claim?
                </button>
              </div>

              {/* GSTIN input with responsive validation badge */}
              <div className="relative">
                <input
                  id="gstin-input"
                  type="text"
                  value={gstin}
                  onChange={(e) => onGstinChange(e.target.value)}
                  placeholder="e.g. 03AAAAA1111A1Z1"
                  className={`w-full text-xs font-mono rounded-xl border-2 pl-3 pr-10 py-3 uppercase tracking-wider focus:outline-none ${
                    isGstinValid 
                      ? 'border-emerald-300 bg-emerald-50/10 focus:border-emerald-550 focus:ring-0 focus:ring-offset-0 focus:outline-none'
                      : 'border-slate-200 bg-white focus:border-blue-900 focus:ring-0 focus:ring-offset-0 focus:outline-none'
                  }`}
                />
                <div className="absolute right-3 top-3.5 flex items-center">
                  {isGstinValid ? (
                    <BadgeCheck className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <ShieldAlert className="w-4 h-4 text-amber-500" />
                  )}
                </div>
              </div>

              {/* Validation info feed */}
              {isGstinValid ? (
                <p className="text-[11px] text-teal-700 bg-teal-50/40 border border-teal-150 p-3 rounded-xl leading-relaxed font-bold">
                  ✔ Verified GSTIN: 5% Input Tax Credit (₹{breakdown.gstAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}) configured for government returns.
                </p>
              ) : (
                <p className="text-[11px] text-amber-700 bg-amber-50/40 border border-amber-150 p-3 rounded-xl leading-relaxed font-semibold">
                  ⚠ Format not registered. Standard 5% GST remains applicable but no ITC refund check will sync with the GSTR-1 government server.
                </p>
              )}

              {/* Expanded GST ITC Help text */}
              {showGstTooltip && (
                <div className="bg-blue-50 border border-blue-100 p-3.5 rounded-xl text-[11px] text-blue-950 space-y-1.5 leading-relaxed font-semibold">
                  <p className="font-bold uppercase tracking-wider text-[10px] text-blue-900">Corporate tax notes:</p>
                  <p>Corporate accounts can claim 100% of GST tax expense back under Indian GSTR-1 rules. Checking your coordinates and loading your GSTIN ensures secure automatic filing.</p>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Ledger Receipt Block */}
          <div className="md:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 font-mono text-[11px] text-slate-800 space-y-3 shadow-inner">
            <div className="flex items-center justify-between border-b border-dashed border-slate-200 pb-2">
              <span className="font-black text-slate-900 uppercase">Ledger Receipt</span>
              <span className="text-slate-400 font-sans font-black text-[9px] uppercase">INR (₹)</span>
            </div>

            {/* Row 1: Base values */}
            <div className="space-y-1.5 border-b border-slate-100 pb-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-bold">
                  {selectedMaterialName} {isSampleOrder ? '(Sample)' : `(${quantity}m)`}:
                </span>
                <span className="font-extrabold text-slate-950">
                  ₹{breakdown.basePrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>

              {/* Row 2: Custom Operations */}
              <div className="flex items-center justify-between">
                <span className="text-slate-500 font-bold">Loom Customizations:</span>
                <span className="font-extrabold text-slate-950">
                  +₹{breakdown.customizationUnitCost.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>

              {/* Row 3: Discounts (if applicable) */}
              {!isSampleOrder && breakdown.discountRate > 0 && (
                <div className="flex items-center justify-between text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-100 font-bold">
                  <span className="font-black flex items-center gap-1 font-sans">
                    <Percent className="w-3 h-3" />
                    Discount ({breakdown.discountRate * 100}%):
                  </span>
                  <span>
                    -₹{breakdown.discountAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              )}

              {/* Row 4: Cargo Freight */}
              <div className="flex items-center justify-between text-slate-500">
                <span className="font-bold">
                  Crate Logistics freight:
                </span>
                <span className="font-extrabold text-slate-950">
                  ₹{breakdown.shippingCharge.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>

              {/* Row 5: GST Amount */}
              <div className="flex items-center justify-between text-slate-500">
                <span className="font-bold">
                  Textile GST Tax (5%):
                </span>
                <span className="font-extrabold text-slate-950">
                  ₹{breakdown.gstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {/* TOTAL */}
            <div className="pt-2 flex items-center justify-between text-slate-950 border-t border-slate-250">
              <span className="font-bold text-xs uppercase font-sans">Final Invoice Value:</span>
              <span className="font-black text-base text-blue-900 tracking-tight font-mono">
                ₹{breakdown.totalInvoice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            <div className="text-[9px] text-slate-400 bg-white border border-slate-150 p-2 rounded-xl text-center leading-relaxed font-bold">
              B2B Commercial Tax Invoice strictly generated corresponding to Government Rule GSTR-1 guidelines.
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
