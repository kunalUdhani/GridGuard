import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';
import { Activity, TrendingUp, BarChart2, PieChart as PieChartIcon } from 'lucide-react';

const trendData = [
  { name: 'Jan', consumption: 2600, loss: 90 },
  { name: 'Feb', consumption: 2700, loss: 85 },
  { name: 'Mar', consumption: 2900, loss: 88 },
  { name: 'Apr', consumption: 3100, loss: 80 },
  { name: 'May', consumption: 3300, loss: 85 },
  { name: 'Jun', consumption: 3500, loss: 87 },
];

const pieData = [
  { name: 'Technical Loss', value: 45, color: '#3B82F6' },
  { name: 'Theft', value: 35, color: '#EF4444' },
  { name: 'Metering Error', value: 15, color: '#F59E0B' },
  { name: 'Other', value: 5, color: '#6B7280' },
];

const barData = [
  { name: 'Zone A', consumption: 845, loss: 28 },
  { name: 'Zone B', consumption: 720, loss: 19 },
  { name: 'Zone C', consumption: 680, loss: 15 },
  { name: 'Zone D', consumption: 602, loss: 11 },
];

const tableData = [
  { zone: 'Zone A', consumption: '845 MW', loss: '28 MW', ratio: '3.31%', efficiency: '96.69%' },
  { zone: 'Zone B', consumption: '720 MW', loss: '19 MW', ratio: '2.64%', efficiency: '97.36%' },
  { zone: 'Zone C', consumption: '680 MW', loss: '15 MW', ratio: '2.21%', efficiency: '97.79%' },
  { zone: 'Zone D', consumption: '602 MW', loss: '11 MW', ratio: '1.83%', efficiency: '98.17%' },
];

export default function Analytics() {
  return (
    <div className="flex flex-col gap-6 h-full pb-8">
      {/* 4 KPIs Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[13px] font-semibold text-gray-500">Avg Daily Consumption</span>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-3xl font-bold text-gray-900 tracking-tight">3,280 MW</div>
            <div className="text-xs font-semibold text-green-600 mt-2 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> +8% vs last month
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[13px] font-semibold text-gray-500">Avg Daily Loss</span>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-3xl font-bold text-gray-900 tracking-tight">87 MW</div>
            <div className="text-xs font-semibold text-red-500 mt-2 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 rotate-180 transform" /> -4% vs last month
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[13px] font-semibold text-gray-500">Loss Ratio</span>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <BarChart2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-3xl font-bold text-gray-900 tracking-tight">2.65%</div>
            <div className="text-xs font-semibold text-green-600 mt-2 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> +0.1% vs last month
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[13px] font-semibold text-gray-500">Detection Rate</span>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <PieChartIcon className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="text-3xl font-bold text-gray-900 tracking-tight">94.2%</div>
            <div className="text-xs font-semibold text-green-600 mt-2 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> +2.3% vs last month
            </div>
          </div>
        </div>
      </div>

      {/* Consumption Trends Chart Row */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h3 className="font-bold text-gray-800 mb-5">Consumption Trends (Last 6 Months)</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
              <XAxis dataKey="name" axisLine={{ stroke: '#E5E7EB' }} tickLine={false} tick={{fill: '#6B7280', fontSize: 13}} dy={10} />
              <YAxis axisLine={{ stroke: '#E5E7EB' }} tickLine={false} tick={{fill: '#6B7280', fontSize: 13}} domain={[0, 3600]} ticks={[0, 900, 1800, 2700, 3600]} />
              <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '13px', paddingTop: '20px' }} />
              <Line type="linear" dataKey="consumption" name="Consumption (MW)" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 5, fill: "#fff", strokeWidth: 2 }} activeDot={{ r: 6 }} />
              <Line type="linear" dataKey="loss" name="Power Loss (MW)" stroke="#EF4444" strokeWidth={2.5} dot={{ r: 5, fill: "#fff", strokeWidth: 2 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 3: Pie Chart & Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col">
          <h3 className="font-bold text-gray-800 mb-2">Loss Distribution</h3>
          <div className="flex-1 flex flex-col items-center justify-center relative min-h-[260px]">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="45%"
                  innerRadius={0}
                  outerRadius={90}
                  dataKey="value"
                  stroke="#fff"
                  strokeWidth={2}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Custom inner labels floating - simulating the design */}
            <div className="absolute top-[40%] left-[20%] text-sm font-semibold text-red-500 bg-white/80 px-1 rounded">Theft: 35%</div>
            <div className="absolute top-[35%] right-[20%] text-sm font-semibold text-gray-500 bg-white/80 px-1 rounded">Other: 5%</div>
            <div className="absolute bottom-[20%] right-[10%] text-sm font-semibold text-amber-500 bg-white/80 px-1 rounded">Metering Error: 15%</div>

            {/* Custom Legend to match image perfectly horizontally split */}
            <div className="w-full mt-4 grid grid-cols-2 gap-y-3 px-6 text-sm">
              <div className="flex items-center justify-between pr-4">
                <div className="flex items-center gap-2 text-gray-600 font-medium"><div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div> Technical Loss</div>
                <div className="font-bold text-gray-900">45%</div>
              </div>
              <div className="flex items-center justify-between pl-4">
                <div className="flex items-center gap-2 text-gray-600 font-medium"><div className="w-2.5 h-2.5 rounded-full bg-red-500"></div> Theft</div>
                <div className="font-bold text-gray-900">35%</div>
              </div>
              <div className="flex items-center justify-between pr-4">
                <div className="flex items-center gap-2 text-gray-600 font-medium"><div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div> Metering Error</div>
                <div className="font-bold text-gray-900">15%</div>
              </div>
              <div className="flex items-center justify-between pl-4">
                <div className="flex items-center gap-2 text-gray-600 font-medium"><div className="w-2.5 h-2.5 rounded-full bg-gray-500"></div> Other</div>
                <div className="font-bold text-gray-900">5%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col">
          <h3 className="font-bold text-gray-800 mb-6">Area-wise Comparison</h3>
          <div className="flex-1 min-h-[260px]">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={barData} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="name" axisLine={{ stroke: '#E5E7EB' }} tickLine={false} tick={{fill: '#6B7280', fontSize: 13}} dy={10} />
                <YAxis axisLine={{ stroke: '#E5E7EB' }} tickLine={false} tick={{fill: '#6B7280', fontSize: 13}} />
                <RechartsTooltip cursor={{fill: '#F8FAFC'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend verticalAlign="bottom" height={36} iconType="square" wrapperStyle={{ fontSize: '13px', paddingTop: '15px' }} />
                <Bar dataKey="consumption" name="Consumption (MW)" fill="#3B82F6" barSize={32} radius={[4, 4, 0, 0]} />
                <Bar dataKey="loss" name="Loss (MW)" fill="#EF4444" barSize={32} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 4: Data Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-800">Zone Performance Metrics</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50/50 text-gray-600 font-semibold border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Zone</th>
                <th className="px-6 py-4">Consumption</th>
                <th className="px-6 py-4">Power Loss</th>
                <th className="px-6 py-4">Loss Ratio</th>
                <th className="px-6 py-4">Efficiency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {tableData.map((row) => (
                <tr key={row.zone} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-gray-900">{row.zone}</td>
                  <td className="px-6 py-4 text-gray-600 font-medium">{row.consumption}</td>
                  <td className="px-6 py-4 text-gray-600 font-medium">{row.loss}</td>
                  <td className="px-6 py-4 font-bold text-red-500">{row.ratio}</td>
                  <td className="px-6 py-4 font-bold text-green-600">{row.efficiency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
