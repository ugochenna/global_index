import React, { useState } from 'react';
import { X, TrendingUp, TrendingDown, Building2, Calendar, Landmark, Coins, Globe2, Lightbulb, Square } from 'lucide-react';
import { Place } from '../types';
import { REGION_COLORS } from '../constants';

interface InfoPanelProps {
  data: Place | null;
  startTab: number;
  usGdp: number;
  isTouring: boolean;
  onStopTour: () => void;
  onUserInteract: () => void;
  onClose: () => void;
}

const pct = (v: number) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(1)}%`;
const money = (t: number) => (t >= 1 ? `$${t.toFixed(2)} trillion` : `$${Math.round(t * 1000)} billion`);

const InfoPanel: React.FC<InfoPanelProps> = ({ data, startTab, usGdp, isTouring, onStopTour, onUserInteract, onClose }) => {
  // The panel is remounted each time a place opens, so it always starts at the top
  const [tab, setTab] = useState(startTab);

  if (!data) return null;
  const idx = data.indexes[Math.min(tab, data.indexes.length - 1)];
  const up = idx.change2025 >= 0;
  const maxGdp = Math.max(usGdp, data.gdp.trillions);
  const bar = (v: number) => `${Math.max(2, (v / maxGdp) * 100)}%`;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 max-h-[62dvh] rounded-t-2xl sm:absolute sm:inset-x-auto sm:bottom-auto sm:top-4 sm:right-4 sm:w-[360px] lg:w-[420px] sm:max-h-[calc(100dvh-10rem)] [@media(max-height:500px)]:top-2 [@media(max-height:500px)]:max-h-[calc(100dvh-1rem)] sm:rounded-2xl bg-slate-900/95 backdrop-blur-md border border-slate-700 text-white shadow-2xl flex flex-col"
      role="dialog"
      aria-label={`${data.name} stock market facts`}
      onPointerDown={onUserInteract}
      onWheel={onUserInteract}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-slate-700">
        <div className="min-w-0">
          <h2 className="text-xl font-bold flex items-center gap-2 leading-tight">
            <span className="text-2xl" aria-hidden="true">{data.flag}</span>
            <span>{data.name}</span>
          </h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="inline-block text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: `${REGION_COLORS[data.region]}66` }}>
              {data.region}
            </span>
            {isTouring && (
              <button onClick={onStopTour} className="flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full bg-rose-500 text-white">
                <Square className="w-3 h-3 fill-current" /> Touring: tap to stop
              </button>
            )}
          </div>
        </div>
        <button onClick={onClose} aria-label="Close" className="p-2 hover:bg-slate-700 rounded-full transition-colors flex-none">
          <X className="w-5 h-5 text-slate-300" />
        </button>
      </div>

      <div className="overflow-y-auto custom-scrollbar px-5 py-4 space-y-5">
        {/* Index tabs */}
        {data.indexes.length > 1 && (
          <div className="flex gap-2 flex-wrap">
            {data.indexes.map((x, i) => (
              <button
                key={x.name}
                onClick={() => setTab(i)}
                className={`px-3 py-1.5 rounded-full text-sm font-bold border transition-colors ${
                  tab === i ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/60' : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                {x.name}
              </button>
            ))}
          </div>
        )}

        {/* Index card */}
        <section className="bg-slate-800/80 border border-slate-700 rounded-xl p-4 space-y-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Stock market index</div>
            <h3 className="text-2xl font-extrabold leading-tight mt-0.5">{idx.name}</h3>
            {idx.fullName !== idx.name && <p className="text-sm text-slate-400 leading-snug">{idx.fullName}</p>}
          </div>
          <p className="text-[15px] text-slate-200 leading-snug">{idx.tracks}</p>

          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="bg-slate-900/70 rounded-lg p-2.5">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs"><Building2 className="w-3.5 h-3.5" /> Companies</div>
              <div className="font-bold mt-0.5">{idx.companies}</div>
            </div>
            <div className="bg-slate-900/70 rounded-lg p-2.5">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs"><Calendar className="w-3.5 h-3.5" /> Started</div>
              <div className="font-bold mt-0.5">{idx.started}</div>
            </div>
            <div className="bg-slate-900/70 rounded-lg p-2.5 col-span-2">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs"><Landmark className="w-3.5 h-3.5" /> Stock exchange</div>
              <div className="font-bold mt-0.5 leading-snug">{idx.exchange}</div>
            </div>
          </div>

          <div>
            <div className="text-xs text-slate-400 mb-1.5">Well-known companies in it</div>
            <div className="flex flex-wrap gap-1.5">
              {idx.members.map(m => (
                <span key={m} className="text-sm bg-slate-700/70 border border-slate-600 rounded-full px-2.5 py-0.5">{m}</span>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-700 pt-3 flex items-end justify-between gap-3">
            <div>
              <div className="text-xs text-slate-400">Level at the end of 2025</div>
              <div className="text-2xl font-extrabold font-mono tracking-tight">{idx.close2025}</div>
              <div className="text-xs text-slate-400">Closing level, {idx.close2025Date}</div>
            </div>
            <div className={`flex items-center gap-1 text-sm font-bold px-2.5 py-1 rounded-lg ${up ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'}`}>
              {up ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span>{pct(idx.change2025)} in 2025</span>
            </div>
          </div>
          {idx.note && <p className="text-xs text-slate-300 leading-snug">{idx.note}</p>}
        </section>

        {/* Currency */}
        <section className="space-y-2">
          <div className="flex items-center gap-2 text-sky-400 font-semibold text-xs uppercase tracking-wider"><Coins className="w-4 h-4" /> Currency</div>
          <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-3 text-sm space-y-1">
            <div><span className="font-bold">{data.currency.name}</span> <span className="text-slate-400">({data.currency.code}{data.currency.symbol ? `, ${data.currency.symbol}` : ''})</span></div>
            {data.id === 'usa'
              ? <div className="text-slate-300">The U.S. dollar is the base for the exchange rates in this app.</div>
              : <div className="text-slate-300">1 U.S. dollar = <span className="font-bold text-white">{data.currency.perUsd} {data.currency.code}</span> <span className="text-slate-400">({data.currency.rateDate})</span></div>}
          </div>
        </section>

        {/* Economy */}
        <section className="space-y-2">
          <div className="flex items-center gap-2 text-violet-400 font-semibold text-xs uppercase tracking-wider"><Globe2 className="w-4 h-4" /> Size of the economy</div>
          <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-3 text-sm space-y-2">
            <div>GDP in {data.gdp.year}: <span className="font-bold">{money(data.gdp.trillions)}</span></div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-28 flex-none leading-tight text-slate-300">{data.name}</span>
                <div className="flex-1 h-3 bg-slate-900 rounded"><div className="h-3 rounded bg-violet-500" style={{ width: bar(data.gdp.trillions) }} /></div>
              </div>
              {data.id !== 'usa' && (
                <div className="flex items-center gap-2">
                  <span className="w-28 flex-none leading-tight text-slate-300">United States</span>
                  <div className="flex-1 h-3 bg-slate-900 rounded"><div className="h-3 rounded bg-slate-500" style={{ width: bar(usGdp) }} /></div>
                </div>
              )}
            </div>
            {data.id !== 'usa' && <div className="text-xs text-slate-400">Compared with the United States ({money(usGdp)})</div>}
          </div>
        </section>

        {/* Fun fact */}
        <section className="bg-amber-900/30 border border-amber-700/50 p-4 rounded-xl">
          <h4 className="flex items-center gap-2 text-amber-300 font-bold text-sm mb-1"><Lightbulb className="w-4 h-4" /> Fun fact</h4>
          <p className="text-amber-50 text-sm leading-relaxed">{data.funFact}</p>
        </section>

        <p className="text-xs text-slate-400 leading-snug pb-1">Index levels and exchange rates change every trading day. The ones shown here are from the end of 2025. For learning only, not a recommendation.</p>
      </div>
    </div>
  );
};

export default InfoPanel;
