import React from 'react';
import { Zap, Activity, AlertTriangle } from 'lucide-react';

export default function MapView() {
  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full pb-8">
      {/* Map Area */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden relative min-h-[500px]">
        <div className="absolute inset-0 flex items-center justify-center bg-gray-50/50">
          <div className="text-gray-400 font-medium text-sm border border-gray-200 bg-white px-4 py-2 rounded-full shadow-sm">
            Interactive Map Canvas
          </div>
        </div>
      </div>

      {/* Right Sidebar Stack */}
      <div className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-6">
        
        {/* Transformer Details */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-900 mb-6">Transformer Details</h3>
          
          <div className="mb-5">
            <div className="text-gray-500 text-[13px] font-semibold mb-1 tracking-wide">Transformer ID</div>
            <div className="font-extrabold text-gray-900 text-lg">TRF-2401</div>
          </div>
          
          <div className="mb-5">
            <div className="text-gray-500 text-[13px] font-semibold mb-1 tracking-wide">Location</div>
            <div className="font-bold text-gray-900">Sector 12, Zone A</div>
          </div>
          
          <div className="mb-6">
            <div className="text-gray-500 text-[13px] font-semibold mb-2 tracking-wide">Risk Score</div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 rounded-full" style={{ width: '87%' }}></div>
              </div>
              <span className="font-bold text-gray-900">87%</span>
            </div>
          </div>
          
          <div>
            <div className="text-gray-500 text-[13px] font-semibold mb-2 tracking-wide">Status</div>
            <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-red-100 text-red-600 tracking-wider">CRITICAL</span>
          </div>
        </div>

        {/* Load Data */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col flex-1">
          <div className="p-6 border-b border-gray-100 flex-1">
            <h3 className="font-bold text-gray-900 mb-6">Load Data</h3>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[13px] text-gray-500 font-semibold mb-0.5 tracking-wide">Current Load</div>
                  <div className="font-extrabold text-gray-900 text-base">245 MW</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[13px] text-gray-500 font-semibold mb-0.5 tracking-wide">Expected Load</div>
                  <div className="font-extrabold text-gray-900 text-base">280 MW</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-red-50 text-red-500 rounded-xl">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[13px] text-gray-500 font-semibold mb-0.5 tracking-wide">Power Loss</div>
                  <div className="font-extrabold text-red-500 text-base">35 MW</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="px-6 py-4 bg-gray-50/50 text-[13px] text-gray-400 font-medium rounded-b-xl border-t border-gray-100">
            Last updated: 2 mins ago
          </div>
        </div>

        {/* Generate Report Button */}
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-sm transition-colors text-[15px]">
          Generate Report
        </button>
      </div>
    </div>
  );
}
