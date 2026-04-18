import React from 'react';
import { Search, Bell, Moon, User } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  
  // Get the page title based on the route
  const getPageTitle = () => {
    switch(location.pathname) {
      case '/': return 'Dashboard';
      case '/analytics': return 'Analytics';
      case '/alerts': return 'Alerts';
      case '/map': return 'Map View';
      case '/reports': return 'Reports';
      case '/settings': return 'Settings';
      default: return 'Page';
    }
  };

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 shrink-0">
      <div className="flex-1" />
      
      {/* Current Page Title in Center */}
      <div className="flex-1 text-center">
        <h1 className="text-[15px] font-semibold text-slate-700">{getPageTitle()}</h1>
      </div>

      {/* Right Side Actions */}
      <div className="flex-[1] flex items-center justify-end gap-5">
        <div className="relative flex items-center hidden md:flex">
          <Search className="w-4 h-4 text-gray-400 absolute left-3" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-100 w-64"
          />
        </div>
        
        <div className="flex items-center gap-3 border-l border-gray-100 pl-4">
          <button className="relative p-1.5 text-gray-400 hover:text-gray-600 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </button>
          
          <button className="p-1.5 text-gray-400 hover:text-gray-600 transition-colors">
            <Moon className="w-5 h-5" />
          </button>
          
          <button className="p-1.5 text-gray-400 hover:text-gray-600 transition-colors ml-1">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
