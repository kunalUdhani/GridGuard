import React from 'react';
import { FileText, Calendar, TrendingUp, Download } from 'lucide-react';

const availableReports = [
  {
    id: 1,
    title: 'Daily Performance Report',
    description: 'Comprehensive daily analysis of grid performance and anomalies',
    type: 'Daily',
    date: 'April 18, 2026',
    size: '2.4 MB'
  },
  {
    id: 2,
    title: 'Weekly Theft Detection Summary',
    description: 'Weekly summary of detected theft incidents and patterns',
    type: 'Weekly',
    date: 'April 12-18, 2026',
    size: '5.8 MB'
  },
  {
    id: 3,
    title: 'Monthly Loss Analysis',
    description: 'Detailed monthly analysis of power losses across all zones',
    type: 'Monthly',
    date: 'March 2026',
    size: '12.3 MB'
  },
  {
    id: 4,
    title: 'Quarterly Trends Report',
    description: 'Quarterly trends and insights on electricity theft patterns',
    type: 'Quarterly',
    date: 'Q1 2026',
    size: '18.7 MB'
  }
];

export default function Reports() {
  return (
    <div className="flex flex-col gap-6 max-w-5xl pb-10">
      
      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <div className="text-gray-500 text-sm font-semibold mb-1 tracking-wide">Total Reports Generated</div>
            <div className="text-3xl font-extrabold text-gray-900 tracking-tight">247</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <div className="text-gray-500 text-sm font-semibold mb-1 tracking-wide">Reports This Month</div>
            <div className="text-3xl font-extrabold text-gray-900 tracking-tight">18</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-gray-500 text-sm font-semibold mb-1 tracking-wide">Average Report Size</div>
            <div className="text-3xl font-extrabold text-gray-900 tracking-tight">8.2 MB</div>
          </div>
        </div>
      </div>

      {/* Generate New Report Component */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="font-bold text-gray-900 text-lg">Generate New Report</h3>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Report Type</label>
              <select className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white transition-colors appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%236B7280%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.4-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:10px_10px] bg-no-repeat bg-[position:right_12px_center]">
                <option>Daily Report</option>
                <option>Weekly Metrics</option>
                <option>Monthly Loss Analysis</option>
                <option>Custom Export</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Date Range</label>
              <select className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white transition-colors appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%236B7280%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.4-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:10px_10px] bg-no-repeat bg-[position:right_12px_center]">
                <option>Today</option>
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>Year to Date</option>
              </select>
            </div>
          </div>

          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-lg shadow-sm transition-colors text-sm">
            Generate Report
          </button>
        </div>
      </div>

      {/* Available Reports List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-bold text-gray-900 text-lg">Available Reports</h3>
        </div>
        
        <div className="p-6 space-y-4">
          {availableReports.map((report) => (
            <div key={report.id} className="p-5 border border-gray-100 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-blue-100 hover:shadow-sm transition-all bg-white">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl flex-shrink-0 mt-0.5">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-[15px] mb-1">{report.title}</h4>
                  <p className="text-gray-500 text-sm mb-2">{report.description}</p>
                  <div className="flex items-center gap-2 text-[13px] font-semibold text-gray-400">
                    <span>{report.type}</span>
                    <span>&bull;</span>
                    <span>{report.date}</span>
                    <span>&bull;</span>
                    <span>{report.size}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg shadow-sm transition-colors w-full md:w-auto justify-center">
                  <Download className="w-4 h-4" />
                  PDF
                </button>
                <button className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-bold rounded-lg shadow-sm transition-colors w-full md:w-auto justify-center">
                  <Download className="w-4 h-4" />
                  CSV
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
