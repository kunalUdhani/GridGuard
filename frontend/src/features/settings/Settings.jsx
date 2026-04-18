import React, { useState } from 'react';
import { User, Mail, Bell, Shield, Database } from 'lucide-react';

// Custom Toggle Component to mimic iOS/Tailwind style switches
const Toggle = ({ enabled, onChange }) => {
  return (
    <button 
      type="button"
      className={`${
        enabled ? 'bg-blue-600' : 'bg-gray-200'
      } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none`}
      onClick={() => onChange(!enabled)}
    >
      <span className="sr-only">Use setting</span>
      <span
        aria-hidden="true"
        className={`${
          enabled ? 'translate-x-5' : 'translate-x-0'
        } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
      />
    </button>
  );
};

export default function Settings() {
  const [toggles, setToggles] = useState({
    email: true,
    push: true,
    highRisk: false,
    autoReports: true
  });

  const handleToggle = (key) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl pb-10">
      {/* Profile Settings Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-900">Profile Settings</h3>
        </div>
        
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <User className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900">Administrator</h4>
                <p className="text-sm text-gray-500">admin@gridguard.com</p>
              </div>
            </div>
            <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
              Edit Profile
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
              <input 
                type="text" 
                defaultValue="Administrator" 
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
              <input 
                type="email" 
                defaultValue="admin@gridguard.com" 
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Department</label>
              <input 
                type="text" 
                defaultValue="Operations" 
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
              <select className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white transition-colors appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%236B7280%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.4-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:10px_10px] bg-no-repeat bg-[position:right_12px_center]">
                <option>Administrator</option>
                <option>Analyst</option>
                <option>Viewer</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Notification Preferences Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-900">Notification Preferences</h3>
        </div>
        
        <div className="p-2">
          {/* Email Row */}
          <div className="flex items-center justify-between p-4 border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <div className="font-bold text-gray-900 text-sm">Email Notifications</div>
                <div className="text-sm text-gray-500">Receive alerts and updates via email</div>
              </div>
            </div>
            <Toggle enabled={toggles.email} onChange={() => handleToggle('email')} />
          </div>

          {/* Push Row */}
          <div className="flex items-center justify-between p-4 border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
            <div className="flex items-start gap-3">
              <Bell className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <div className="font-bold text-gray-900 text-sm">Push Notifications</div>
                <div className="text-sm text-gray-500">Receive browser push notifications</div>
              </div>
            </div>
            <Toggle enabled={toggles.push} onChange={() => handleToggle('push')} />
          </div>

          {/* High Risk Row */}
          <div className="flex items-center justify-between p-4 hover:bg-gray-50/50 transition-colors">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <div className="font-bold text-gray-900 text-sm">High Risk Alerts Only</div>
                <div className="text-sm text-gray-500">Only notify for high-risk incidents</div>
              </div>
            </div>
            <Toggle enabled={toggles.highRisk} onChange={() => handleToggle('highRisk')} />
          </div>
        </div>
      </div>

      {/* Alert Configuration Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-900">Alert Configuration</h3>
        </div>
        
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Alert Sensitivity</label>
            <select className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white transition-colors appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%236B7280%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.4-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:10px_10px] bg-no-repeat bg-[position:right_12px_center]">
              <option>Medium - Balanced detection</option>
              <option>High - Strict detection</option>
              <option>Low - Reduced alert fatigue</option>
            </select>
            <p className="text-xs text-gray-500 mt-2 font-medium">Adjust how sensitive the system is to detecting anomalies</p>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Threshold Percentage</label>
            <input 
              type="text" 
              defaultValue="15" 
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white transition-colors"
            />
            <p className="text-xs text-gray-500 mt-2 font-medium">Minimum deviation percentage to trigger an alert</p>
          </div>
        </div>
      </div>

      {/* System Configuration Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-900">System Configuration</h3>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-6">
            <div className="flex items-start gap-3">
              <Database className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <div className="font-bold text-gray-900 text-sm">Automatic Reports</div>
                <div className="text-sm text-gray-500">Generate daily reports automatically</div>
              </div>
            </div>
            <Toggle enabled={toggles.autoReports} onChange={() => handleToggle('autoReports')} />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Data Retention Period</label>
            <select className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white transition-colors appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%236B7280%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.4-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:10px_10px] bg-no-repeat bg-[position:right_12px_center]">
              <option>30 Days</option>
              <option>60 Days</option>
              <option>90 Days</option>
              <option>1 Year</option>
            </select>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex justify-end gap-4 mt-2">
        <button className="px-6 py-2.5 border border-gray-200 bg-white rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
          Cancel
        </button>
        <button className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold shadow-sm transition-colors">
          Save Changes
        </button>
      </div>

    </div>
  );
}
