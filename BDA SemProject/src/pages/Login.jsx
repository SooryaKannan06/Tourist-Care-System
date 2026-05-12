import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, MapPin, BellRing, Lock, EyeOff, Globe, Smartphone, Fingerprint } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('authority');

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  const languages = ['English', 'हिंदी', 'বাংলা', 'मराठी', 'தமிழ்', 'తెలుగు', 'ಕನ್ನಡ', 'ગુજરાતી'];

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[800px]">
      {/* Left Side - Visual & Info */}
      <div className="w-full md:w-1/2 relative p-10 flex flex-col justify-between">
        {/* Placeholder background image instead of an actual image */}
        <div className="absolute inset-0 bg-slate-800">
          <img 
            src="https://images.unsplash.com/photo-1506905925246-21f4c31100f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Mountain landscape" 
            className="w-full h-full object-cover opacity-60 mix-blend-overlay"
          />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-16">
            <ShieldCheck className="text-white w-10 h-10" />
            <div>
              <h1 className="font-bold text-2xl text-white leading-tight">SmartTourist</h1>
              <p className="text-[10px] text-slate-300 uppercase tracking-wider">Safe Journeys, Secure Memories</p>
            </div>
          </div>

          <h2 className="text-5xl font-bold text-white mb-4 leading-tight">
            Your Safety,<br/>Our Priority
          </h2>
          <p className="text-lg text-slate-200 mb-12 max-w-md">
            Smart monitoring, instant alerts, and secure identity for a worry-free journey.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-auto mb-8 bg-slate-900/40 backdrop-blur-md p-6 rounded-2xl border border-white/10">
            <div className="text-center">
              <div className="bg-emerald-500 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="text-white w-6 h-6" />
              </div>
              <h3 className="text-white font-semibold text-sm mb-1">Secure Digital ID</h3>
              <p className="text-slate-300 text-xs">Blockchain-based identity for tourists</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-500 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <MapPin className="text-white w-6 h-6" />
              </div>
              <h3 className="text-white font-semibold text-sm mb-1">Real-time Monitoring</h3>
              <p className="text-slate-300 text-xs">AI-powered alerts and geo-fencing</p>
            </div>
            <div className="text-center">
              <div className="bg-red-500 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <BellRing className="text-white w-6 h-6" />
              </div>
              <h3 className="text-white font-semibold text-sm mb-1">Instant Help</h3>
              <p className="text-slate-300 text-xs">Panic button & live location sharing</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-500 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <Lock className="text-white w-6 h-6" />
              </div>
              <h3 className="text-white font-semibold text-sm mb-1">Privacy First</h3>
              <p className="text-slate-300 text-xs">Your data is encrypted and always protected</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 bg-white/95 backdrop-blur rounded-2xl p-4">
          <p className="text-sm font-semibold text-slate-700 mb-3">Available in 10+ Languages</p>
          <div className="flex flex-wrap gap-2">
            {languages.map((lang, index) => (
              <button key={index} className={`px-3 py-1.5 rounded border text-sm font-medium ${index === 0 ? 'border-blue-600 text-blue-600 bg-blue-50' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                {lang}
              </button>
            ))}
            <button className="px-3 py-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium">
              +
            </button>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full md:w-1/2 p-10 lg:p-16 flex flex-col bg-white">
        <div className="flex justify-end mb-16">
          <button className="flex items-center gap-2 border border-slate-200 rounded-lg px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            <Globe className="w-4 h-4 text-slate-400" />
            English
          </button>
        </div>

        <div className="max-w-md w-full mx-auto flex-1">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#0B1A3A] mb-2">Welcome Back!</h2>
            <p className="text-slate-500">Login to continue your safe journey</p>
          </div>

          {/* Tabs */}
          <div className="flex p-1 bg-slate-100 rounded-lg mb-8">
            <button 
              className={`flex-1 py-2.5 text-sm font-semibold rounded-md transition-colors ${activeTab === 'tourist' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              onClick={() => setActiveTab('tourist')}
            >
              Tourist / User
            </button>
            <button 
              className={`flex-1 py-2.5 text-sm font-semibold rounded-md transition-colors ${activeTab === 'authority' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              onClick={() => setActiveTab('authority')}
            >
              Authority Login
            </button>
          </div>

          <form onSubmit={handleLogin}>
            <div className="space-y-5 mb-6">
              <div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Smartphone className="h-5 w-5 text-slate-400" />
                  </div>
                  <input 
                    type="text" 
                    placeholder="Email ID / Mobile Number" 
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>
              
              <div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input 
                    type="password" 
                    placeholder="Password" 
                    className="w-full pl-10 pr-10 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer">
                    <EyeOff className="h-5 w-5 text-slate-400 hover:text-slate-600" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-8">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-600 w-4 h-4" />
                <span className="text-sm text-slate-600">Remember Me</span>
              </label>
              <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-700">Forgot Password?</a>
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#0B1A3A] text-white py-3.5 rounded-lg font-semibold text-lg hover:bg-[#152a5a] transition-colors shadow-lg shadow-blue-900/20"
            >
              Login
            </button>
          </form>

          <div className="mt-8 mb-6 flex items-center">
            <div className="flex-1 border-t border-slate-200"></div>
            <span className="px-4 text-sm text-slate-500 bg-white">or continue with</span>
            <div className="flex-1 border-t border-slate-200"></div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <button className="flex items-center justify-center gap-2 py-2.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
              <span className="text-sm font-medium text-slate-700">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-2.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
              <Smartphone className="w-5 h-5 text-slate-700" />
              <span className="text-sm font-medium text-slate-700">Phone</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-2.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
              <Fingerprint className="w-5 h-5 text-orange-600" />
              <span className="text-sm font-medium text-slate-700">Aadhaar</span>
            </button>
          </div>

          <p className="text-center text-sm text-slate-600">
            New here? <a href="#" className="text-blue-600 font-semibold hover:underline">Create an Account</a>
          </p>
        </div>

        <div className="mt-auto flex items-center gap-3 justify-center text-slate-500 bg-emerald-50 text-emerald-700 p-3 rounded-lg border border-emerald-100">
          <ShieldCheck className="w-5 h-5" />
          <div className="text-sm">
            <span className="font-semibold">Your safety. Your privacy. Our commitment.</span>
            <p className="text-xs mt-0.5 opacity-90">End-to-end encrypted & secure</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
