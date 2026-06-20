import React from 'react';
import { Material } from '../types';
import { MATERIALS } from '../data';
import { Layers, HelpCircle, Check, Award } from 'lucide-react';

interface MaterialSelectorProps {
  selectedMaterial: Material;
  onSelect: (material: Material) => void;
}

export default function MaterialSelector({ selectedMaterial, onSelect }: MaterialSelectorProps) {
  return (
    <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-sm flex flex-col justify-between h-full">
      {/* Header Info portion */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-slate-100 pb-3">
          <label className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-900" />
            Base Industrial Fabric Selector
          </label>
          <div className="flex items-center text-xs text-slate-500 gap-1.5 font-semibold bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
            <HelpCircle className="w-3.5 h-3.5 text-blue-500" />
            <span>MOQ scales dynamically with tiers</span>
          </div>
        </div>

        {/* Selected Hero Highlight Swatch */}
        <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-150 mb-5 flex flex-col md:flex-row gap-5 items-start">
          <div className="w-full md:w-40 h-32 bg-slate-100 rounded-xl overflow-hidden relative shrink-0 border-2 border-slate-200 shadow-inner">
            <img
              src={selectedMaterial.image}
              alt={selectedMaterial.name}
              className="w-full h-full object-cover grayscale-[10%] brightness-[95%] transition-transform duration-300"
              referrerPolicy="no-referrer"
            />
            <div
              className="absolute bottom-2 right-2 w-7 h-7 rounded-full border-2 border-white shadow flex items-center justify-center text-white font-mono text-xs font-bold"
              style={{ backgroundColor: selectedMaterial.colorHex }}
              title="Active loom color shade"
            >
              <Check className="w-3.5 h-3.5 text-white stroke-[3px]" />
            </div>
            
            {selectedMaterial.tag && (
              <span className="absolute top-2 left-2 px-2 py-0.5 bg-blue-900 text-white text-[9px] font-extrabold uppercase tracking-wider rounded">
                {selectedMaterial.tag}
              </span>
            )}
          </div>

          <div className="flex-1 space-y-1.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h3 className="text-xl font-extrabold text-slate-800">
                {selectedMaterial.name}
              </h3>
              <span className="font-mono text-xs font-black text-slate-500 bg-slate-200/80 px-2.5 py-0.5 rounded-full border border-slate-300">
                {selectedMaterial.gsm} GSM
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              {selectedMaterial.description}
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs font-mono font-semibold">
              <div>
                <span className="text-[10px] text-slate-400 block font-sans font-bold uppercase">Wholesale base price</span>
                <span className="text-base font-black text-blue-900">₹{selectedMaterial.pricePerMeter}<span className="text-xs font-normal text-slate-400">/meter</span></span>
              </div>
              <div className="border-l border-slate-200 pl-4">
                <span className="text-[10px] text-slate-400 block font-sans font-bold uppercase">Preset machine MOQ</span>
                <span className="text-xs text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-100 font-bold block mt-0.5">
                  {selectedMaterial.moq} meters min
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid selector buttons list */}
      <div className="space-y-2">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Available loom catalogs</span>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {MATERIALS.map((material) => {
            const isSelected = material.id === selectedMaterial.id;
            return (
              <button
                key={material.id}
                onClick={() => onSelect(material)}
                type="button"
                className={`text-left p-2.5 rounded-xl border text-xs transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-900/10 ${
                  isSelected
                    ? 'border-blue-900 bg-blue-50/20 text-blue-950 font-extrabold ring-1 ring-blue-900 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white hover:bg-slate-50/50'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-slate-300 shadow-sm shrink-0"
                    style={{ backgroundColor: material.colorHex }}
                  />
                  <span className="truncate block font-bold text-slate-900">{material.name.split(' ')[0]} {material.name.split(' ')[1] || ''}</span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1 font-mono">
                  <span>₹{material.pricePerMeter}</span>
                  <span>{material.gsm}g</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
