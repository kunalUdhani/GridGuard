import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import { ZapOff, CheckCircle2, TrendingUp, TrendingDown, TriangleAlert } from 'lucide-react';
import AlertsSidebar from '../alerts/Alerts';

const areaData = [
  { name: 'Oct', expected: 8000, actual: 8100 },
  { name: 'Nov', expected: 9000, actual: 9200 },
  { name: 'Dec', expected: 11000, actual: 11300 },
  { name: 'Jan', expected: 12000, actual: 10000 },
  { name: 'Feb', expected: 11500, actual: 9000 },
  { name: 'Mar', expected: 10000, actual: 7000 },
  { name: 'Apr', expected: 9500, actual: 6500 },
];

const barData = [
  { time: '00:00', anomalies: 12 },
  { time: '03:00', anomalies: 45 },
  { time: '06:00', anomalies: 10 },
  { time: '09:00', anomalies: 5 },
  { time: '12:00', anomalies: 8 },
  { time: '15:00', anomalies: 22 },
  { time: '18:00', anomalies: 15 },
  { time: '21:00', anomalies: 30 },
];

const lineData = [
  { name: 'W1', loss: 12 },
  { name: 'W2', loss: 14 },
  { name: 'W3', loss: 18 },
  { name: 'W4', loss: 19 },
  { name: 'W5', loss: 16.9 },
];

const gaugeData = [
  { name: 'Detected', value: 57, color: '#EF4444' },
  { name: 'Remaining', value: 43, color: '#E5E7EB' }
];

const KPICard = ({ title, value, trend, trendLabel, icon: Icon, badge, badgeColor, iconColor, iconBg }) => (
  <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${iconBg} ${iconColor}`}>
        <Icon className="w-6 h-6" />
      </div>
      {badge && (
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${badgeColor}`}>
          {badge}
        </span>
      )}
    </div>
    <div>
      <h3 className="text-gray-500 font-medium text-sm mb-1">{title}</h3>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-extrabold text-gray-900">{value}</span>
      </div>
      <div className="mt-2 flex items-center gap-1.5 text-sm">
        {trend === 'up' ? (
          <TrendingUp className="w-4 h-4 text-red-500" />
        ) : trend === 'down' ? (
          <TrendingDown className="w-4 h-4 text-green-500" />
        ) : (
          <TrendingUp className="w-4 h-4 text-green-500" />
        )}
        <span className={trend === 'up' ? 'text-red-600 font-medium' : trend === 'down' ? 'text-orange-500 font-medium' : 'text-green-600 font-medium'}>
          {trendLabel}
        </span>
      </div>
    </div>
  </div>
);

export default function Dashboard() {
  return (
    <div className="flex gap-6 h-full">
      {/* Main Dashboard Content */}
      <div className="flex-1 flex flex-col gap-6">
        
        {/* KPI Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <KPICard 
            title="Active Anomalies" 
            value="342" 
            trend="up" 
            trendLabel="+12% from last week" 
            icon={TriangleAlert}
            badge="Critical"
            badgeColor="bg-red-100 text-red-700"
            iconColor="text-red-600"
            iconBg="bg-red-50"
          />
          <KPICard 
            title="Energy Loss" 
            value="16.9%" 
            trend="down" 
            trendLabel="-2.1% from last month" 
            icon={ZapOff}
            badge="High"
            badgeColor="bg-orange-100 text-orange-700"
            iconColor="text-orange-600"
            iconBg="bg-orange-50"
          />
          <KPICard 
            title="Detection Accuracy" 
            value="92.4%" 
            trend="good" 
            trendLabel="+5.2% improvement" 
            icon={CheckCircle2}
            badge="Stable"
            badgeColor="bg-green-100 text-green-700"
            iconColor="text-green-600"
            iconBg="bg-green-50"
          />
        </div>

        {/* Middle Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
            <div className="mb-4">
              <h3 className="font-bold text-gray-900 text-lg">Expected vs Actual Consumption</h3>
              <p className="text-sm text-gray-500">Monitoring large deviations indicating potential theft</p>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={areaData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorExpected" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#14B8A6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="expected" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorExpected)" name="Expected Profile" />
                  <Area type="monotone" dataKey="actual" stroke="#14B8A6" strokeWidth={3} fillOpacity={1} fill="url(#colorActual)" name="Actual Usage" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-5 justify-between rounded-xl border border-gray-100 shadow-sm flex flex-col items-center">
            <div className="w-full text-left mb-6">
              <h3 className="font-bold text-gray-900 text-lg">Theft Probability</h3>
              <p className="text-sm text-gray-500">System-wide threat level</p>
            </div>
            <div className="relative w-full aspect-square max-w-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={gaugeData}
                    cx="50%"
                    cy="50%"
                    startAngle={180}
                    endAngle={0}
                    innerRadius="75%"
                    outerRadius="100%"
                    dataKey="value"
                    stroke="none"
                    cornerRadius={5}
                  >
                    {gaugeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center -translate-y-4">
                <span className="text-4xl font-black text-gray-900">57%</span>
                <span className="text-sm font-bold text-red-500 tracking-wider uppercase mt-1">Elevated</span>
              </div>
            </div>
            <div className="w-full text-center text-sm text-gray-500 mt-[-40px]">
              Action recommended within 24hrs
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
            <div className="mb-4">
              <h3 className="font-bold text-gray-900 text-lg">Anomalies by Hour</h3>
              <p className="text-sm text-gray-500">Distribution of suspicious activities</p>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                  <Tooltip cursor={{fill: '#F3F4F6'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}/>
                  <Bar dataKey="anomalies" fill="#F97316" radius={[4, 4, 0, 0]} name="Anomalies Detected" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
            <div className="mb-4">
              <h3 className="font-bold text-gray-900 text-lg">Energy Loss Trend</h3>
              <p className="text-sm text-gray-500">Trailing 5-week tracking</p>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}/>
                  <Line type="monotone" dataKey="loss" stroke="#EF4444" strokeWidth={4} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} name="Loss %" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Sidebar Container */}
      <div className="hidden xl:block">
        <AlertsSidebar />
      </div>
    </div>
  );
}
