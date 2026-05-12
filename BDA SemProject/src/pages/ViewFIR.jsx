import React, { useState, useEffect } from 'react';
import { ChevronRight, FileSearch, Trash2, Eye } from 'lucide-react';

const ViewFIR = () => {
  const [firs, setFirs] = useState([]);
  const [selectedFIR, setSelectedFIR] = useState(null);

  useEffect(() => {
    const storedFIRs = localStorage.getItem('createdFIRs');
    if (storedFIRs) {
      setFirs(JSON.parse(storedFIRs));
    }
  }, []);

  const handleDeleteFIR = (id) => {
    const updatedFIRs = firs.filter(fir => fir.id !== id);
    setFirs(updatedFIRs);
    localStorage.setItem('createdFIRs', JSON.stringify(updatedFIRs));
    setSelectedFIR(null);
  };

  const handleViewFIR = (fir) => {
    setSelectedFIR(fir);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
        <span>Dashboard</span>
        <ChevronRight className="w-4 h-4" />
        <span className="font-medium text-slate-800">View FIR</span>
      </div>

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">View FIR</h1>
        <span className="text-sm text-slate-500">Total FIRs: {firs.length}</span>
      </div>

      {firs.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-12 text-center">
          <FileSearch className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-slate-800 mb-2">No FIRs Created</h2>
          <p className="text-slate-500 mb-6">No FIRs have been created yet. Create a new e-FIR to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* FIR List */}
          <div className="lg:col-span-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-slate-50 px-4 py-3 border-b border-slate-100">
              <h2 className="font-semibold text-slate-800 text-sm">FIR List</h2>
            </div>
            <div className="divide-y max-h-[600px] overflow-y-auto">
              {firs.map(fir => (
                <div key={fir.id} onClick={() => handleViewFIR(fir)} className={`p-4 cursor-pointer hover:bg-slate-50 transition-colors ${selectedFIR?.id === fir.id ? 'bg-blue-50 border-l-4 border-blue-600' : ''}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-slate-800 text-sm truncate">FIR #{fir.id}</p>
                      <p className="text-xs text-slate-500 mt-1">{fir.incidentType}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{fir.createdAt}</p>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${fir.status === 'submitted' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {fir.status === 'submitted' ? 'Submitted' : 'Draft'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FIR Details */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            {selectedFIR ? (
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-800">FIR #{selectedFIR.id}</h2>
                    <p className="text-sm text-slate-500 mt-1">Status: <span className={`font-semibold ${selectedFIR.status === 'submitted' ? 'text-green-600' : 'text-yellow-600'}`}>{selectedFIR.status === 'submitted' ? 'Submitted' : 'Draft'}</span></p>
                  </div>
                  <button onClick={() => handleDeleteFIR(selectedFIR.id)} className="flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                    <span className="text-sm">Delete</span>
                  </button>
                </div>

                <div className="border-t border-slate-100 pt-6">
                  <h3 className="font-semibold text-slate-800 mb-4">Incident Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-slate-50 rounded-lg p-4">
                      <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Type of Incident</p>
                      <p className="text-sm font-medium text-slate-800 mt-1">{selectedFIR.incidentType}</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Date & Time</p>
                      <p className="text-sm font-medium text-slate-800 mt-1">{selectedFIR.incidentDateTime}</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Location</p>
                      <p className="text-sm font-medium text-slate-800 mt-1">{selectedFIR.incidentLocation}</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Severity</p>
                      <p className={`text-sm font-medium mt-1 ${selectedFIR.severity === 'High' ? 'text-red-600' : selectedFIR.severity === 'Medium' ? 'text-orange-600' : 'text-blue-600'}`}>{selectedFIR.severity}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-6">
                  <h3 className="font-semibold text-slate-800 mb-4">Complainant Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-slate-50 rounded-lg p-4">
                      <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Name</p>
                      <p className="text-sm font-medium text-slate-800 mt-1">{selectedFIR.complainantName}</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Contact</p>
                      <p className="text-sm font-medium text-slate-800 mt-1">{selectedFIR.complainantContact}</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Email</p>
                      <p className="text-sm font-medium text-slate-800 mt-1">{selectedFIR.complainantEmail}</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Nationality</p>
                      <p className="text-sm font-medium text-slate-800 mt-1">{selectedFIR.complainantNationality}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-6">
                  <h3 className="font-semibold text-slate-800 mb-4">Incident Description</h3>
                  <div className="bg-slate-50 rounded-lg p-4">
                    <p className="text-sm text-slate-700 whitespace-pre-wrap">{selectedFIR.incidentDescription}</p>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-6 text-xs text-slate-400">
                  <p>Created on: {selectedFIR.createdAt}</p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-96">
                <Eye className="w-12 h-12 text-slate-300 mb-3" />
                <p className="text-slate-500">Select a FIR to view details</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewFIR;
