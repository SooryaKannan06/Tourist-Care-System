import React, { useState } from 'react';
import { ChevronRight, UploadCloud, Calendar, MapPin, Target, AlertCircle, Phone, Users, Shield, Map as MapIcon } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import ActionModal from '../components/ActionModal';

const RaiseComplaint = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', message: '' });

  const handleAction = (title, message) => {
    setModalContent({ title, message });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleAction("Complaint Submitted", "Your complaint has been registered successfully. A tracking ID has been sent to your registered contact.");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
        <span>Dashboard</span>
        <ChevronRight className="w-4 h-4" />
        <span className="font-medium text-slate-800">Raise Complaint</span>
      </div>

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Raise a Complaint</h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Form Area */}
        <div className="flex-1 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-800 mb-2">Complaint Details</h2>
            <p className="text-sm text-slate-500 mb-6">Please provide accurate details to help us resolve your issue faster.</p>

            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">1. Complaint Category <span className="text-red-500">*</span></label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Target className="h-4 w-4 text-blue-500" />
                  </div>
                  <select className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-700 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none appearance-none bg-white" required>
                    <option value="">Select a category</option>
                    <option value="theft">Theft</option>
                    <option value="harassment">Harassment</option>
                    <option value="fraud">Fraud</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <ChevronRight className="h-4 w-4 text-slate-400 rotate-90" />
                  </div>
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">2. Complaint Title <span className="text-red-500">*</span></label>
                <input 
                  type="text" 
                  required
                  placeholder="Enter a short title for your complaint" 
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">3. Description <span className="text-red-500">*</span></label>
                <textarea 
                  rows="4" 
                  required
                  placeholder="Provide detailed information about the issue..." 
                  className="w-full p-3 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none resize-none"
                ></textarea>
              </div>

              {/* Date & Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">4. Incident Date & Time <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Calendar className="h-4 w-4 text-slate-400" />
                    </div>
                    <input required type="text" placeholder="Select date & time" className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">5. Incident Location <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <MapPin className="h-4 w-4 text-blue-500" />
                    </div>
                    <input required type="text" placeholder="Search or select location" className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none" />
                  </div>
                </div>
              </div>

              {/* Upload Section */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">6. Upload Photos / Videos / Documents (Optional)</label>
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 border-2 border-dashed border-slate-300 rounded-xl p-6 flex flex-col items-center justify-center text-center bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => handleAction("File Upload", "Opening file dialog...")}>
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-3">
                      <UploadCloud className="w-6 h-6 text-blue-600" />
                    </div>
                    <p className="text-sm text-slate-600 mb-1">Drag & drop files here or <span className="text-blue-600 font-semibold hover:underline">click to browse</span></p>
                    <p className="text-xs text-slate-400">JPG, PNG, MP4, PDF up to 10MB each (Max 5 files)</p>
                  </div>
                  <div className="w-full md:w-64 bg-slate-50 rounded-xl p-4 border border-slate-200">
                    <h4 className="text-xs font-semibold text-slate-700 mb-2">Tips:</h4>
                    <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4">
                      <li>Upload clear images or videos</li>
                      <li>Include screenshots if available</li>
                      <li>Supported formats: JPG, PNG, MP4, PDF</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Witness */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">7. Add Witness / Other Involved (Optional)</label>
                <div className="flex gap-3">
                  <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Users className="h-4 w-4 text-slate-400" />
                    </div>
                    <input type="text" placeholder="Enter name, phone number or email" className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none" />
                  </div>
                  <button type="button" onClick={() => handleAction("Add Witness", "New witness field added.")} className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shrink-0">
                    + Add More
                  </button>
                </div>
              </div>

              {/* Confirmation */}
              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="mt-0.5">
                    <input required type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600 cursor-pointer" />
                  </div>
                  <span className="text-sm text-slate-700 group-hover:text-slate-900 transition-colors">
                    I confirm that the information provided is true and correct.
                  </span>
                </label>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                <button type="button" onClick={() => handleAction("Action Cancelled", "Your changes have been discarded.")} className="px-6 py-2.5 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors">
                  Cancel
                </button>
                <button type="submit" className="px-6 py-2.5 bg-[#0B1A3A] text-white font-medium rounded-lg hover:bg-[#152a5a] transition-colors shadow-md">
                  Submit Complaint
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-full lg:w-[350px] space-y-6">
          {/* Location Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-800">Your Current Location</h3>
              <button onClick={() => handleAction("Location Updated", "We have updated your current location via GPS.")} className="flex items-center gap-1.5 px-2 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-xs font-semibold hover:bg-emerald-100 transition-colors">
                <Target className="w-3.5 h-3.5" />
                Use Current Location
              </button>
            </div>
            <div className="h-48 bg-slate-100 relative z-0">
              <MapContainer center={[27.3389, 88.6065]} zoom={13} scrollWheelZoom={false} className="w-full h-full">
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[27.3389, 88.6065]}>
                  <Popup>Current Location</Popup>
                </Marker>
              </MapContainer>
            </div>
            <div className="p-4 flex items-start gap-3 bg-white">
              <MapPin className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-slate-800 mb-0.5">MG Road, Gangtok, Sikkim 737101</p>
                <p className="text-xs text-slate-500">Lat: 27.3389° N, Long: 88.6065° E</p>
              </div>
              <button onClick={() => handleAction("Location Updated", "Location centered on map.")} className="ml-auto p-1.5 text-slate-400 hover:bg-slate-100 rounded-md transition-colors">
                <Target className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Important Information Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-slate-800">Important Information</h3>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-xs text-slate-600">
                <span className="text-emerald-500 mt-0.5">✓</span>
                For emergency situations, use the Panic Button for immediate help.
              </li>
              <li className="flex items-start gap-2 text-xs text-slate-600">
                <span className="text-emerald-500 mt-0.5">✓</span>
                For missing person cases, visit your nearest police station for E-FIR.
              </li>
              <li className="flex items-start gap-2 text-xs text-slate-600">
                <span className="text-emerald-500 mt-0.5">✓</span>
                You will receive updates on your registered mobile number or email.
              </li>
              <li className="flex items-start gap-2 text-xs text-slate-600">
                <span className="text-emerald-500 mt-0.5">✓</span>
                Your identity will remain confidential.
              </li>
            </ul>
          </div>

          {/* Help Card */}
          <div className="bg-emerald-50/50 rounded-xl border border-emerald-100 p-5">
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-white p-1.5 rounded-md border border-emerald-200">
                <Phone className="w-4 h-4 text-emerald-600" />
              </div>
              <h3 className="font-bold text-slate-800">Need Help?</h3>
            </div>
            <p className="text-xs text-slate-600 mb-4">
              If you need assistance while raising a complaint, our support team is here to help.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => handleAction("Support Chat", "Connecting you to the next available agent...")} className="flex items-center justify-center gap-1.5 py-2.5 bg-white border border-emerald-200 rounded-lg text-xs font-semibold text-emerald-700 hover:bg-emerald-50 transition-colors shadow-sm">
                <Users className="w-3.5 h-3.5" />
                Chat with Support
              </button>
              <button onClick={() => handleAction("Helpline Calling", "Dialing emergency helpline 112...")} className="flex items-center justify-center gap-1.5 py-2.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
                <Phone className="w-3.5 h-3.5" />
                Call Helpline: 112
              </button>
            </div>
          </div>

          {/* Privacy Card */}
          <div className="bg-slate-50/50 rounded-xl border border-slate-200 p-5">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-slate-500" />
              <h3 className="font-semibold text-slate-700 text-sm">Privacy & Security</h3>
            </div>
            <p className="text-xs text-slate-500 mb-3 leading-relaxed">
              Your data is encrypted and protected. We comply with all data protection laws.
            </p>
            <a href="#" onClick={(e) => { e.preventDefault(); handleAction("Privacy Policy", "Opening privacy policy document..."); }} className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
              View Privacy Policy <ChevronRight className="w-3 h-3" />
            </a>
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

export default RaiseComplaint;
