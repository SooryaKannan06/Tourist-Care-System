import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Users, ShieldCheck, BellRing, AlertTriangle, FileBadge, ArrowUpRight, ArrowDownRight, MapPin, Map as MapIcon, ChevronRight, Download, Megaphone, FileSearch, Search, UserPlus } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import ActionModal from '../components/ActionModal';

// Fix for default Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom DivIcons for clusters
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

const Dashboard = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', message: '' });
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const handleAction = (title, message) => {
    setModalContent({ title, message });
    setIsModalOpen(true);
  };

  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [selectedState, setSelectedState] = useState('All States');
  const [selectedDistrict, setSelectedDistrict] = useState('All Districts');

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

  const visibleMarkers = markerData.filter(marker => (
    (selectedRegion === 'All Regions' || marker.region === selectedRegion) &&
    (selectedState === 'All States' || marker.state === selectedState) &&
    (selectedDistrict === 'All Districts' || marker.district === selectedDistrict)
  ));

  const availableStates = stateOptions.filter(item => selectedRegion === 'All Regions' || item.region === selectedRegion).map(item => item.state);
  const availableDistricts = selectedState === 'All States' ? ['All Districts'] : districtOptions[selectedState] || ['All Districts'];

  const handleRegionChange = (event) => {
    setSelectedRegion(event.target.value);
    setSelectedState('All States');
    setSelectedDistrict('All Districts');
  };

  const handleStateChange = (event) => {
    setSelectedState(event.target.value);
    setSelectedDistrict('All Districts');
  };

  const handleDistrictChange = (event) => {
    setSelectedDistrict(event.target.value);
  };

  const exportRows = [
    ['Report', 'Live Tourist Map'],
    ['Region', selectedRegion],
    ['State', selectedState],
    ['District', selectedDistrict],
    ['Generated On', new Date().toLocaleString()],
    [],
    ['State', 'District', 'Region', 'Density Category', 'Count'],
    ...visibleMarkers.map(marker => [marker.state, marker.district, marker.region, marker.category, marker.count]),
  ];

  const handleExportReport = () => {
    const csvContent = exportRows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute('download', `live-tourist-map-report-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    handleAction('Export Report', 'Current report has been downloaded.');
  };

  const pieData = [
    { name: 'Excellent', value: 62, color: '#22c55e' },
    { name: 'Good', value: 25, color: '#3b82f6' },
    { name: 'Average', value: 8, color: '#f59e0b' },
    { name: 'Poor', value: 5, color: '#ef4444' },
  ];

  const recentAlerts = [
    { id: 2, type: 'Prolonged Inactivity', desc: 'No movement detected for 2+ hours', loc: 'Ziro Valley, Arunachal Pradesh', time: '10:15 AM', severity: 'Medium' },
    { id: 3, type: 'SOS Alert', desc: 'Panic button activated', loc: 'Cherrapunji, Meghalaya', time: '09:30 AM', severity: 'High' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-sm text-slate-500">Real-time overview of tourist safety across all regions</p>
        </div>
        <div className="flex items-center gap-3 border border-slate-200 bg-white rounded-lg px-4 py-2 shadow-sm text-sm font-medium text-slate-700">
          <span>{currentTime.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
          <span className="text-slate-300">|</span>
          <span>{currentTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {[
          { title: 'Total Tourists', value: '12,457', icon: Users, trend: 'up', trendVal: '12.6%', color: 'blue' },
          { title: 'Safe & Active', value: '11,231', icon: ShieldCheck, sub: '90.2%', color: 'emerald' },
          { title: 'Active Alerts', value: '18', icon: BellRing, trend: 'down', trendVal: '8.3%', color: 'orange' },
          { title: 'High Risk Zones', value: '7', icon: AlertTriangle, sub: 'Across 4 Districts', color: 'red' },
          { title: 'Digital IDs Issued', value: '15,893', icon: FileBadge, trend: 'up', trendVal: '15.4%', color: 'purple' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-start justify-between mb-2">
              <div className={`p-2 rounded-lg bg-${stat.color}-50 text-${stat.color}-600`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 mb-1">{stat.title}</p>
              <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
              <div className="flex items-center gap-1 mt-1">
                {stat.trend === 'up' && <ArrowUpRight className="w-3 h-3 text-emerald-500" />}
                {stat.trend === 'down' && <ArrowDownRight className="w-3 h-3 text-emerald-500" />}
                {stat.trendVal && <span className="text-xs font-medium text-emerald-600">{stat.trendVal} vs yesterday</span>}
                {stat.sub && <span className={`text-xs font-medium ${stat.color === 'emerald' ? 'text-emerald-600' : 'text-red-500'}`}>{stat.sub}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Map */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-bold text-slate-800 flex items-center gap-2">
              Live Tourist Map
            </h2>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-medium border border-emerald-100">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Live
              </div>
            </div>
          </div>
          <div className="p-4 flex flex-col sm:flex-row gap-2 border-b border-slate-50">
            <select value={selectedRegion} onChange={handleRegionChange} className="bg-slate-50 border border-slate-200 text-sm rounded-md px-3 py-1.5 text-slate-700 outline-none">
              <option>All Regions</option>
              <option>North</option>
              <option>South</option>
              <option>East</option>
              <option>West</option>
              <option>Northeast</option>
            </select>
            <select value={selectedState} onChange={handleStateChange} className="bg-slate-50 border border-slate-200 text-sm rounded-md px-3 py-1.5 text-slate-700 outline-none">
              {availableStates.map((state) => (
                <option key={state}>{state}</option>
              ))}
            </select>
            <select value={selectedDistrict} onChange={handleDistrictChange} className="bg-slate-50 border border-slate-200 text-sm rounded-md px-3 py-1.5 text-slate-700 outline-none">
              {availableDistricts.map((district) => (
                <option key={district}>{district}</option>
              ))}
            </select>
          </div>
          <div className="flex-1 bg-slate-100 relative min-h-[350px] overflow-hidden rounded-b-xl border-t border-slate-100 z-0">
             <MapContainer key={`${selectedRegion}-${selectedState}-${selectedDistrict}`} center={visibleMarkers.length ? visibleMarkers[0].coords : [22.3511, 78.6677]} zoom={6} scrollWheelZoom={false} className="w-full h-full absolute inset-0 z-0">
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

             {/* Legend */}
             <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur rounded-lg p-3 shadow-sm border border-slate-200 text-xs z-10">
               <p className="font-semibold text-slate-700 mb-2">Tourist Density</p>
               <div className="space-y-1.5">
                 <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>High</div>
                 <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>Medium</div>
                 <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>Low</div>
                 <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>Very Low</div>
               </div>
             </div>
          </div>
        </div>

        {/* Recent Alerts */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-bold text-slate-800">Recent Alerts</h2>
            <Link to="/alerts" className="text-sm text-blue-600 font-medium hover:underline">View All</Link>
          </div>
          <div className="flex-1 overflow-auto p-2">
            {recentAlerts.map(alert => (
              <div key={alert.id} className="p-3 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors rounded-lg group">
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 p-1.5 rounded-full bg-${alert.severity === 'High' ? 'red' : alert.severity === 'Medium' ? 'orange' : 'blue'}-50`}>
                    <BellRing className={`w-4 h-4 text-${alert.severity === 'High' ? 'red' : alert.severity === 'Medium' ? 'orange' : 'blue'}-500`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <p className="text-sm font-semibold text-slate-800 truncate">{alert.type}</p>
                      <span className="text-[10px] text-slate-400 whitespace-nowrap">{alert.time}</span>
                    </div>
                    <p className="text-xs text-slate-500 mb-1.5">{alert.desc}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[10px] text-slate-400">
                        <MapPin className="w-3 h-3" />
                        <span className="truncate">{alert.loc}</span>
                      </div>
                      <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded text-${alert.severity === 'High' ? 'red' : alert.severity === 'Medium' ? 'orange' : 'blue'}-600 bg-${alert.severity === 'High' ? 'red' : alert.severity === 'Medium' ? 'orange' : 'blue'}-50 border border-${alert.severity === 'High' ? 'red' : alert.severity === 'Medium' ? 'orange' : 'blue'}-100`}>
                        {alert.severity}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Safety Score Overview */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-800">Tourist Safety Score</h2>
            <Link to="/safety-report" className="text-sm text-blue-600 font-medium hover:underline">View Report</Link>
          </div>
          <div className="flex items-center gap-6 flex-1">
            <div className="relative w-32 h-32">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    innerRadius={45}
                    outerRadius={60}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold text-slate-800">8.6</span>
                <span className="text-[10px] text-slate-400">/10</span>
              </div>
            </div>
            <div className="flex-1 space-y-2">
              {pieData.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></span>
                    <span className="text-slate-600 font-medium">{item.name}</span>
                  </div>
                  <span className="text-slate-800 font-semibold">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-800">AI Insights</h2>
            <Link to="/insights" className="text-sm text-blue-600 font-medium hover:underline">View All</Link>
          </div>
          <div className="space-y-3 flex-1">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-emerald-50/50 border border-emerald-100/50">
              <div className="p-1.5 bg-emerald-100 rounded-md text-emerald-600 mt-0.5">
                <ArrowUpRight className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">High footfall expected</p>
                <p className="text-xs text-slate-500 mt-0.5">Tawang & Ziro Valley during long weekend.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-yellow-50/50 border border-yellow-100/50">
              <div className="p-1.5 bg-yellow-100 rounded-md text-yellow-600 mt-0.5">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">Increased risk detected</p>
                <p className="text-xs text-slate-500 mt-0.5">In 3 border districts due to weather conditions.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-purple-50/50 border border-purple-100/50">
              <div className="p-1.5 bg-purple-100 rounded-md text-purple-600 mt-0.5">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">Unusual inactivity patterns</p>
                <p className="text-xs text-slate-500 mt-0.5">Detected in 2 tourist groups near Jaintia Hills.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 flex flex-col">
          <h2 className="font-bold text-slate-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3 flex-1">
            <button onClick={() => navigate('/quick-actions/issue-id')} className="flex flex-col items-center justify-center p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors gap-2 group">
              <UserPlus className="w-5 h-5 text-blue-500 group-hover:text-blue-600" />
              <span className="text-xs font-semibold text-slate-700">View Digital ID</span>
            </button>
            <button onClick={() => navigate('/quick-actions/send-alert')} className="flex flex-col items-center justify-center p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors gap-2 group">
              <Megaphone className="w-5 h-5 text-orange-500 group-hover:text-orange-600" />
              <span className="text-xs font-semibold text-slate-700">See Alerts</span>
            </button>
            <button onClick={() => navigate('/quick-actions/heat-map')} className="flex flex-col items-center justify-center p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors gap-2 group">
              <MapIcon className="w-5 h-5 text-emerald-500 group-hover:text-emerald-600" />
              <span className="text-xs font-semibold text-slate-700">View Heat Map</span>
            </button>
            <button onClick={() => navigate('/e-fir/create')} className="flex flex-col items-center justify-center p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors gap-2 group">
              <FileSearch className="w-5 h-5 text-purple-500 group-hover:text-purple-600" />
              <span className="text-xs font-semibold text-slate-700">View FIR</span>
            </button>
            <button onClick={() => navigate('/quick-actions/tourist-search')} className="flex flex-col items-center justify-center p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors gap-2 group">
              <Search className="w-5 h-5 text-indigo-500 group-hover:text-indigo-600" />
              <span className="text-xs font-semibold text-slate-700">Tourist Search</span>
            </button>
            <button onClick={handleExportReport} className="flex flex-col items-center justify-center p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors gap-2 group">
              <Download className="w-5 h-5 text-slate-500 group-hover:text-slate-600" />
              <span className="text-xs font-semibold text-slate-700">Export Report</span>
            </button>
          </div>
        </div>
      </div>
      
      <ActionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={modalContent.title} 
        message={modalContent.message} 
      />
    </div>
  );
};

export default Dashboard;
