import React, { useState, useCallback, useEffect } from 'react';
import GlobeViewer from './components/GlobeViewer';
import InfoPanel from './components/InfoPanel';
import ControlBar, { norm } from './components/ControlBar';
import { GLOSSARY } from './constants';
import { PLACES } from './data/places';
import { Place, Region, IndexInfo } from './types';
import { HelpCircle, X } from 'lucide-react';

const US_GDP = PLACES.find(p => p.id === 'usa')!.gdp.trillions;

const App: React.FC = () => {
  const [selected, setSelected] = useState<Place | null>(null);
  const [activeRegion, setActiveRegion] = useState<Region | null>(null);
  const [isTouring, setIsTouring] = useState(false);
  const [showGlossary, setShowGlossary] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [startTab, setStartTab] = useState(0);
  const [openSeq, setOpenSeq] = useState(0);
  const [regionTick, setRegionTick] = useState(0);

  // Hide the first hint once the globe is touched, or after a few seconds
  useEffect(() => {
    const hide = () => setShowHint(false);
    const t = setTimeout(hide, 8000);
    window.addEventListener('pointerdown', hide, { once: true });
    return () => { clearTimeout(t); window.removeEventListener('pointerdown', hide); };
  }, []);

  // Clicking a dot during a tour shows that place; the tour itself also uses this
  const open = useCallback((p: Place, tab = 0) => { setStartTab(tab); setOpenSeq(n => n + 1); setSelected(p); }, []);
  const handlePick = useCallback((p: Place) => open(p), [open]);
  const handleManualPick = useCallback((p: Place) => { setIsTouring(false); open(p); }, [open]);

  const handleSearch = (id: string, term: string) => {
    const found = PLACES.find(d => d.id === id);
    if (found) {
      // Open the tab that best matches what was typed: index name first, then a company, then the exchange
      const t = norm(term).trimEnd();
      const pick = (f: (x: IndexInfo) => string[]) => found.indexes.findIndex(x => f(x).some(w => norm(w).includes(t)));
      let i = pick(x => [x.name, x.fullName]);
      if (i < 0) i = pick(x => x.members);
      if (i < 0) i = pick(x => [x.exchange]);
      setActiveRegion(null);
      setIsTouring(false);
      open(found, i > 0 ? i : 0);
    }
  };

  const handleRegion = (r: Region | null) => {
    setActiveRegion(r);
    setRegionTick(n => n + 1);
    setSelected(null);
    setIsTouring(false);
  };

  const toggleTour = () => {
    setSelected(null);
    setIsTouring(t => !t);
  };

  return (
    <div className="relative w-full h-[100dvh] bg-slate-950 overflow-hidden">
      <GlobeViewer
        data={PLACES}
        onCountryClick={handleManualPick}
        onTourStep={handlePick}
        selectedId={selected?.id || null}
        activeRegion={activeRegion}
        isTouring={isTouring}
        regionTick={regionTick}
      />

      {/* Brand */}
      <div className="absolute top-3 left-3 z-20 pointer-events-none flex flex-col items-start">
        <img src="/teenvestor-logo.png" alt="TeenVestor" className="h-9 sm:h-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" />
        <h1 className="text-white text-base sm:text-lg font-bold mt-1 drop-shadow-md">Indexes Around the World</h1>
      </div>

      <InfoPanel
        key={openSeq}
        data={selected}
        startTab={startTab}
        usGdp={US_GDP}
        isTouring={isTouring}
        onStopTour={() => setIsTouring(false)}
        onUserInteract={() => setIsTouring(false)}
        onClose={() => { setSelected(null); setIsTouring(false); }}
      />

      <ControlBar
        onSearch={handleSearch}
        onFilterRegion={handleRegion}
        activeRegion={activeRegion}
        isTouring={isTouring}
        onToggleTour={toggleTour}
        places={PLACES}
        hideOnPhone={!!selected}
      />

      {/* Key terms */}
      <div className={`absolute top-3 right-3 z-20 ${selected ? 'hidden' : ''}`}>
        <button
          onClick={() => setShowGlossary(s => !s)}
          className="flex items-center gap-1.5 bg-slate-800/85 hover:bg-blue-600 text-white text-sm font-semibold px-3 py-2 rounded-full shadow-lg border border-slate-600 transition-colors"
          aria-expanded={showGlossary}
        >
          <HelpCircle className="w-4 h-4" /> Key terms
        </button>
        {showGlossary && (
          <div className="absolute top-12 right-0 w-[min(20rem,calc(100vw-1.5rem))] bg-slate-900/95 border border-slate-600 rounded-xl p-4 shadow-2xl text-white backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-blue-300 text-lg">Key terms</h3>
              <button onClick={() => setShowGlossary(false)} aria-label="Close key terms" className="p-1 hover:bg-slate-700 rounded-full"><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-3 max-h-[60vh] overflow-y-auto custom-scrollbar pr-1">
              {GLOSSARY.map(g => (
                <div key={g.term}>
                  <p className="text-sm font-bold text-slate-200">{g.term}</p>
                  <p className="text-sm text-slate-400 leading-snug">{g.definition}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* First hint */}
      {showHint && !selected && !isTouring && !activeRegion && !showGlossary && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none z-10">
          <div className="bg-black/45 backdrop-blur-sm px-5 py-3 rounded-2xl border border-white/10">
            <p className="text-white text-base font-light">Drag to spin the globe</p>
            <p className="text-blue-300 font-bold mt-0.5">Tap or click a dot to explore</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
