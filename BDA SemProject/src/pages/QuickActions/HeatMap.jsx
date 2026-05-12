import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const createClusterIcon = (count, color) => {
  return L.divIcon({
    html: `<div style="background-color: ${color}20; border-radius: 50%; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; animation: pulse 2s infinite;">
             <div style="background-color: ${color}; color: white; border-radius: 50%; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: bold; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.2);">
               ${count}
             </div>
           </div>`,
    className: '',
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });
};

const stateOptions = [
  { state: 'All States', region: 'All Regions' },
  { state: 'Tamil Nadu', region: 'South' },
  { state: 'Kerala', region: 'South' },
  { state: 'Karnataka', region: 'South' },
  { state: 'Maharashtra', region: 'West' },
  { state: 'Gujarat', region: 'West' },
  { state: 'West Bengal', region: 'East' },
  { state: 'Odisha', region: 'East' },
  { state: 'Assam', region: 'Northeast' },
  { state: 'Arunachal Pradesh', region: 'Northeast' },
  { state: 'Rajasthan', region: 'North' },
  { state: 'Himachal Pradesh', region: 'North' },
];

const districtOptions = {
  'Tamil Nadu': ['All Districts', 'Chennai', 'Coimbatore', 'Madurai'],
  Kerala: ['All Districts', 'Thiruvananthapuram', 'Kochi', 'Kozhikode'],
  Karnataka: ['All Districts', 'Bengaluru Urban', 'Mysuru', 'Mangalore'],
  Maharashtra: ['All Districts', 'Mumbai', 'Pune', 'Nagpur'],
  Gujarat: ['All Districts', 'Ahmedabad', 'Surat', 'Vadodara'],
  'West Bengal': ['All Districts', 'Darjeeling', 'Kolkata', 'Durgapur'],
  Odisha: ['All Districts', 'Bhubaneswar', 'Puri', 'Cuttack'],
  Assam: ['All Districts', 'Guwahati', 'Sivasagar', 'Dibrugarh'],
  'Arunachal Pradesh': ['All Districts', 'Itanagar', 'Tawang', 'Ziro'],
  Rajasthan: ['All Districts', 'Jaipur', 'Udaipur', 'Jaisalmer'],
  'Himachal Pradesh': ['All Districts', 'Shimla', 'Manali', 'Dharamshala'],
};

const markerData = [
  { region: 'South', state: 'Tamil Nadu', district: 'Chennai', coords: [13.0827, 80.2707], category: 'High', count: 310, popup: 'Chennai - High Density' },
  { region: 'South', state: 'Tamil Nadu', district: 'Madurai', coords: [9.9252, 78.1198], category: 'Medium', count: 134, popup: 'Madurai - Medium Density' },
  { region: 'South', state: 'Kerala', district: 'Thiruvananthapuram', coords: [8.5241, 76.9366], category: 'Medium', count: 178, popup: 'Thiruvananthapuram - Medium Density' },
  { region: 'South', state: 'Kerala', district: 'Kochi', coords: [9.9312, 76.2673], category: 'Medium', count: 152, popup: 'Kochi - Medium Density' },
  { region: 'South', state: 'Karnataka', district: 'Bengaluru Urban', coords: [12.9716, 77.5946], category: 'High', count: 288, popup: 'Bengaluru - High Density' },
  { region: 'West', state: 'Maharashtra', district: 'Mumbai', coords: [19.076, 72.8777], category: 'High', count: 374, popup: 'Mumbai - High Density' },
  { region: 'East', state: 'West Bengal', district: 'Darjeeling', coords: [27.036, 88.2627], category: 'Medium', count: 145, popup: 'Darjeeling - Medium Density' },
  { region: 'Northeast', state: 'Assam', district: 'Guwahati', coords: [26.1445, 91.7362], category: 'Medium', count: 94, popup: 'Guwahati - Medium Density' },
  { region: 'Northeast', state: 'Arunachal Pradesh', district: 'Itanagar', coords: [27.0844, 93.6053], category: 'Low', count: 63, popup: 'Itanagar - Low Density' },
  { region: 'East', state: 'Odisha', district: 'Bhubaneswar', coords: [20.2961, 85.8245], category: 'Average', count: 76, popup: 'Bhubaneswar - Moderate Density' },
  { region: 'North', state: 'Rajasthan', district: 'Jaipur', coords: [26.9124, 75.7873], category: 'Average', count: 82, popup: 'Jaipur - Moderate Density' },
  { region: 'North', state: 'Himachal Pradesh', district: 'Shimla', coords: [31.1048, 77.1734], category: 'Low', count: 41, popup: 'Shimla - Low Density' },
];

const HeatMap = () => {
  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [selectedState, setSelectedState] = useState('All States');
  const [selectedDistrict, setSelectedDistrict] = useState('All Districts');

  const visibleMarkers = markerData.filter(marker => (
    (selectedRegion === 'All Regions' || marker.region === selectedRegion) &&
    (selectedState === 'All States' || marker.state === selectedState) &&
    (selectedDistrict === 'All Districts' || marker.district === selectedDistrict)
  ));

  const availableStates = stateOptions.filter(item => selectedRegion === 'All Regions' || item.region === selectedRegion).map(item => item.state);
  const availableDistricts = selectedState === 'All States' ? ['All Districts'] : districtOptions[selectedState] || ['All Districts'];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Live Map</h1>
            <p className="text-sm text-slate-500">Same live tourist map as shown on the dashboard.</p>
          </div>
        </div>
        <div className="p-4 flex flex-col sm:flex-row gap-2 border-b border-slate-100 mb-4">
          <select value={selectedRegion} onChange={(e) => { setSelectedRegion(e.target.value); setSelectedState('All States'); setSelectedDistrict('All Districts'); }} className="bg-slate-50 border border-slate-200 text-sm rounded-md px-3 py-2 text-slate-700 outline-none">
            <option>All Regions</option>
            <option>North</option>
            <option>South</option>
            <option>East</option>
            <option>West</option>
            <option>Northeast</option>
          </select>
          <select value={selectedState} onChange={(e) => { setSelectedState(e.target.value); setSelectedDistrict('All Districts'); }} className="bg-slate-50 border border-slate-200 text-sm rounded-md px-3 py-2 text-slate-700 outline-none">
            {availableStates.map(state => <option key={state}>{state}</option>)}
          </select>
          <select value={selectedDistrict} onChange={(e) => setSelectedDistrict(e.target.value)} className="bg-slate-50 border border-slate-200 text-sm rounded-md px-3 py-2 text-slate-700 outline-none">
            {availableDistricts.map(district => <option key={district}>{district}</option>)}
          </select>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-slate-100 min-h-[520px]">
          <MapContainer key={`${selectedRegion}-${selectedState}-${selectedDistrict}`} center={visibleMarkers.length ? visibleMarkers[0].coords : [22.3511, 78.6677]} zoom={6} scrollWheelZoom={false} className="w-full h-[520px]">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {visibleMarkers.map((marker, index) => (
              <Marker key={`${marker.state}-${marker.district}-${index}`} position={marker.coords} icon={createClusterIcon(marker.count, marker.category === 'High' ? '#ef4444' : marker.category === 'Medium' ? '#f97316' : marker.category === 'Low' ? '#10b981' : '#3b82f6')}>
                <Popup>{marker.popup}</Popup>
              </Marker>
            ))}
          </MapContainer>
          <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur rounded-xl p-4 shadow-sm border border-slate-200 text-xs z-10">
            <p className="font-semibold text-slate-700 mb-2">Tourist Density</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>High</div>
              <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>Medium</div>
              <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>Low</div>
              <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>Very Low</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeatMap;
