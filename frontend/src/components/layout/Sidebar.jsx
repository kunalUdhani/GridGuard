import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BarChart2, 
  Bell, 
  Map as MapIcon, 
  FileText, 
  Settings,
  X 
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Analytics', path: '/analytics', icon: BarChart2 },
  { name: 'Alerts', path: '/alerts', icon: Bell },
  { name: 'Map View', path: '/map', icon: MapIcon },
  { name: 'Reports', path: '/reports', icon: FileText },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col flex-shrink-0">
      <div className="h-16 flex items-center px-4 border-b border-gray-100 mb-4">
        <button className="p-2 text-gray-500 hover:bg-gray-50 rounded-md">
          <X className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 ml-2">
          <div className="bg-blue-600 text-white font-bold rounded-md px-1.5 py-0.5 text-sm uppercase tracking-wider">
            GG
          </div>
          <span className="font-bold text-gray-900 text-lg tracking-tight">GridGuard</span>
        </div>
      </div>
      
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`
            }
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
