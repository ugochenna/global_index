import React, { useState } from 'react';
import { Search, Globe, Play, Square } from 'lucide-react';
import { Region, Place } from '../types';

interface ControlBarProps {
  onSearch: (id: string, term: string) => void;
  onFilterRegion: (region: Region | null) => void;
  activeRegion: Region | null;
  isTouring: boolean;
  onToggleTour: () => void;
  places: Place[];
  hideOnPhone: boolean;
}

// Lower-case and drop accents, so "Sao Paulo" finds "São Paulo"
export const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Match at the start of a word, so "UK" does not match "Suzuki"
export const norm = (s: string) => ' ' + fold(s).replace(/[^a-z0-9&]+/g, ' ');

const matches = (p: Place, term: string) => {
  const t = norm(term).trimEnd();
  const words = [p.name, p.currency.name, p.currency.code, ...(p.aliases || []),
    ...p.indexes.flatMap(i => [i.name, i.fullName, i.exchange, ...i.members])];
  return words.some(w => norm(w).includes(t));
};

const ControlBar: React.FC<ControlBarProps> = ({ onSearch, onFilterRegion, activeRegion, isTouring, onToggleTour, places, hideOnPhone }) => {
  const [term, setTerm] = useState('');
  const [results, setResults] = useState<Place[]>([]);
  const [noResults, setNoResults] = useState(false);
  const typed = term.trim().length > 1;

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setTerm(v);
    setNoResults(false);
    setResults(v.trim().length > 1 ? places.filter(p => matches(p, v.trim())) : []);
  };

  const choose = (id: string) => {
    onSearch(id, term.trim());
    setTerm('');
    setResults([]);
    setNoResults(false);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    const found = results.length ? results : (term.trim().length > 1 ? places.filter(p => matches(p, term.trim())) : []);
    if (found.length) choose(found[0].id);
    else setNoResults(true);
  };

  return (
    <div className={`absolute bottom-4 left-0 right-0 ${results.length > 0 || typed ? 'z-40' : 'z-20'} flex-col items-center gap-3 px-3 pointer-events-none ${hideOnPhone ? 'hidden sm:flex [@media(max-height:500px)]:hidden' : 'flex'}`}>
      {/* Search */}
      <div className="relative w-full max-w-md pointer-events-auto">
        <input
          type="text"
          aria-label="Search for a country or index"
          placeholder="Search a country, index or company..."
          value={term}
          onChange={onChange}
          onKeyDown={onKeyDown}
          className={`w-full pl-10 pr-4 py-3 bg-slate-900/90 backdrop-blur-md border rounded-full text-white placeholder-slate-400 focus:outline-none focus:ring-2 shadow-xl transition-colors ${
            noResults ? 'border-red-500 ring-2 ring-red-500/50 placeholder-red-300' : 'border-slate-600 focus:ring-blue-500'
          }`}
        />
        <Search className={`absolute left-3 top-3.5 w-5 h-5 ${noResults ? 'text-red-400' : 'text-slate-400'}`} />
        {typed && results.length === 0 && (
          <div className="absolute bottom-14 left-0 right-0 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-200 shadow-xl">
            No match. Try a country like Japan or an index like Nikkei 225.
          </div>
        )}
        {results.length > 0 && (
          <div className="absolute bottom-14 left-0 right-0 bg-slate-800 border border-slate-700 rounded-xl shadow-xl overflow-hidden max-h-56 overflow-y-auto">
            {results.map(p => (
              <button key={p.id} onClick={() => choose(p.id)} className="w-full text-left px-4 py-2.5 text-white hover:bg-slate-700 flex items-center gap-2 border-b border-slate-700/50 last:border-0">
                <span aria-hidden="true">{p.flag}</span>
                <span className="font-medium">{p.name}</span>
                <span className="text-xs text-slate-400 ml-auto text-right">{p.indexes.map(i => i.name).join(', ')}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Tour and regions */}
      <div className="w-full max-w-3xl flex items-center gap-2 pointer-events-auto bg-slate-900/85 backdrop-blur-md p-2 rounded-2xl border border-slate-700/60 shadow-2xl">
        <button
          onClick={onToggleTour}
          className={`flex-none flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
            isTouring ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-white hover:bg-emerald-400'
          }`}
        >
          {isTouring ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
          {isTouring ? 'Stop tour' : 'Tour'}
        </button>
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar min-w-0">
          <button
            onClick={() => onFilterRegion(null)}
            className={`flex-none px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap flex items-center gap-1 transition-colors ${
              activeRegion === null ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Globe className="w-3 h-3" /> All
          </button>
          {Object.values(Region).map(r => (
            <button
              key={r}
              onClick={() => onFilterRegion(r)}
              className={`flex-none px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                activeRegion === r ? 'bg-slate-700 text-white border border-slate-500' : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ControlBar;
