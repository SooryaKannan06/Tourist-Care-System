import React from 'react';
import { BellRing, ShieldCheck, MapPin } from 'lucide-react';

const AlertsView = () => {
  const allAlerts = [
    { id: 1, type: 'Geo-Fence Breach', desc: 'Tourist entered restricted zone', loc: 'Tawang, Arunachal Pradesh', time: '10:28 AM', severity: 'High' },
    { id: 2, type: 'Prolonged Inactivity', desc: 'No movement detected for 2+ hours', loc: 'Ziro Valley, Arunachal Pradesh', time: '10:15 AM', severity: 'Medium' },
    { id: 3, type: 'SOS Alert', desc: 'Panic button activated', loc: 'Cherrapunji, Meghalaya', time: '09:30 AM', severity: 'High' },
    { id: 4, type: 'Route Deviation', desc: 'Deviation from planned itinerary', loc: 'Kaziranga, Assam', time: '08:50 AM', severity: 'Low' },
    { id: 5, type: 'Device Offline', desc: 'Smart band connection lost', loc: 'Majuli, Assam', time: 'Yesterday', severity: 'Medium' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">All Alerts</h1>
        <p className="text-sm text-slate-500">Comprehensive list of all system alerts and notifications.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="space-y-4">
          {allAlerts.map(alert => (
            <div key={alert.id} className="p-4 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors flex items-start gap-4">
              <div className={`p-2 rounded-full bg-${alert.severity === 'High' ? 'red' : alert.severity === 'Medium' ? 'orange' : 'blue'}-50`}>
                <BellRing className={`w-5 h-5 text-${alert.severity === 'High' ? 'red' : alert.severity === 'Medium' ? 'orange' : 'blue'}-500`} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-bold text-slate-800">{alert.type}</h3>
                  <span className="text-xs text-slate-500">{alert.time}</span>
                </div>
                <p className="text-sm text-slate-600 mb-2">{alert.desc}</p>
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5" />
                  {alert.loc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AlertsView;
