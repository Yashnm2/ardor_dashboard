import React, { useState } from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';

interface TopHeaderProps {
  title: string;
  subtitle?: string;
}

export function TopHeader({ title, subtitle }: TopHeaderProps) {
  const [searchVal, setSearchVal] = useState('');

  return (
    <header className="h-[60px] bg-white border-b border-gray-100 flex items-center justify-between px-6" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div>
        <h1 className="text-gray-900" style={{ fontSize: '15px', fontWeight: 600, lineHeight: 1.3 }}>{title}</h1>
        {subtitle && <p style={{ fontSize: '12px', color: '#9CA3AF', lineHeight: 1.2 }}>{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search companies, deals..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="pl-8 pr-4 py-1.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-700 outline-none focus:ring-2 focus:border-transparent"
            style={{ fontSize: '12px', width: '220px', focusRingColor: '#7030A0' }}
          />
        </div>

        {/* Notifications */}
        <button className="relative p-1.5 rounded-lg hover:bg-gray-50 transition-colors">
          <Bell size={17} className="text-gray-500" />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-red-500" />
        </button>

        {/* User avatar */}
        <button className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-lg hover:bg-gray-50 transition-colors">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-semibold" style={{ background: '#005128' }}>
            KA
          </div>
          <span style={{ fontSize: '12px', color: '#374151', fontWeight: 500 }}>Kwame A.</span>
          <ChevronDown size={13} className="text-gray-400" />
        </button>
      </div>
    </header>
  );
}
