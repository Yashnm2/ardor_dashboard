import React, { useState } from 'react';
import {
  LayoutDashboard, GitBranch, Search, Users, Briefcase, Activity,
  FileText, FolderOpen, CheckSquare, Settings, TrendingUp, Shield,
  ChevronLeft, ChevronRight
} from 'lucide-react';

type Page =
  | 'dashboard' | 'pipeline' | 'due-diligence' | 'ic-review'
  | 'portfolio' | 'activities' | 'reports' | 'documents'
  | 'tasks' | 'settings';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const navItems: { id: Page; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { id: 'pipeline', label: 'Pipeline', icon: <GitBranch size={18} /> },
  { id: 'due-diligence', label: 'Due Diligence', icon: <Search size={18} /> },
  { id: 'ic-review', label: 'IC Review', icon: <Shield size={18} /> },
  { id: 'portfolio', label: 'Portfolio', icon: <TrendingUp size={18} /> },
  { id: 'activities', label: 'Activities', icon: <Activity size={18} /> },
  { id: 'reports', label: 'Company Reports', icon: <Briefcase size={18} /> },
  { id: 'documents', label: 'Documents', icon: <FolderOpen size={18} /> },
  { id: 'tasks', label: 'Team Tasks', icon: <CheckSquare size={18} /> },
  { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
];

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className="relative min-h-screen bg-white border-r border-gray-100 flex flex-col transition-all duration-200 ease-in-out"
      style={{ fontFamily: 'Inter, sans-serif', width: collapsed ? 56 : 220 }}
    >
      {/* Logo */}
      <div className="h-[60px] flex items-center border-b border-gray-100 overflow-hidden" style={{ paddingLeft: collapsed ? 12 : 20, paddingRight: collapsed ? 12 : 20 }}>
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center text-white text-sm font-bold"
            style={{ background: 'linear-gradient(135deg, #005128 0%, #007a3d 100%)' }}
          >
            6
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <div className="text-xs font-semibold text-gray-900 whitespace-nowrap" style={{ lineHeight: 1.2 }}>6igma Ventures</div>
              <div className="text-[10px] text-gray-400 whitespace-nowrap" style={{ lineHeight: 1.2 }}>Investment OS</div>
            </div>
          )}
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 overflow-hidden" style={{ paddingLeft: collapsed ? 6 : 8, paddingRight: collapsed ? 6 : 8 }}>
        {navItems.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <div key={item.id} className="relative group">
              <button
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center rounded-lg mb-0.5 transition-all duration-150 ${
                  isActive
                    ? 'text-white font-medium'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
                } ${collapsed ? 'justify-center px-0 py-2' : 'gap-3 px-3 py-2 text-left'}`}
                style={isActive ? { background: '#7030A0', fontSize: '13px' } : { fontSize: '13px' }}
                title={collapsed ? item.label : undefined}
              >
                <span className={`flex-shrink-0 ${isActive ? 'text-white' : 'text-gray-400'}`}>
                  {item.icon}
                </span>
                {!collapsed && item.label}
              </button>

              {/* Tooltip when collapsed */}
              {collapsed && (
                <div
                  className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 rounded bg-gray-800 text-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-50"
                  style={{ fontSize: '12px' }}
                >
                  {item.label}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom user */}
      <div className="border-t border-gray-100 overflow-hidden" style={{ padding: collapsed ? '12px 0' : 16, display: 'flex', justifyContent: collapsed ? 'center' : 'flex-start' }}>
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-7 h-7 flex-shrink-0 rounded-full flex items-center justify-center text-white text-xs font-semibold"
            style={{ background: '#005128' }}
          >
            KA
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <div className="text-xs font-medium text-gray-800 whitespace-nowrap">Kwame Asante</div>
              <div className="text-[10px] text-gray-400 whitespace-nowrap">Managing Partner</div>
            </div>
          )}
        </div>
      </div>

      {/* Toggle button */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="absolute -right-3 top-[44px] w-6 h-6 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-700 hover:border-gray-300 transition-colors duration-150 z-10"
        style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.10)' }}
      >
        {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
      </button>
    </aside>
  );
}
