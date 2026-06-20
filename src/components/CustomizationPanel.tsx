import React, { useState, useRef } from 'react';
import { CustomizationState, Material } from '../types';
import { PRESET_PRINTS } from '../data';
import { Upload, HelpCircle, Palette, FileSpreadsheet, Eye, Sparkles, Check, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CustomizationPanelProps {
  customization: CustomizationState;
  onChange: (customization: CustomizationState) => void;
  selectedMaterial: Material;
}

export default function CustomizationPanel({
  customization,
  onChange,
  selectedMaterial,
}: CustomizationPanelProps) {
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Simple handlers to edit individual state values comfortably
  const togglePrinting = (checked: boolean) => {
    onChange({ ...customization, isPrintingSelected: checked });
  };

  const toggleEmbroidery = (checked: boolean) => {
    onChange({ ...customization, isEmbroiderySelected: checked });
  };

  const selectPresetPrint = (printName: string, printUrl: string) => {
    onChange({
      ...customization,
      isPrintingSelected: true,
      customPrintName: printName,
      customPrintUrl: printUrl,
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const simulatedUrl = URL.createObjectURL(file);
      onChange({
        ...customization,
        isPrintingSelected: true,
        customPrintName: file.name,
        customPrintUrl: simulatedUrl,
      });
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const simulatedUrl = URL.createObjectURL(file);
      onChange({
        ...customization,
        isPrintingSelected: true,
        customPrintName: file.name,
        customPrintUrl: simulatedUrl,
      });
    }
  };

  // Pre-configured custom backgrounds based on preset selection for the real-time simulation canvas
  const renderPatternStyle = () => {
    const { customPrintName } = customization;
    if (customPrintName.includes('Indigo Block')) {
      return {
        backgroundImage: `radial-gradient(circle at 50% 50%, #172554 1px, transparent 1px), radial-gradient(circle at 0 0, #172554 2px, transparent 2px)`,
        backgroundSize: '24px 24px',
        backgroundColor: '#1E3A8A',
        opacity: 0.85,
      };
    } else if (customPrintName.includes('Charcoal Grid')) {
      return {
        backgroundImage: `linear-gradient(to right, #475569 1px, transparent 1px), linear-gradient(to bottom, #475569 1px, transparent 1px)`,
        backgroundSize: '20px 20px',
        backgroundColor: '#1e293b',
        opacity: 0.9,
      };
    } else if (customPrintName.includes('Sunset Terrazzo')) {
      return {
        background: `radial-gradient(circle at 10% 20%, #d97706 8px, transparent 9px),
                     radial-gradient(circle at 80% 40%, #b45309 5px, transparent 6px),
                     radial-gradient(circle at 40% 70%, #f59e0b 6px, transparent 7px),
                     radial-gradient(circle at 70% 80%, #78350f 10px, transparent 11px)`,
        backgroundColor: '#FDF6E2',
        opacity: 0.95,
      };
    } else if (customPrintName.includes('Floral')) {
      return {
        background: `radial-gradient(circle at 30% 30%, #475569 4px, transparent 5px),
                     radial-gradient(circle at 70% 30%, #475569 4px, transparent 5px),
                     radial-gradient(circle at 50% 50%, #0f172a 12px, transparent 13px),
                     radial-gradient(circle at 50% 15%, #cbd5e1 6px, transparent 7px)`,
        backgroundSize: '40px 40px',
        backgroundColor: '#F8FAFC',
        opacity: 0.9,
      };
    } else if (customization.customPrintUrl && customization.customPrintUrl !== 'preset') {
      // Dynamic upload background simulation
      return {
        backgroundImage: `url(${customization.customPrintUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay',
        backgroundColor: selectedMaterial.colorHex,
      };
    }
    // Default base Fabric look
    return {
      backgroundColor: selectedMaterial.colorHex,
    };
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-sm flex flex-col justify-between h-full">
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-slate-100 pb-3">
          <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Palette className="w-4 h-4 text-blue-900" />
            Loom customizations
          </h2>
          <span className="text-[11px] bg-slate-100 border border-slate-200 text-slate-600 px-2.5 py-1 rounded-full font-bold uppercase">
            Direct-to-Fabric Integration
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* LEFT COLUMN: Controls */}
          <div className="md:col-span-7 space-y-5">

            {/* CUSTOM DIGITAL PRINTING */}
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="print-toggle"
                    checked={customization.isPrintingSelected}
                    onChange={(e) => togglePrinting(e.target.checked)}
                    className="w-4.5 h-4.5 rounded border-slate-300 text-blue-900 focus:ring-blue-900/20 mt-0.5"
                  />
                  <label htmlFor="print-toggle" className="font-extrabold text-slate-900 select-none cursor-pointer text-sm leading-snug">
                    Include High-Res Digital Pattern Printing
                  </label>
                </div>
                <span className="font-mono text-xs font-black text-slate-900 bg-emerald-50 text-emerald-700 px-2 rounded-full border border-emerald-150 inline-block shrink-0 whitespace-nowrap">
                  +₹40/m
                </span>
              </div>
              
              <p className="text-xs text-slate-500 pl-7 leading-relaxed font-medium">
                Dye sublimation print mode with reactive inks for lifetime colorfast brilliance.
              </p>

              {customization.isPrintingSelected && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="pl-7 space-y-4 pt-1"
                >
                  {/* File Drop Area */}
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all duration-200 ${
                      dragOver
                        ? 'border-blue-900 bg-blue-50/20'
                        : 'border-slate-200 hover:border-slate-400 bg-slate-50/40 text-slate-700'
                    }`}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onClick={(e) => e.stopPropagation()}
                      onChange={handleFileUpload}
                      accept=".tiff,.tif,.png,.jpg,.jpeg,.svg"
                      className="hidden"
                    />
                    <div className="flex flex-col items-center gap-1">
                      <Upload className="w-5 h-5 text-slate-400" />
                      <span className="text-xs font-extrabold text-slate-700">
                        Drag pattern file here or click to browse
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        Accepts TIFF, SVG, PNG, JPG (minimum 300 DPI)
                      </span>
                    </div>
                  </div>

                  {/* File info status */}
                  <div className="flex items-center justify-between bg-slate-50 border border-slate-150 p-2.5 rounded-xl text-xs">
                    <div className="flex items-center gap-2 truncate pr-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                      <span className="text-slate-400 font-medium font-sans">Active pattern:</span>
                      <span className="font-mono font-bold text-slate-800 truncate" title={customization.customPrintName}>
                        {customization.customPrintName}
                      </span>
                    </div>
                    <span className="text-[10px] bg-teal-50 text-teal-700 px-2 py-0.5 rounded-md border border-teal-150 uppercase font-bold shrink-0">
                      Loaded ✔
                    </span>
                  </div>

                  {/* Presets Grid */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                      Or pick preset cotton loom pattern
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {PRESET_PRINTS.map((preset) => {
                        const isPresetSelected = customization.customPrintName === preset.name;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => selectPresetPrint(preset.name, 'preset')}
                            className={`text-left p-2 rounded-xl border text-xs flex items-center justify-between gap-1 transition-all duration-150 ${
                              isPresetSelected
                                ? 'border-blue-900 bg-blue-50/40 text-blue-950 font-bold'
                                : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'
                            }`}
                          >
                            <div className="flex items-center gap-2 truncate">
                              <span
                                className="w-3.5 h-3.5 rounded-full border border-slate-300 shrink-0"
                                style={{ backgroundColor: preset.color }}
                              />
                              <span className="truncate block font-semibold text-slate-800">{preset.name.split(' (')[0]}</span>
                            </div>
                            {isPresetSelected && <Check className="w-3.5 h-3.5 text-blue-900 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                </motion.div>
              )}
            </div>

            <hr className="border-slate-100" />

            {/* EMBROIDERY PANEL */}
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="embroidery-toggle"
                    checked={customization.isEmbroiderySelected}
                    onChange={(e) => toggleEmbroidery(e.target.checked)}
                    className="w-4.5 h-4.5 rounded border-slate-300 text-blue-900 focus:ring-blue-900/20 mt-0.5"
                  />
                  <label htmlFor="embroidery-toggle" className="font-extrabold text-slate-900 select-none cursor-pointer text-sm leading-snug">
                    Add Specialized Hem Embroidery Stitching
                  </label>
                </div>
                <span className="font-mono text-xs font-black text-slate-900 bg-emerald-50 text-emerald-700 px-2 rounded-full border border-emerald-150 inline-block shrink-0 whitespace-nowrap">
                  +₹60/m
                </span>
              </div>

              <p className="text-xs text-slate-500 pl-7 leading-relaxed font-medium">
                Add computer controlled structural stitches using poly-resin threads.
              </p>

              {customization.isEmbroiderySelected && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="pl-7 space-y-4 pt-1"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Embroidery Type selection */}
                    <div>
                      <label className="text-[10px] uppercase font-black tracking-wider text-slate-400 block mb-1.5">
                        Embroidery Finish Type
                      </label>
                      <select
                        value={customization.embroideryType}
                        onChange={(e) =>
                          onChange({
                            ...customization,
                            embroideryType: e.target.value as any,
                          })
                        }
                        className="w-full text-xs font-bold rounded-xl border-slate-200 bg-slate-50 p-2.5 text-slate-800 focus:border-blue-900 focus:ring-blue-900/10 focus:outline-none border-2"
                      >
                        <option value="border">Classic Border Hem (6cm Width)</option>
                        <option value="logo">Brand Logo Stitched Patch</option>
                        <option value="all-over">All-Over Scattered Motif</option>
                      </select>
                    </div>

                    {/* Embroidery Color Selection */}
                    <div>
                      <label className="text-[10px] uppercase font-black tracking-wider text-slate-400 block mb-1.5">
                        Thread Stitch Color
                      </label>
                      <div className="flex gap-2 items-center py-1">
                        {['#FFFFFF', '#D4AF37', '#0F172A', '#DC2626', '#16A34A'].map((color) => {
                          const isColorSelected = customization.embroideryColor === color;
                          return (
                            <button
                              key={color}
                              type="button"
                              onClick={() => onChange({ ...customization, embroideryColor: color })}
                              className={`w-6 h-6 rounded-full border border-slate-300 shadow-sm relative transition-all hover:scale-110 focus:outline-none ${
                                isColorSelected ? 'scale-110 ring-2 ring-blue-900 ring-offset-2' : ''
                              }`}
                              style={{ backgroundColor: color }}
                              title={`Select thread: ${color}`}
                            >
                              {isColorSelected && (
                                <span
                                  className="absolute inset-0 flex items-center justify-center text-xs font-black"
                                  style={{ color: color === '#FFFFFF' ? '#000000' : '#FFFFFF' }}
                                >
                                  ✓
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Density picker slider */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] uppercase font-black tracking-wider text-slate-400 block">
                        Computerized Stitch Count Density
                      </label>
                      <span className="font-mono text-xs text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded font-black border border-amber-100">
                        {customization.embroideryStitchCount === 'High-Density' ? '35,000 stitches/m' : '22,000 stitches/m'}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      {['Standard', 'High-Density'].map((density) => (
                        <button
                          key={density}
                          type="button"
                          onClick={() =>
                            onChange({
                              ...customization,
                              embroideryStitchCount: density as any,
                            })
                          }
                          className={`flex-1 text-xs py-2.5 px-3 rounded-xl border text-center transition-all ${
                            customization.embroideryStitchCount === density
                              ? 'border-blue-900 bg-blue-50/40 text-blue-950 font-bold'
                              : 'border-slate-200 hover:border-slate-350 text-slate-600 bg-white'
                          }`}
                        >
                          {density === 'Standard' ? 'Standard Stitches' : 'Premium Lock-Stitches'}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

          </div>
          
          {/* RIGHT COLUMN: Tactile Fabric Swatch Real-time Simulator */}
          <div className="md:col-span-12 lg:col-span-5 flex flex-col justify-between bg-slate-50 rounded-2xl border border-slate-150 p-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Eye className="w-4 h-4 text-blue-900" />
                  Visual Loom Simulator
                </span>
                <span className="flex items-center gap-1 text-[10px] bg-slate-100 border border-slate-200 text-slate-600 py-0.5 px-2 rounded-full font-bold uppercase shrink-0">
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  Active Render
                </span>
              </div>

              {/* Simulated Live preview Box */}
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-inner border border-slate-200 bg-slate-200 group">
                {/* Fabric Pattern Background */}
                <div
                  className="absolute inset-0 transition-all duration-300 ease-out"
                  style={renderPatternStyle()}
                />

                {/* Fabric Weave Tactile Texture Overlay */}
                <div
                  className="absolute inset-0 pointer-events-none mix-blend-multiply opacity-25"
                  style={{
                    backgroundImage: `radial-gradient(#1e293b 25%, transparent 26%), radial-gradient(#1e293b 25%, transparent 26%)`,
                    backgroundPosition: '0 0, 2px 2px',
                    backgroundSize: '4px 4px',
                  }}
                />

                {/* Embroidery Border Simulation Overlay */}
                {customization.isEmbroiderySelected && (
                  <div className="absolute inset-x-0 bottom-0 pointer-events-none flex flex-col justify-end bg-black/10">
                    <div
                      className="h-9 border-t-3 border-dashed animate-pulse flex items-center justify-center text-[9px] font-bold text-white tracking-widest font-mono"
                      style={{
                        borderColor: customization.embroideryColor,
                        backgroundColor: `${customization.embroideryColor}22`,
                        color: customization.embroideryColor === '#FFFFFF' ? '#000000' : '#FFFFFF',
                      }}
                    >
                      🧵 INTERLOCK STITCH THREAD PATTERN
                    </div>
                  </div>
                )}

                {/* Card Banner details overlays */}
                <div className="absolute top-2 left-2 bg-slate-900/80 backdrop-blur-md text-white text-[10px] px-2.5 py-1 rounded-md font-mono flex flex-col">
                  <span className="font-bold">{selectedMaterial.name}</span>
                  <span className="text-[8px] text-slate-300">Base weight: {selectedMaterial.gsm} GSM</span>
                </div>

                <div className="absolute bottom-2 right-2 bg-white/95 backdrop-blur-md text-slate-900 text-[9px] p-1 rounded font-bold shadow flex items-center gap-1 border border-slate-150">
                  <CheckCircle className="w-3 h-3 text-emerald-600" />
                  <span>Verified specs</span>
                </div>
              </div>
              
              {/* Legend Description */}
              <p className="text-[10px] text-slate-400 bg-white/80 border border-slate-100 p-2.5 rounded-xl leading-relaxed font-medium">
                <strong>Loom status note:</strong> Output renders a high fidelity preview of custom pigments. Hand feel may show beautiful textile loom texture slub differences.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
