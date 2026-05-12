import React, { useState } from 'react';
import { 
  Search, Filter, Plus, Shield, MapPin, BellRing, UserCircle, 
  Lock, Camera, FileText, Eye, Edit, MoreVertical, ChevronLeft, ChevronRight, Users
} from 'lucide-react';
import ActionModal from '../components/ActionModal';

const Policies = () => {
  const [activeTab, setActiveTab] = useState('All Policies');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', message: '' });

  const handleAction = (title, message) => {
    setModalContent({ title, message });
    setIsModalOpen(true);
  };

  const policies = [
    {
      id: 1,
      title: 'Tourist Safety & Security Policy',
      desc: 'Guidelines to ensure the safety and security of all tourists during their visit.',
      icon: Shield,
      iconColor: 'blue',
      category: 'Safety',
      appliesTo: 'All Tourists',
      status: 'Active',
      updated: '20 May 2025',
      author: 'Admin User'
    },
    {
      id: 2,
      title: 'Geo-Fencing & Restricted Areas Policy',
      desc: 'Rules and regulations for restricted areas and geo-fencing alerts.',
      icon: MapPin,
      iconColor: 'emerald',
      category: 'Access Control',
      appliesTo: 'All Tourists',
      status: 'Active',
      updated: '18 May 2025',
      author: 'Admin User'
    },
    {
      id: 3,
      title: 'Incident Response & Panic Alert Policy',
      desc: 'Procedures for handling panic alerts and emergency response.',
      icon: BellRing,
      iconColor: 'orange',
      category: 'Incident Management',
      appliesTo: 'All Users',
      status: 'Active',
      updated: '15 May 2025',
      author: 'Admin User'
    },
    {
      id: 4,
      title: 'Digital ID Issuance & Verification Policy',
      desc: 'Policy for digital ID creation, verification and blockchain record management.',
      icon: UserCircle,
      iconColor: 'purple',
      category: 'Digital Identity',
      appliesTo: 'All Tourists',
      status: 'Active',
      updated: '10 May 2025',
      author: 'Admin User'
    },
    {
      id: 5,
      title: 'Data Privacy & Protection Policy',
      desc: 'Policy for handling tourist data with privacy and in compliance with laws.',
      icon: Lock,
      iconColor: 'emerald',
      category: 'Privacy',
      appliesTo: 'All Users',
      status: 'Active',
      updated: '05 May 2025',
      author: 'Admin User'
    },
    {
      id: 6,
      title: 'IoT Device Usage Policy',
      desc: 'Guidelines for usage of smart bands, tags and other IoT devices.',
      icon: Camera,
      iconColor: 'rose',
      category: 'IoT & Devices',
      appliesTo: 'Registered Tourists',
      status: 'Draft',
      updated: '02 May 2025',
      author: 'Admin User'
    },
    {
      id: 7,
      title: 'Tourist Conduct & Responsibility Policy',
      desc: 'Code of conduct and responsibilities of tourists during their stay.',
      icon: FileText,
      iconColor: 'yellow',
      category: 'General',
      appliesTo: 'All Tourists',
      status: 'Active',
      updated: '28 Apr 2025',
      author: 'Admin User'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <FileText className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Policies</h1>
            <p className="text-sm text-slate-500">Manage and view all system policies and guidelines</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Tabs and Add Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-4 border-b border-slate-200 gap-4">
          <div className="flex items-center gap-6 w-full sm:w-auto">
            {['All Policies', 'Active', 'Archived'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-sm font-medium pb-4 -mb-4 border-b-2 transition-colors ${
                  activeTab === tab 
                    ? 'border-blue-600 text-blue-600' 
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <button onClick={() => handleAction("Add New Policy", "Opening policy creation form...")} className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
            <Plus className="w-4 h-4" />
            Add New Policy
          </button>
        </div>

        {/* Filters */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-[200px] relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input 
              type="text" 
              placeholder="Search policies by title or keyword..." 
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none bg-white"
            />
          </div>
          
          <div className="w-full sm:w-auto flex items-center gap-3">
            <div className="flex flex-col">
              <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-0.5">Category</label>
              <select className="border border-slate-200 rounded-lg text-sm px-3 py-2 bg-white outline-none focus:ring-2 focus:ring-blue-600 text-slate-700">
                <option>All Categories</option>
              </select>
            </div>
            <div className="flex flex-col">
              <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-0.5">Status</label>
              <select className="border border-slate-200 rounded-lg text-sm px-3 py-2 bg-white outline-none focus:ring-2 focus:ring-blue-600 text-slate-700">
                <option>All Status</option>
              </select>
            </div>
            <div className="flex flex-col">
              <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-0.5">Sort by</label>
              <select className="border border-slate-200 rounded-lg text-sm px-3 py-2 bg-white outline-none focus:ring-2 focus:ring-blue-600 text-slate-700">
                <option>Latest First</option>
              </select>
            </div>
            <button onClick={() => handleAction("Filters Applied", "Table data has been updated based on your filters.")} className="mt-4 flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors shadow-sm h-10">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Policy Title</th>
                <th className="py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Category</th>
                <th className="py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Applies To</th>
                <th className="py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Last Updated</th>
                <th className="py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {policies.map((policy) => (
                <tr key={policy.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="py-3 px-4">
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 p-2 rounded-lg bg-${policy.iconColor}-50 border border-${policy.iconColor}-100`}>
                        <policy.icon className={`w-5 h-5 text-${policy.iconColor}-600`} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{policy.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5 max-w-md truncate">{policy.desc}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`text-xs font-medium px-2 py-1 rounded border ${
                      policy.category === 'Safety' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                      policy.category === 'Access Control' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                      policy.category === 'Incident Management' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                      policy.category === 'Digital Identity' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                      policy.category === 'Privacy' ? 'bg-teal-50 text-teal-700 border-teal-200' :
                      policy.category === 'IoT & Devices' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                      'bg-yellow-50 text-yellow-700 border-yellow-200'
                    }`}>
                      {policy.category}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5 text-sm text-slate-600">
                      <Users className="w-4 h-4 text-slate-400" />
                      {policy.appliesTo}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${policy.status === 'Active' ? 'bg-emerald-500' : 'bg-blue-500'}`}></span>
                      <span className={`text-xs font-medium ${policy.status === 'Active' ? 'text-emerald-700' : 'text-blue-700'}`}>{policy.status}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <p className="text-sm text-slate-800 font-medium">{policy.updated}</p>
                    <p className="text-xs text-slate-500">By {policy.author}</p>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleAction("View Policy", `Viewing details for ${policy.title}`)} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors" title="View">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleAction("Edit Policy", `Opening editor for ${policy.title}`)} className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors" title="Edit">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-slate-200 flex items-center justify-between">
          <p className="text-sm text-slate-500">Showing <span className="font-medium text-slate-700">1</span> to <span className="font-medium text-slate-700">7</span> of <span className="font-medium text-slate-700">24</span> policies</p>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <button className="p-1.5 border border-slate-200 rounded text-slate-400 hover:bg-slate-50 disabled:opacity-50" disabled>
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 flex items-center justify-center border border-blue-600 bg-blue-50 text-blue-600 text-sm font-medium rounded">1</button>
              <button onClick={() => handleAction("Page Change", "Loading next page...")} className="w-8 h-8 flex items-center justify-center border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium rounded transition-colors">2</button>
              <button onClick={() => handleAction("Page Change", "Loading page 3...")} className="w-8 h-8 flex items-center justify-center border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium rounded transition-colors">3</button>
              <button onClick={() => handleAction("Page Change", "Loading next page...")} className="p-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-50 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            
            <select className="border border-slate-200 rounded text-sm px-2 py-1.5 text-slate-600 outline-none bg-white">
              <option>10 / page</option>
              <option>20 / page</option>
              <option>50 / page</option>
            </select>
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

export default Policies;
