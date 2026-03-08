import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import L from 'leaflet';
import { BoroughData } from '../types';

// Fix Leaflet default icon issue
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapProps {
  boroughs: BoroughData[];
  onBoroughClick: (borough: BoroughData) => void;
  selectedBorough: string | null;
}

const LONDON_CENTER: [number, number] = [51.5074, -0.1278];

const getColor = (score: number) => {
  if (score >= 80) return '#10b981'; // Green
  if (score >= 70) return '#f59e0b'; // Yellow
  return '#ef4444'; // Red
};

export default function Map({ boroughs, onBoroughClick, selectedBorough }: MapProps) {
  const [geoData, setGeoData] = useState<any>(null);

  useEffect(() => {
    fetch('https://raw.githubusercontent.com/martinjc/UK-GeoJSON/master/json/administrative/gb/london_boroughs.json')
      .then(res => res.json())
      .then(data => setGeoData(data));
  }, []);

  const onEachFeature = (feature: any, layer: L.Layer) => {
    const boroughName = feature.properties.name;
    const boroughData = boroughs.find(b => b.borough === boroughName);

    if (boroughData) {
      layer.on({
        click: () => onBoroughClick(boroughData),
        mouseover: (e) => {
          const l = e.target;
          l.setStyle({
            fillOpacity: 0.8,
            weight: 3,
            color: '#000'
          });
        },
        mouseout: (e) => {
          const l = e.target;
          l.setStyle({
            fillOpacity: 0.6,
            weight: 1,
            color: '#cbd5e1'
          });
        }
      });
    }
  };

  const style = (feature: any) => {
    const boroughName = feature.properties.name;
    const boroughData = boroughs.find(b => b.borough === boroughName);
    const isSelected = selectedBorough === boroughName;

    return {
      fillColor: boroughData ? getColor(boroughData.opportunity_score) : '#cbd5e1',
      weight: isSelected ? 3 : 1,
      opacity: 1,
      color: isSelected ? '#000' : '#cbd5e1',
      fillOpacity: 0.6,
    };
  };

  if (!geoData) return <div className="h-full w-full flex items-center justify-center bg-slate-100 rounded-xl">Loading Map...</div>;

  const tileUrl = "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png";

  return (
    <div className="h-full w-full relative">
      <MapContainer
        center={LONDON_CENTER}
        zoom={10}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          url={tileUrl}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        <GeoJSON
          data={geoData}
          style={style}
          onEachFeature={onEachFeature}
        />
      </MapContainer>
      
      <div className="absolute bottom-4 left-4 z-[1000] bg-white/90 p-3 rounded-lg border border-slate-200 backdrop-blur-sm shadow-lg transition-colors">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Opportunity Score</h4>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span className="text-xs text-slate-600">High (&gt;80)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
            <span className="text-xs text-slate-600">Medium (70-80)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-xs text-slate-600">Risk (&lt;70)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
