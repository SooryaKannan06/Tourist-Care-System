import React from 'react';
import { ArrowUpRight, AlertTriangle, Users } from 'lucide-react';

const InsightsView = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">AI Insights</h1>
        <p className="text-sm text-slate-500">Detailed AI-generated insights and predictive analytics.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4">
        <div className="flex items-start gap-4 p-4 rounded-lg bg-emerald-50/50 border border-emerald-100/50">
          <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
            <ArrowUpRight className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">High footfall expected</h3>
            <p className="text-sm text-slate-600 mt-1">Tawang & Ziro Valley during long weekend. Recommend deploying additional personnel to these sectors.</p>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 rounded-lg bg-yellow-50/50 border border-yellow-100/50">
          <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">Increased risk detected</h3>
            <p className="text-sm text-slate-600 mt-1">In 3 border districts due to heavy rainfall warnings. Geo-fencing parameters have been dynamically adjusted.</p>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 rounded-lg bg-purple-50/50 border border-purple-100/50">
          <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800">Unusual inactivity patterns</h3>
            <p className="text-sm text-slate-600 mt-1">Detected in 2 tourist groups near Jaintia Hills. Potential network blackout zone identified.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightsView;
