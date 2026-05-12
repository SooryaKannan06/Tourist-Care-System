import React, { useState } from 'react';

const firstNames = ['Aarav', 'Niya', 'Rohan', 'Priya', 'Aditya', 'Meera', 'Karan', 'Isha', 'Vikram', 'Sana', 'Riya', 'Arjun', 'Sahil', 'Ananya', 'Dev', 'Lina', 'Raj', 'Khushi', 'Kavya', 'Sameer'];
const lastNames = ['Sharma', 'Patel', 'Menon', 'Iyer', 'Kumar', 'Reddy', 'Singh', 'Das', 'Nair', 'Nambiar', 'Chopra', 'Joshi', 'Verma', 'Gupta', 'Mukherjee', 'Kapoor', 'Thakur', 'Bose', 'Mishra', 'Chatterjee'];
const origins = ['Paris', 'London', 'New York', 'Sydney', 'Rio de Janeiro', 'Rome', 'Beijing', 'Cairo', 'Cusco', 'Toronto', 'Tokyo', 'Barcelona', 'Siem Reap', 'Bangkok', 'Dubai', 'Lisbon', 'Pisa', 'Athens', 'Amsterdam', 'Berlin'];
const visitingPlaces = ['Taj Mahal, Agra', 'Hawa Mahal, Jaipur', 'Backwaters, Kerala', 'Gateway of India, Mumbai', 'Jama Masjid, Delhi', 'Varanasi Ghats, Uttar Pradesh', 'Mysore Palace, Mysore', 'Charminar, Hyderabad', 'Khajuraho Temples, Madhya Pradesh', 'Ajanta & Ellora Caves, Maharashtra', 'Hampi Ruins, Karnataka', 'Meenakshi Temple, Madurai', 'Darjeeling Tea Gardens, West Bengal', 'Jaipur City Palace, Jaipur', 'Kumbhalgarh Fort, Rajasthan', 'Goa Beaches, Goa', 'Kodaikanal Lake, Tamil Nadu', 'Munnar Tea Plantations, Kerala', 'Udaipur Lake Palace, Rajasthan', 'Shimla Ridge, Himachal Pradesh'];
const countries = ['France', 'United Kingdom', 'United States', 'Australia', 'Brazil', 'Italy', 'China', 'Egypt', 'Peru', 'Canada', 'Japan', 'Spain', 'Cambodia', 'Thailand', 'United Arab Emirates'];

const sampleTourists = Array.from({ length: 120 }, (_, index) => {
  const firstName = firstNames[index % firstNames.length];
  const lastName = lastNames[(index + 3) % lastNames.length];
  const origin = origins[index % origins.length];
  const visitingPlace = visitingPlaces[index % visitingPlaces.length];
  const country = countries[index % countries.length];
  return {
    id: index + 1,
    name: `${firstName} ${lastName}`,
    origin,
    visitingPlace,
    country,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
    phone: `+91 9${String(100000000 + index).slice(1)}`,
    status: index % 3 === 0 ? 'Logged In' : index % 3 === 1 ? 'Active' : 'Checked In',
  };
});

const IssueID = () => {
  const [selectedTourist, setSelectedTourist] = useState(sampleTourists[0]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="mb-5">
          <h1 className="text-2xl font-bold text-slate-800">Digital IDs - Logged In Tourists</h1>
          <p className="text-sm text-slate-500">Select a tourist to view their registered email and contact details.</p>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-[1.7fr_1fr] gap-6">
          <div className="overflow-hidden rounded-3xl border border-slate-100">
            <div className="bg-slate-50 px-4 py-3 text-xs uppercase tracking-wide text-slate-500 font-semibold">Tourist list</div>
            <div className="max-h-[600px] overflow-y-auto">
              <table className="min-w-full text-left text-sm text-slate-700">
                <thead className="bg-white sticky top-0 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">From</th>
                    <th className="px-4 py-3">Country</th>
                  </tr>
                </thead>
                <tbody>
                  {sampleTourists.map(tourist => (
                    <tr key={tourist.id} onClick={() => setSelectedTourist(tourist)} className={`cursor-pointer border-b border-slate-100 hover:bg-slate-50 ${selectedTourist?.id === tourist.id ? 'bg-blue-50' : ''}`}>
                      <td className="px-4 py-3 text-xs font-semibold text-slate-600">{tourist.id}</td>
                      <td className="px-4 py-3 font-medium text-slate-800">{tourist.name}</td>
                      <td className="px-4 py-3 text-slate-600">{tourist.origin}</td>
                      <td className="px-4 py-3 text-slate-600">{tourist.country}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="bg-slate-50 rounded-3xl border border-slate-100 p-6 flex flex-col gap-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">Selected Tourist</h2>
              <p className="text-sm text-slate-500">Click any row to view contact details.</p>
            </div>
            {selectedTourist ? (
              <div className="space-y-4">
                <div className="rounded-3xl bg-white p-4 border border-slate-200 shadow-sm">
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Name</p>
                  <p className="text-lg font-semibold text-slate-800">{selectedTourist.name}</p>
                </div>
                <div className="rounded-3xl bg-white p-4 border border-slate-200 shadow-sm">
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Origin</p>
                  <p className="text-lg font-semibold text-slate-800">{selectedTourist.origin}, {selectedTourist.country}</p>
                </div>
                <div className="rounded-3xl bg-white p-4 border border-slate-200 shadow-sm">
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Visiting Place</p>
                  <p className="text-lg font-semibold text-slate-800">{selectedTourist.visitingPlace}</p>
                </div>
                <div className="rounded-3xl bg-white p-4 border border-slate-200 shadow-sm">
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Email</p>
                  <p className="text-lg font-semibold text-slate-800">{selectedTourist.email}</p>
                </div>
                <div className="rounded-3xl bg-white p-4 border border-slate-200 shadow-sm">
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Contact</p>
                  <p className="text-lg font-semibold text-slate-800">{selectedTourist.phone}</p>
                </div>
                <div className="rounded-3xl bg-white p-4 border border-slate-200 shadow-sm">
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Status</p>
                  <p className="text-lg font-semibold text-slate-800">{selectedTourist.status}</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-500">Select a tourist to view details.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IssueID;
