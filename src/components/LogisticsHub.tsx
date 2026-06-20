import React, { useState } from 'react';
import { LogisticsHub as HubType } from '../types';
import { REGIONAL_HUBS } from '../data';
import { MapPin, Info, ArrowUpRight, ShieldAlert, Truck, Navigation, Settings } from 'lucide-react';

interface LogisticsHubProps {
  selectedHub: HubType;
  onHubChange: (hub: HubType) => void;
  customCoordinates: string;
  onCustomCoordinatesChange: (coords: string) => void;
  approachDetails: string;
  onApproachDetailsChange: (approach: string) => void;
}

export default function LogisticsHub({
  selectedHub,
  onHubChange,
  customCoordinates,
  onCustomCoordinatesChange,
  approachDetails,
  onApproachDetailsChange,
}: LogisticsHubProps) {
  const [isCustomMode, setIsCustomMode] = useState(false);

  const handleHubSelect = (hub: HubType) => {
    onHubChange(hub);
    onCustomCoordinatesChange(hub.coordinates);
    onApproachDetailsChange(hub.approach);
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 shadow-sm flex flex-col justify-between h-full">
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 border-b border-slate-100 pb-3">
          <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Truck className="w-5 h-5 text-blue-900" />
            Cargo & Unloading Dispatch
          </h2>

          {/* Toggle Hub versus Custom Spot */}
          <div className="flex bg-slate-100 rounded-xl p-1 self-start text-xs font-bold border border-slate-200">
            <button
              type="button"
              onClick={() => {
                setIsCustomMode(false);
                handleHubSelect(REGIONAL_HUBS[0]);
              }}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                !isCustomMode
                  ? 'bg-white text-blue-900 shadow-sm font-black'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Wholesale Hubs
            </button>
            <button
              type="button"
              onClick={() => {
                setIsCustomMode(true);
              }}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                isCustomMode
                  ? 'bg-white text-blue-900 shadow-sm font-black'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Pin Custom Coords
            </button>
          </div>
        </div>

        <p className="text-xs text-slate-500 mb-4 leading-relaxed font-medium">
          Large wholesale dispatches pack in secure pine-wood framing on double-decker trailer trucks. Safe unloading protocols are verified.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          
          {/* LEFT COLUMN: Controls */}
          <div className="md:col-span-7 space-y-4">
            {!isCustomMode ? (
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                  Select Dispatch Destination Hub
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {REGIONAL_HUBS.map((hub) => {
                    const isCurHub = hub.id === selectedHub.id;
                    return (
                      <button
                        key={hub.id}
                        type="button"
                        onClick={() => handleHubSelect(hub)}
                        className={`text-left p-3.5 rounded-xl border-2 transition-all duration-150 ${
                          isCurHub
                            ? 'border-blue-900 bg-blue-50/20 shadow-sm'
                            : 'border-slate-150 hover:border-slate-350 bg-white'
                        }`}
                      >
                        <span className="font-extrabold text-xs text-slate-900 block">{hub.name}</span>
                        <span className="text-[10px] text-slate-500 block truncate font-mono mt-1 font-bold">
                          🗺 {hub.coordinates}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-extrabold text-slate-700 block mb-1.5">
                    Custom Unloading GPS Coordinates
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={customCoordinates}
                      onChange={(e) => onCustomCoordinatesChange(e.target.value)}
                      placeholder="e.g. Lat: 28.7041, Lng: 77.1025 (Wazirpur Delhi)"
                      className="w-full text-xs font-mono rounded-xl border-2 border-slate-200 bg-white pl-9 pr-3 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-900 focus:outline-none focus:ring-0"
                    />
                    <MapPin className="w-4 h-4 text-rose-500 absolute left-3 top-3.5" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-extrabold text-slate-700 block mb-1.5">
                    Approach Road Clearance Notes
                  </label>
                  <input
                    type="text"
                    value={approachDetails}
                    onChange={(e) => onApproachDetailsChange(e.target.value)}
                    placeholder="e.g. 30ft road, container forklift clearance available"
                    className="w-full text-xs font-medium rounded-xl border-2 border-slate-200 bg-white px-3 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-900 focus:outline-none focus:ring-0"
                  />
                </div>
              </div>
            )}

            {/* Quick Stats Display */}
            <div className="bg-slate-50 border-2 border-slate-150 p-3.5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div className="space-y-1">
                <span className="text-[9px] text-slate-400 block uppercase font-black tracking-widest leading-none">Crate Unloading protocol</span>
                <span className="font-extrabold text-xs text-slate-800 flex items-center gap-1.5 pt-0.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                  {approachDetails || "Cleared for heavy cargo entry"}
                </span>
              </div>
              {!isCustomMode && (
                <div className="text-left sm:text-right">
                  <span className="text-[9px] text-slate-400 block uppercase font-black tracking-widest leading-none">Estimated Crate Freight</span>
                  <span className="font-mono font-black text-slate-900 text-sm block pt-0.5">₹{selectedHub.freightCost.toLocaleString('en-IN')}</span>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Cargo Cleared Visual Board */}
          <div className="md:col-span-12 lg:col-span-5 flex flex-col justify-between bg-zinc-950 text-slate-200 rounded-2xl p-5 border-2 border-zinc-900">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-rose-400" />
                  Loom Loading plot
                </span>
                <span className="text-[9px] bg-sky-950/80 text-sky-400 border border-sky-900 py-0.5 px-2 rounded-full font-extrabold flex items-center gap-1 uppercase shrink-0">
                  <ShieldAlert className="w-3 h-3 text-sky-400" />
                  approach verified
                </span>
              </div>

              {/* Micro Layout Vector Schematic */}
              <div className="bg-zinc-900 rounded-xl p-3.5 border border-zinc-800 text-xs font-mono space-y-2">
                <div className="flex items-center justify-between text-[10px] border-b border-zinc-850 pb-2 text-zinc-500 font-bold">
                  <span>DISPATCH SYSTEM LOGS</span>
                  <span className="text-emerald-500">SYSTEM CLEAR ✔</span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-500 font-bold">Active Hub:</span>
                    <span className="text-emerald-400 font-extrabold max-w-[180px] truncate" title={isCustomMode ? 'Custom GPS Point' : selectedHub.name}>
                      {isCustomMode ? 'Custom GPS Point' : selectedHub.name.split(' (')[0]}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-500 font-bold">Coordinates:</span>
                    <span className="text-slate-350 font-bold text-[11px] font-mono">{customCoordinates}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-500 font-bold">Clearance:</span>
                    <span className="text-amber-500 font-bold">Double-Decker Capable</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] bg-zinc-950/80 px-2.5 py-1.5 rounded-lg border border-zinc-800/30 mt-2 font-semibold text-zinc-400">
                    <span>Loom Dispatch ID:</span>
                    <span>DIS-IN-LUDH-M4910</span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2 text-[10px] text-zinc-400 leading-relaxed bg-zinc-900/50 p-2.5 rounded-xl border border-zinc-800/50">
                <Info className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-0.5" />
                <span>
                  Automatic route clear checking completed against local regional municipal truck boundaries. Safe clearance heights set to maximum double-decker trailer parameters.
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
