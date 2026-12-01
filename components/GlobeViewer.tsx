import React, { useRef, useEffect, useState, useMemo } from 'react';
import Globe, { GlobeMethods } from 'react-globe.gl';
import { Place, Region } from '../types';
import { REGION_COLORS, REGION_VIEW } from '../constants';

interface GlobeViewerProps {
  data: Place[];
  onCountryClick: (data: Place) => void;
  onTourStep: (data: Place) => void;
  selectedId: string | null;
  activeRegion: Region | null;
  isTouring: boolean;
  regionTick: number;
}

const rgba = (hex: string, a: number) =>
  `rgba(${parseInt(hex.slice(1, 3), 16)}, ${parseInt(hex.slice(3, 5), 16)}, ${parseInt(hex.slice(5, 7), 16)}, ${a})`;

const GlobeViewer: React.FC<GlobeViewerProps> = ({ data, onCountryClick, onTourStep, selectedId, activeRegion, isTouring, regionTick }) => {
  const globeEl = useRef<GlobeMethods | undefined>(undefined);
  const last = useRef<Place | null>(null);
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  const narrow = size.width < 640;

  useEffect(() => {
    const onResize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const visible = useMemo(() => (activeRegion ? data.filter(d => d.region === activeRegion) : data), [data, activeRegion]);

  // Start a little farther out on phones so the whole globe fits
  useEffect(() => {
    globeEl.current?.pointOfView({ lat: 20, lng: 10, altitude: narrow ? 2.9 : 2.3 }, 0);
  }, [narrow]);

  // Turn to a region when its button is pressed
  useEffect(() => {
    if (!activeRegion || !globeEl.current) return;
    const v = REGION_VIEW[activeRegion];
    globeEl.current.pointOfView({ lat: v.lat, lng: v.lng, altitude: narrow ? 2.6 : 2.0 }, 1000);
  }, [activeRegion, narrow, regionTick]);

  // Fly to the selected place
  useEffect(() => {
    if (!globeEl.current) return;
    if (!selectedId) {
      // On phones the view was tilted to sit above the panel; tilt back when it closes
      if (narrow && last.current) {
        const v = activeRegion ? REGION_VIEW[activeRegion] : last.current;
        globeEl.current.pointOfView({ lat: v.lat, lng: v.lng, altitude: activeRegion ? 2.6 : 2.9 }, 800);
        last.current = null;
      }
      return;
    }
    const p = data.find(d => d.id === selectedId);
    last.current = p || null;
    if (p) globeEl.current.pointOfView({ lat: narrow ? p.lat - 45 : p.lat, lng: narrow ? p.lng : p.lng + (size.width < 1100 ? 32 : 18), altitude: narrow ? 1.8 : 1.7 }, 1000);
  }, [selectedId, data, narrow, size.width, activeRegion]);

  // Tour: visit each visible place in turn
  useEffect(() => {
    if (!isTouring || !globeEl.current) return;
    let i = 0;
    const step = () => {
      if (!visible.length) return;
      if (i >= visible.length) i = 0;
      onTourStep(visible[i]);
      i++;
    };
    step();
    const t = setInterval(step, 9000);
    return () => clearInterval(t);
  }, [isTouring, visible, onTourStep]);

  // Spin slowly when nothing is selected
  useEffect(() => {
    const c = globeEl.current?.controls();
    if (c) {
      c.autoRotate = !selectedId && !isTouring && !activeRegion;
      c.autoRotateSpeed = 0.5;
    }
  }, [selectedId, isTouring, activeRegion]);

  return (
    <div className="cursor-move">
      <Globe
        ref={globeEl}
        width={size.width}
        height={size.height}
        globeImageUrl="/img/earth-blue-marble.jpg"
        backgroundImageUrl="/img/night-sky.jpg"
        atmosphereColor="#3b82f6"
        atmosphereAltitude={0.15}
        labelsData={visible}
        labelLat={d => { const p = d as Place; const r = p.id === selectedId ? 1.1 : narrow ? 0.9 : 0.6; return p.lat - r - 0.4; }}
        labelLng={d => (d as Place).lng}
        labelText={d => (d as Place).name}
        labelSize={d => ((d as Place).id === selectedId ? (narrow ? 1.1 : 1.4) : narrow ? 0.85 : activeRegion ? 0.9 : 0.7)}
        labelDotRadius={0}
        labelColor={d => ((d as Place).id === selectedId ? '#ffffff' : 'rgba(255,255,255,0.88)')}
        labelResolution={3}
        labelAltitude={0.012}
        onLabelClick={d => onCountryClick(d as Place)}
        pointsData={visible}
        pointLat={d => (d as Place).lat}
        pointLng={d => (d as Place).lng}
        pointColor={d => ((d as Place).id === selectedId ? '#ffffff' : REGION_COLORS[(d as Place).region])}
        pointRadius={d => ((d as Place).id === selectedId ? 1.1 : narrow ? 0.9 : 0.6)}
        pointAltitude={0.01}
        onPointClick={d => onCountryClick(d as Place)}
        ringsData={visible}
        ringColor={d => (t: number) => rgba(REGION_COLORS[(d as Place).region], 1 - t)}
        ringMaxRadius={d => ((d as Place).id === selectedId ? 8 : 3)}
        ringPropagationSpeed={2}
        ringRepeatPeriod={1000}
      />
    </div>
  );
};

export default GlobeViewer;
