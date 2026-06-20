import React, { useState } from 'react';
import { Material, CustomizationState, CalculationBreakdown } from '../types';
import { motion } from 'motion/react';
import { 
  CheckCircle2, Printer, Truck, Cpu, Clock, 
  MapPin, User, PhoneCall, ShieldCheck, Download, X 
} from 'lucide-react';

interface ProductionModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedMaterial: Material;
  customization: CustomizationState;
  breakdown: CalculationBreakdown;
  quantity: number;
  isSampleOrder: boolean;
  gstin: string;
  roadCondition: string;
  customCoordinates: string;
}

export default function ProductionModal({
  isOpen,
  onClose,
  selectedMaterial,
  customization,
  breakdown,
  quantity,
  isSampleOrder,
  gstin,
  roadCondition,
  customCoordinates,
}: ProductionModalProps) {
  const [activeTab, setActiveTab] = useState<'tracking' | 'truck' | 'invoice'>('tracking');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownload = () => {
    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
    }, 3000);
  };

  if (!isOpen) return null;

  // Stagger variants for smooth container load
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.2 } },
  };

  const modalVariants = {
    hidden: { scale: 0.95, y: 15, opacity: 0 },
    visible: { scale: 1, y: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 25 } },
  };

  // Generate mock serial info based on parameters
  const orderNumber = `TX-${Date.now().toString().slice(-6)}-${selectedMaterial.id.slice(0, 3).toUpperCase()}`;
  const driverName = "Sukhpreet Singh Bajwa";
  const driverLicense = "PB-10-DF-4920 (Container Heavy Category)";
  const driverContact = "+91 98725-XXXXX";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
      />

      {/* Modal Card */}
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        className="relative bg-white w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden border border-slate-150 flex flex-col max-h-[90vh]"
      >
        {/* Header decoration banner */}
        <div className="bg-blue-950 text-white p-6 flex items-start justify-between">
          <div className="space-y-1">
            <span className="text-[10px] bg-emerald-500 text-slate-950 px-2 py-0.5 rounded uppercase font-extrabold tracking-widest leading-none shrink-0">
              Order Locked!
            </span>
            <h2 className="text-lg font-extrabold tracking-tight flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              Loom Production & Load Dispatched!
            </h2>
            <p className="text-xs text-slate-300 font-mono">
              Commercial Booking Ref: #{orderNumber}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors focus:ring-2 focus:ring-white/10"
            title="Close summary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Tab Navigation */}
        <div className="flex border-b border-slate-100 bg-slate-50 text-xs font-semibold">
          {[
            { id: 'tracking', label: 'Manufacturing flow', icon: Cpu },
            { id: 'truck', label: 'Driver & Dispatch clearance', icon: Truck },
            { id: 'invoice', label: 'Export Tax invoice copy', icon: Printer },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-3 px-4 flex items-center justify-center gap-2 border-b-2 transition-all ${
                  isActive
                    ? 'border-blue-900 text-blue-950 bg-white font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-blue-900' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Scroll Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-800">
          
          {/* TRACKING PATH */}
          {activeTab === 'tracking' && (
            <div className="space-y-5">
              <div className="bg-emerald-50 text-emerald-950 border border-emerald-100 p-4 rounded-xl flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1.5">
                  <p className="font-bold">Loom Reservation Completed.</p>
                  <p className="leading-relaxed">
                    Production schedule synced. Custom parameters (dye mix, stitch layouts) are locked directly to Loom Controller Line #14 to prevent weaving defect tolerances.
                  </p>
                </div>
              </div>

              {/* Stepper tracker */}
              <div className="relative pl-6 space-y-6 border-l border-slate-200 ml-3">
                
                {/* Step 1 */}
                <div className="relative">
                  <div className="absolute -left-9 bg-emerald-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ring-4 ring-emerald-50">
                    ✓
                  </div>
                  <div className="text-xs">
                    <span className="font-bold text-slate-900 block">Loom line reservation locked</span>
                    <span className="text-slate-400 font-mono block text-[10px] mt-0.5">Queued at 10:20 AM today</span>
                    <p className="text-slate-500 mt-1">Loom #14 set-up finalized for {selectedMaterial.name}.</p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative">
                  <div className="absolute -left-9 bg-blue-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ring-4 ring-blue-50">
                    2
                  </div>
                  <div className="text-xs">
                    <span className="font-bold text-slate-900 block flex items-center gap-1.5 animate-pulse">
                      Automatic Dye Mixer Calibration
                    </span>
                    <span className="text-slate-400 font-mono block text-[10px] mt-0.5">Starting shortly (approx. 45 min lag)</span>
                    <p className="text-slate-500 mt-1">
                      {customization.isPrintingSelected 
                        ? `Setting reactive paste ink channels with motif profile: "${customization.customPrintName}"`
                        : "Processing solid grey loom wash run"
                      }
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative">
                  <div className="absolute -left-9 bg-slate-200 text-slate-600 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                    3
                  </div>
                  <div className="text-xs">
                    <span className="font-bold text-slate-400 block">Computerized Multi-Needle Embroidery Weave</span>
                    <p className="text-slate-400 mt-1">
                      {customization.isEmbroiderySelected 
                        ? `Computer stitch mapped colors: ${customization.embroideryColor} | ${customization.embroideryStitchCount}`
                        : "Bypassed embroidery step (Plain hem specified)"
                      }
                    </p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="relative">
                  <div className="absolute -left-9 bg-slate-200 text-slate-600 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                    4
                  </div>
                  <div className="text-xs">
                    <span className="font-bold text-slate-400 block">Packaging & Double-Decker Cargo Loading</span>
                    <p className="text-slate-400 mt-1">Crated securely into flatbed heavy logistics trucks.</p>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TRUCK / LOGISTICS CLEARANCE */}
          {activeTab === 'truck' && (
            <div className="space-y-4">
              <div className="bg-sky-50 text-sky-950 border border-sky-100 p-4 rounded-xl flex items-start gap-3">
                <Truck className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1 leading-relaxed">
                  <p className="font-bold">Heavy-Route Dispatch Verified</p>
                  <p>
                    Logistic trailers must adhere strictly to GSTR transit guidelines. Mobile GPS tracking link and physical e-way bills have been successfully shared with the driver.
                  </p>
                </div>
              </div>

              {/* Driver ID card mock design */}
              <div className="border border-slate-150 rounded-xl p-5 bg-slate-50/50 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-150 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-200 border text-slate-600 flex items-center justify-center rounded-full font-bold text-sm tracking-tight shrink-0">
                      SS
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 text-xs block">{driverName}</span>
                      <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">{driverLicense}</span>
                    </div>
                  </div>
                  <span className="text-[10px] bg-teal-50 text-teal-700 px-2 py-0.5 rounded font-bold border border-teal-100">
                    STANDBY ASSIGNED
                  </span>
                </div>

                {/* Logistics details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-slate-400 block font-sans uppercase font-bold">Unloading address:</span>
                    <span className="text-slate-800 block leading-tight">{customCoordinates || "Ludhiana Hub"}</span>
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-slate-400 block font-sans uppercase font-bold">Approach Road Profile:</span>
                    <span className="text-amber-700 font-sans font-semibold block leading-tight">{roadCondition || "Heavy truck accessibility cleared"}</span>
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-slate-400 block font-sans uppercase font-bold">Estimated Dispatch Time:</span>
                    <span className="text-slate-800 block flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      Tomorrow 08:30 AM
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-slate-400 block font-sans uppercase font-bold">Contact Hotline:</span>
                    <span className="text-blue-900 font-sans font-bold block hover:underline cursor-pointer flex items-center gap-1">
                      <PhoneCall className="w-3.5 h-3.5 text-blue-900" />
                      {driverContact}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* INVOICE PREVIEW SPLIT */}
          {activeTab === 'invoice' && (
            <div className="space-y-4">
              <div className="border border-slate-200 rounded-xl p-5 bg-white font-mono text-xs text-slate-800 space-y-4 shadow-inner">
                {/* Invoice top */}
                <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-extrabold text-slate-900 tracking-tight font-sans text-sm">TEXTILIN COMMERCIALS CO.</h3>
                    <span className="text-[10px] text-slate-400">GST REGISTERED MANUFACTURE UNIT</span>
                  </div>
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold">
                    ORIGINAL FOR RECIPIENT
                  </span>
                </div>

                {/* Bill to block */}
                <div className="grid grid-cols-2 gap-4 border-b border-slate-100 pb-3">
                  <div className="space-y-1 text-[11px]">
                    <span className="text-slate-400 uppercase text-[9px] font-sans block">BILL TO:</span>
                    <span className="font-bold text-slate-800">B2B Verified Purchaser</span>
                    <span className="block text-slate-500 font-sans">Corporate India Zone</span>
                    <span className="block font-semibold">GSTIN: {gstin ? gstin.toUpperCase().trim() : "NOT SPECIFIED"}</span>
                  </div>
                  <div className="space-y-1 text-right text-[11px]">
                    <span className="text-slate-400 uppercase text-[9px] font-sans block">INVOICE METADATA:</span>
                    <span className="block text-slate-500">Date: 2026-06-20</span>
                    <span className="block text-slate-505 font-sans">Payment Terms: Cash Against Documents</span>
                  </div>
                </div>

                {/* Ledger structure */}
                <div className="space-y-2 border-b border-slate-100 pb-3">
                  <div className="flex justify-between font-bold text-slate-900 text-[11px]">
                    <span>ITEM/CUSTOMS description</span>
                    <span>AMOUNT INR (₹)</span>
                  </div>
                  <div className="space-y-1.5 text-slate-600 text-[11px]">
                    <div className="flex justify-between">
                      <span>{selectedMaterial.name} ({quantity}m)</span>
                      <span>₹{breakdown.basePrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>
                    {customization.isPrintingSelected && (
                      <div className="flex justify-between">
                        <span>• Custom Digital Paste Printing (+₹40/m)</span>
                        <span>₹{(quantity * 40).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                      </div>
                    )}
                    {customization.isEmbroiderySelected && (
                      <div className="flex justify-between">
                        <span>• Computerized Embroidery Motif (+₹60/m)</span>
                        <span>₹{(quantity * 60).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                      </div>
                    )}
                    {breakdown.discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-700 font-semibold bg-emerald-50/50 px-1 rounded">
                        <span>• Wholesale Volume Discount ({(breakdown.discountRate * 100)}%)</span>
                        <span>-₹{breakdown.discountAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Totals */}
                <div className="space-y-1 text-right text-[11px] leading-relaxed">
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-sans">Logistic e-Way Transit Value:</span>
                    <span className="font-bold">₹{breakdown.shippingCharge.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-sans">Textile IGST 5% (CGST + SGST):</span>
                    <span className="font-bold">₹{breakdown.gstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-slate-950 font-bold border-t border-slate-200 pt-2 text-xs">
                    <span className="font-sans">TOTAL FINAL INVOICE VALUE (INR):</span>
                    <span>₹{breakdown.totalInvoice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons inside print tab */}
              <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3">
                {downloadSuccess ? (
                  <span className="text-[11px] text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 animate-bounce" />
                    GST Invoice (Ref: #{orderNumber}) downloaded successfully as PDF!
                  </span>
                ) : (
                  <span className="text-[10px] text-slate-400 font-medium">Ready for GSTR-1 company validation</span>
                )}
                <button
                  type="button"
                  onClick={handleDownload}
                  className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800 transition-colors flex items-center gap-2 focus:ring-2 focus:ring-slate-900/10 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PDF Copy
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Closing Action Footer */}
        <div className="border-t border-slate-100 p-5 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[11px] text-slate-400 text-center sm:text-left leading-normal">
            Weaving Loom Reservation is guaranteed for 24 hours. Production initiates on receipt payment advice.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 bg-blue-900 text-white rounded-lg text-xs font-bold hover:bg-blue-950 transition-colors focus:ring-2 focus:ring-blue-900/10 shrink-0"
          >
            Acknowledge & Sync to Portal
          </button>
        </div>

      </motion.div>
    </div>
  );
}
