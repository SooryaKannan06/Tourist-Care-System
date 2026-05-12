import React, { useState } from 'react';
import { ChevronRight, FileSearch, Calendar, Clock, MapPin, AlertCircle, Phone, Lock, Users, Shield, UserX, AlertTriangle, Briefcase, Car } from 'lucide-react';
import ActionModal from '../components/ActionModal';

const CreateEFIR = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', message: '' });
  const [formData, setFormData] = useState({
    incidentType: '',
    incidentDate: '',
    incidentTime: '',
    incidentLocation: '',
    incidentAddress: '',
    incidentDescription: '',
    complainantName: '',
    complainantContact: '',
    complainantEmail: '',
    complainantNationality: '',
    severity: 'Medium'
  });

  const handleAction = (title, message) => {
    setModalContent({ title, message });
    setIsModalOpen(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    const now = new Date();
    const newFIR = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      ...formData,
      status: 'draft',
      createdAt: now.toLocaleString('en-IN'),
      incidentDateTime: `${formData.incidentDate} ${formData.incidentTime}`
    };
    
    const storedFIRs = localStorage.getItem('createdFIRs');
    const firs = storedFIRs ? JSON.parse(storedFIRs) : [];
    firs.push(newFIR);
    localStorage.setItem('createdFIRs', JSON.stringify(firs));
    
    setFormData({
      incidentType: '',
      incidentDate: '',
      incidentTime: '',
      incidentLocation: '',
      incidentAddress: '',
      incidentDescription: '',
      complainantName: '',
      complainantContact: '',
      complainantEmail: '',
      complainantNationality: '',
      severity: 'Medium'
    });
    
    handleAction("Draft Saved", `Your e-FIR #${newFIR.id} has been saved as a draft. You can view it in View FIR section.`);
  };

  const handleCancel = () => {
    setFormData({
      incidentType: '',
      incidentDate: '',
      incidentTime: '',
      incidentLocation: '',
      incidentAddress: '',
      incidentDescription: '',
      complainantName: '',
      complainantContact: '',
      complainantEmail: '',
      complainantNationality: '',
      severity: 'Medium'
    });
    handleAction("Action Cancelled", "The current progress has been discarded.");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
        <span>Dashboard</span>
        <ChevronRight className="w-4 h-4" />
        <span>e-FIR</span>
        <ChevronRight className="w-4 h-4" />
        <span className="font-medium text-slate-800">Create e-FIR</span>
      </div>

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">e-FIR Registration</h1>
        <button onClick={() => handleAction("Helpline Calling", "Dialing e-FIR Helpline 112...")} className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50">
          <Phone className="w-4 h-4 text-blue-600" />
          e-FIR Helpline: 112
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Form Area */}
        <div className="flex-1 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            {/* Stepper */}
            <div className="flex items-center justify-between mb-8 relative">
              <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-slate-100 -z-10"></div>
              
              <div className="flex items-center gap-2 bg-white pr-4">
                <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">1</div>
                <span className="text-sm font-semibold text-blue-600">Incident Details</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-4">
                <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-xs font-bold">2</div>
                <span className="text-sm font-medium text-slate-500">Complainant Details</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-4">
                <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-xs font-bold">3</div>
                <span className="text-sm font-medium text-slate-500">Incident Information</span>
              </div>
              <div className="flex items-center gap-2 bg-white pl-4">
                <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-xs font-bold">4</div>
                <span className="text-sm font-medium text-slate-500">Review & Submit</span>
              </div>
            </div>

            <form className="space-y-8">
              {/* Type of Incident */}
              <div>
                <h3 className="font-bold text-slate-800 mb-1">1. Type of Incident / Offence</h3>
                <p className="text-sm text-slate-500 mb-4">Select the category that best describes the incident.</p>
                
                <div className="relative mb-4">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Briefcase className="h-4 w-4 text-blue-500" />
                  </div>
                  <select className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-700 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none appearance-none">
                    <option>Select incident category</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <ChevronRight className="h-4 w-4 text-slate-400 rotate-90" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div onClick={() => setFormData(prev => ({ ...prev, incidentType: 'Missing Person' }))} className="border border-yellow-200 bg-yellow-50/30 rounded-lg p-3 flex items-center gap-3 cursor-pointer hover:bg-yellow-50 transition-colors">
                    <div className="bg-yellow-100 p-2 rounded-md"><UserX className="w-5 h-5 text-yellow-600" /></div>
                    <div>
                      <p className="font-semibold text-sm text-slate-800">Missing Person</p>
                      <p className="text-xs text-slate-500">Report a missing person</p>
                    </div>
                  </div>
                  <div onClick={() => setFormData(prev => ({ ...prev, incidentType: 'Theft' }))} className="border border-red-200 bg-red-50/30 rounded-lg p-3 flex items-center gap-3 cursor-pointer hover:bg-red-50 transition-colors">
                    <div className="bg-red-100 p-2 rounded-md"><Lock className="w-5 h-5 text-red-600" /></div>
                    <div>
                      <p className="font-semibold text-sm text-slate-800">Theft</p>
                      <p className="text-xs text-slate-500">Theft of belongings</p>
                    </div>
                  </div>
                  <div onClick={() => setFormData(prev => ({ ...prev, incidentType: 'Assault / Harassment' }))} className="border border-rose-200 bg-rose-50/30 rounded-lg p-3 flex items-center gap-3 cursor-pointer hover:bg-rose-50 transition-colors">
                    <div className="bg-rose-100 p-2 rounded-md"><Shield className="w-5 h-5 text-rose-600" /></div>
                    <div>
                      <p className="font-semibold text-sm text-slate-800">Assault / Harassment</p>
                      <p className="text-xs text-slate-500">Physical or verbal assault</p>
                    </div>
                  </div>
                  <div onClick={() => setFormData(prev => ({ ...prev, incidentType: 'Fraud / Cheating' }))} className="border border-purple-200 bg-purple-50/30 rounded-lg p-3 flex items-center gap-3 cursor-pointer hover:bg-purple-50 transition-colors">
                    <div className="bg-purple-100 p-2 rounded-md"><Briefcase className="w-5 h-5 text-purple-600" /></div>
                    <div>
                      <p className="font-semibold text-sm text-slate-800">Fraud / Cheating</p>
                      <p className="text-xs text-slate-500">Online or offline fraud</p>
                    </div>
                  </div>
                  <div onClick={() => setFormData(prev => ({ ...prev, incidentType: 'Accident' }))} className="border border-blue-200 bg-blue-50/30 rounded-lg p-3 flex items-center gap-3 cursor-pointer hover:bg-blue-50 transition-colors">
                    <div className="bg-blue-100 p-2 rounded-md"><Car className="w-5 h-5 text-blue-600" /></div>
                    <div>
                      <p className="font-semibold text-sm text-slate-800">Accident</p>
                      <p className="text-xs text-slate-500">Road / Travel accident</p>
                    </div>
                  </div>
                  <div onClick={() => setFormData(prev => ({ ...prev, incidentType: 'Other Offence' }))} className="border border-emerald-200 bg-emerald-50/30 rounded-lg p-3 flex items-center gap-3 cursor-pointer hover:bg-emerald-50 transition-colors">
                    <div className="bg-emerald-100 p-2 rounded-md"><AlertTriangle className="w-5 h-5 text-emerald-600" /></div>
                    <div>
                      <p className="font-semibold text-sm text-slate-800">Other Offence</p>
                      <p className="text-xs text-slate-500">Any other offence</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Date, Time & Place */}
              <div>
                <h3 className="font-bold text-slate-800 mb-4">2. Date, Time & Place of Incident</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Date of Incident <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Calendar className="h-4 w-4 text-slate-400" />
                      </div>
                      <input type="date" name="incidentDate" value={formData.incidentDate} onChange={handleInputChange} className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Time of Incident <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Clock className="h-4 w-4 text-slate-400" />
                      </div>
                      <input type="time" name="incidentTime" value={formData.incidentTime} onChange={handleInputChange} className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Place of Incident <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MapPin className="h-4 w-4 text-blue-500" />
                      </div>
                      <input type="text" name="incidentLocation" value={formData.incidentLocation} onChange={handleInputChange} placeholder="Search or select location" className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Address Details <span className="text-red-500">*</span></label>
                  <textarea 
                    name="incidentAddress"
                    value={formData.incidentAddress}
                    onChange={handleInputChange}
                    rows="3" 
                    placeholder="Enter full address or landmark details" 
                    className="w-full p-3 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none resize-none"
                  ></textarea>
                  <div className="flex justify-end mt-1">
                    <span className="text-[10px] text-slate-400">{formData.incidentAddress.length}/250</span>
                  </div>
                </div>
              </div>

              {/* Brief Description */}
              <div>
                <h3 className="font-bold text-slate-800 mb-1">3. Brief Description of Incident <span className="text-red-500">*</span></h3>
                <p className="text-sm text-slate-500 mb-3">Provide a brief description of what happened.</p>
                <textarea 
                  name="incidentDescription"
                  value={formData.incidentDescription}
                  onChange={handleInputChange}
                  rows="5" 
                  placeholder="Write the incident in detail..." 
                  className="w-full p-3 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none resize-none"
                ></textarea>
                <div className="flex justify-end mt-1">
                  <span className="text-[10px] text-slate-400">{formData.incidentDescription.length}/2000</span>
                </div>
              </div>

              {/* Complainant Details */}
              <div>
                <h3 className="font-bold text-slate-800 mb-4">4. Complainant Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Users className="h-4 w-4 text-blue-500" />
                      </div>
                      <input type="text" name="complainantName" value={formData.complainantName} onChange={handleInputChange} placeholder="Enter your name" className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Contact Number <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Phone className="h-4 w-4 text-blue-500" />
                      </div>
                      <input type="tel" name="complainantContact" value={formData.complainantContact} onChange={handleInputChange} placeholder="Enter contact number" className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address <span className="text-red-500">*</span></label>
                    <input type="email" name="complainantEmail" value={formData.complainantEmail} onChange={handleInputChange} placeholder="Enter email address" className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Nationality <span className="text-red-500">*</span></label>
                    <input type="text" name="complainantNationality" value={formData.complainantNationality} onChange={handleInputChange} placeholder="Enter nationality" className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Severity Level <span className="text-red-500">*</span></label>
                  <select name="severity" value={formData.severity} onChange={handleInputChange} className="w-full px-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none">
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <button type="button" onClick={handleCancel} className="px-6 py-2.5 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors">
                  Cancel
                </button>
                <button type="button" onClick={handleSave} className="px-6 py-2.5 bg-[#0B1A3A] text-white font-medium rounded-lg hover:bg-[#152a5a] transition-colors">
                  Save & Continue
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-full lg:w-80 space-y-6">
          {/* Summary Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-800">e-FIR Summary</h3>
              <span className="px-2 py-1 bg-yellow-50 text-yellow-600 text-xs font-bold rounded">Draft</span>
            </div>
            
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="mt-0.5"><AlertTriangle className="w-4 h-4 text-blue-500" /></div>
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">Incident Type</p>
                  <p className="text-sm font-semibold text-slate-800">{formData.incidentType || '--'}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="mt-0.5"><Calendar className="w-4 h-4 text-emerald-500" /></div>
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">Date & Time</p>
                  <p className="text-sm font-semibold text-slate-800">{formData.incidentDate && formData.incidentTime ? `${formData.incidentDate} ${formData.incidentTime}` : '--'}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="mt-0.5"><MapPin className="w-4 h-4 text-purple-500" /></div>
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">Location</p>
                  <p className="text-sm font-semibold text-slate-800">{formData.incidentLocation || '--'}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="mt-0.5"><AlertCircle className="w-4 h-4 text-orange-500" /></div>
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">Severity</p>
                  <p className="text-sm font-semibold text-slate-800">{formData.severity}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Information Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-slate-800">Information</h3>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2 text-xs text-slate-600">
                <span className="text-blue-500 mt-0.5">✓</span>
                e-FIR can be filed for cognizable offences.
              </li>
              <li className="flex items-start gap-2 text-xs text-slate-600">
                <span className="text-blue-500 mt-0.5">✓</span>
                Please provide accurate information.
              </li>
              <li className="flex items-start gap-2 text-xs text-slate-600">
                <span className="text-blue-500 mt-0.5">✓</span>
                You will receive updates on your registered email/mobile.
              </li>
              <li className="flex items-start gap-2 text-xs text-slate-600">
                <span className="text-blue-500 mt-0.5">✓</span>
                All fields marked <span className="text-red-500">*</span> are mandatory.
              </li>
            </ul>
          </div>

          {/* Privacy Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-slate-800">Privacy & Security</h3>
            </div>
            <p className="text-xs text-slate-600 mb-3">
              Your information is encrypted and protected. We comply with all data protection laws.
            </p>
            <a href="#" onClick={(e) => { e.preventDefault(); handleAction("Privacy Policy", "Opening privacy policy document..."); }} className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
              View Privacy Policy <ChevronRight className="w-3 h-3" />
            </a>
          </div>

          {/* Help Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Phone className="w-5 h-5 text-purple-600" />
              <h3 className="font-bold text-slate-800">Need Help?</h3>
            </div>
            <p className="text-xs text-slate-600 mb-4">
              Our support team is here to help you.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => handleAction("Support Chat", "Connecting you to the next available agent...")} className="flex items-center justify-center gap-1.5 py-2 border border-slate-200 rounded text-xs font-semibold text-slate-700 hover:bg-slate-50">
                <Users className="w-3.5 h-3.5 text-emerald-500" />
                Chat with Support
              </button>
              <button onClick={() => handleAction("Helpline Calling", "Dialing emergency helpline 112...")} className="flex items-center justify-center gap-1.5 py-2 border border-slate-200 rounded text-xs font-semibold text-slate-700 hover:bg-slate-50">
                <Phone className="w-3.5 h-3.5 text-slate-500" />
                Call 112
              </button>
            </div>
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

export default CreateEFIR;
