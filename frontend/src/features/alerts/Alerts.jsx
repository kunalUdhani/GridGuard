import React from 'react';
import { Search, Filter, Download } from 'lucide-react';

const alertData = [
  { id: 'ALT-2401', transformer: 'TRF-2401', area: 'Sector 12, Zone A', risk: 'HIGH', loss: '45.2 kW', status: 'Active', time: '2026-04-18 14:35' },
  { id: 'ALT-2402', transformer: 'TRF-1823', area: 'Sector 8, Zone C', risk: 'MEDIUM', loss: '28.7 kW', status: 'Active', time: '2026-04-18 14:10' },
  { id: 'ALT-2403', transformer: 'TRF-3156', area: 'Sector 5, Zone B', risk: 'HIGH', loss: '52.1 kW', status: 'Active', time: '2026-04-18 13:25' },
  { id: 'ALT-2404', transformer: 'TRF-0942', area: 'Sector 3, Zone A', risk: 'MEDIUM', loss: '31.5 kW', status: 'Investigating', time: '2026-04-18 12:50' },
  { id: 'ALT-2405', transformer: 'TRF-4721', area: 'Sector 15, Zone D', risk: 'LOW', loss: '18.3 kW', status: 'Resolved', time: '2026-04-18 11:20' },
  { id: 'ALT-2406', transformer: 'TRF-5892', area: 'Sector 9, Zone B', risk: 'HIGH', loss: '61.8 kW', status: 'Active', time: '2026-04-18 10:15' },
  { id: 'ALT-2407', transformer: 'TRF-7234', area: 'Sector 18, Zone C', risk: 'MEDIUM', loss: '25.9 kW', status: 'Investigating', time: '2026-04-18 09:45' },
  { id: 'ALT-2408', transformer: 'TRF-6145', area: 'Sector 7, Zone A', risk: 'LOW', loss: '15.2 kW', status: 'Resolved', time: '2026-04-18 08:30' },
];

const getRiskBadge = (risk) => {
  if (risk === 'HIGH') return <span className="px-2.5 py-1 text-xs font-bold rounded bg-red-100 text-red-500">HIGH</span>;
  if (risk === 'MEDIUM') return <span className="px-2.5 py-1 text-xs font-bold rounded bg-amber-100/80 text-amber-500">MEDIUM</span>;
  return <span className="px-2.5 py-1 text-xs font-bold rounded bg-blue-100 text-blue-500">LOW</span>;
};

const getStatusBadge = (status) => {
  if (status === 'Active') return <span className="px-2.5 py-1 text-xs font-bold rounded bg-red-100 text-red-500">Active</span>;
  if (status === 'Investigating') return <span className="px-2.5 py-1 text-xs font-bold rounded bg-amber-100/80 text-amber-500">Investigating</span>;
  return <span className="px-2.5 py-1 text-xs font-bold rounded border border-green-200 bg-green-50 text-green-500">Resolved</span>;
};

export default function Alerts() {
  return (
    <div className="flex flex-col gap-5 h-full">
      {/* Top Controls Row */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:max-w-md flex items-center">
          <Search className="w-4 h-4 text-gray-400 absolute left-3" />
          <input 
            type="text" 
            placeholder="Search by ID, transformer, or area..." 
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 text-gray-600"
          />
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="p-2 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4" />
          </button>
          
          <select className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg py-2 pl-3 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-100 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%236B7280%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.4-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:10px_10px] bg-no-repeat bg-[position:right_10px_center]">
            <option>All Risks</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          
          <select className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg py-2 pl-3 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-100 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%236B7280%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.4-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:10px_10px] bg-no-repeat bg-[position:right_10px_center]">
            <option>All Status</option>
            <option>Active</option>
            <option>Investigating</option>
            <option>Resolved</option>
          </select>

          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-4 rounded-lg shadow-sm transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex-1">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-900">Alerts (8)</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-gray-600 font-semibold border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Alert ID</th>
                <th className="px-6 py-4">Transformer</th>
                <th className="px-6 py-4">Area</th>
                <th className="px-6 py-4">Risk Level</th>
                <th className="px-6 py-4">Power Loss</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {alertData.map((row, i) => (
                <tr key={row.id} className={`${i % 2 === 0 ? 'bg-[rgba(249,250,251,0.5)]' : 'bg-white'} hover:bg-gray-50/80 transition-colors`}>
                  <td className="px-6 py-4 font-semibold text-gray-800">{row.id}</td>
                  <td className="px-6 py-4 text-gray-600 font-medium">{row.transformer}</td>
                  <td className="px-6 py-4 text-gray-600">{row.area}</td>
                  <td className="px-6 py-4">{getRiskBadge(row.risk)}</td>
                  <td className="px-6 py-4 font-bold text-red-600">{row.loss}</td>
                  <td className="px-6 py-4">{getStatusBadge(row.status)}</td>
                  <td className="px-6 py-4 text-gray-500 font-medium">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
