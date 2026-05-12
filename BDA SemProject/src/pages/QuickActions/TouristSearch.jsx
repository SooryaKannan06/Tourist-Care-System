import React, { useMemo, useState } from 'react';

const sampleTourists = [
  { id: 1, name: 'Aarav Sharma', mobile: '9876543210', country: 'France', status: 'Active' },
  { id: 2, name: 'Niya Patel', mobile: '9123456780', country: 'United Kingdom', status: 'Checked In' },
  { id: 3, name: 'Rohan Menon', mobile: '9988776655', country: 'United States', status: 'At Risk' },
  { id: 4, name: 'Priya Iyer', mobile: '9012345678', country: 'Australia', status: 'Active' },
  { id: 5, name: 'Aditya Kumar', mobile: '9898989898', country: 'Brazil', status: 'Active' },
  { id: 6, name: 'Meera Reddy', mobile: '9765432109', country: 'Italy', status: 'Checked In' },
  { id: 7, name: 'Karan Singh', mobile: '9654321098', country: 'Japan', status: 'Active' },
  { id: 8, name: 'Isha Das', mobile: '9543210987', country: 'Spain', status: 'Inactive' },
  { id: 9, name: 'Vikram Nair', mobile: '9432109876', country: 'Canada', status: 'Active' },
  { id: 10, name: 'Sana Chopra', mobile: '9321098765', country: 'Germany', status: 'Checked In' },
  { id: 11, name: 'Riya Joshi', mobile: '9210987654', country: 'Netherlands', status: 'Active' },
  { id: 12, name: 'Arjun Verma', mobile: '9109876543', country: 'Switzerland', status: 'At Risk' },
  { id: 13, name: 'Sahil Gupta', mobile: '9890123456', country: 'Sweden', status: 'Checked In' },
  { id: 14, name: 'Ananya Mukherjee', mobile: '9789012345', country: 'Norway', status: 'Active' },
  { id: 15, name: 'Dev Kapoor', mobile: '9678901234', country: 'Belgium', status: 'Active' },
  { id: 16, name: 'Lina Thakur', mobile: '9567890123', country: 'Austria', status: 'Inactive' },
  { id: 17, name: 'Raj Bose', mobile: '9456789012', country: 'Portugal', status: 'Active' },
  { id: 18, name: 'Khushi Mishra', mobile: '9345678901', country: 'Greece', status: 'At Risk' },
  { id: 19, name: 'Kavya Chatterjee', mobile: '9234567890', country: 'Poland', status: 'Checked In' },
  { id: 20, name: 'Sameer Nambiar', mobile: '9123456789', country: 'Czech Republic', status: 'Active' },
];

const TouristSearch = () => {
  const [query, setQuery] = useState('');

  const filteredTourists = useMemo(() => {
    const search = query.trim().toLowerCase();
    if (!search) return sampleTourists;
    return sampleTourists.filter(tourist =>
      tourist.name.toLowerCase().includes(search) ||
      tourist.mobile.includes(search) ||
      tourist.country.toLowerCase().includes(search)
    );
  }, [query]);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Tourist Tracking</h1>
          <p className="text-sm text-slate-500">Search by name, mobile number, or country to find a tourist.</p>
        </div>
        <div className="w-full sm:w-72">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, mobile, or country"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-slate-600 uppercase text-xs tracking-wide">
            <tr>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Mobile</th>
              <th className="px-4 py-3 text-left">Country</th>
              <th className="px-4 py-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {filteredTourists.map(tourist => (
              <tr key={tourist.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-4 font-medium text-slate-800">{tourist.name}</td>
                <td className="px-4 py-4 text-slate-600">{tourist.mobile}</td>
                <td className="px-4 py-4 text-slate-600">{tourist.country}</td>
                <td className="px-4 py-4">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${tourist.status === 'At Risk' ? 'bg-rose-100 text-rose-700' : tourist.status === 'Inactive' ? 'bg-slate-100 text-slate-700' : 'bg-emerald-100 text-emerald-700'}`}>
                    {tourist.status}
                  </span>
                </td>
              </tr>
            ))}
            {filteredTourists.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-slate-500">No tourists found for this search.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TouristSearch;
