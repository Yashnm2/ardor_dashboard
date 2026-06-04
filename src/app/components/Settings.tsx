import React, { useState } from 'react';
import { Settings as SettingsIcon, Users, Bell, Lock, Database, Palette, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import { useData } from '../context/DataContext';
import { toast } from 'sonner';

export function Settings() {
  const { companies, isSyncing, syncWithAirtable, error } = useData();
  const [syncLogs, setSyncLogs] = useState<string[]>(['Database initialized June 4', 'Schema verified successfully']);

  const handleManualSync = async () => {
    try {
      toast.loading('Synchronizing database with Airtable...', { id: 'settings-sync' });
      const result = await syncWithAirtable();
      if (result.success) {
        toast.success(`Synced successfully! ${result.count || ''} records up to date.`, { id: 'settings-sync' });
        setSyncLogs(prev => [`Sync triggered: ${result.count || 0} records updated at ${new Date().toLocaleTimeString()}`, ...prev]);
      } else {
        toast.error(`Sync failed: ${result.message || 'Unknown error'}`, { id: 'settings-sync' });
        setSyncLogs(prev => [`Sync failed: ${result.message || 'Error'} at ${new Date().toLocaleTimeString()}`, ...prev]);
      }
    } catch (err) {}
  };

  const settingGroups = [
    {
      icon: <Users size={16} />, title: 'Team Management',
      items: ['Manage team members', 'Roles & permissions', 'Invite new member'],
    },
    {
      icon: <Bell size={16} />, title: 'Notifications',
      items: ['Email notifications', 'Slack integration', 'Digest frequency'],
    },
    {
      icon: <Lock size={16} />, title: 'Security & Access',
      items: ['Two-factor authentication', 'API keys', 'Session management'],
    },
    {
      icon: <Database size={16} />, title: 'Data & Integrations',
      items: ['CRM sync', 'Export settings', 'Data retention'],
    },
    {
      icon: <Palette size={16} />, title: 'Customization',
      items: ['Scoring criteria', 'Pipeline stages', 'Custom fields'],
    },
  ];

  return (
    <div className="p-6" style={{ background: '#F8F9FB', fontFamily: 'Inter, sans-serif' }}>
      <div className="grid grid-cols-2 gap-4 max-w-3xl">
        {settingGroups.map(group => (
          <div key={group.title} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1.5 rounded-lg" style={{ background: '#7030A018' }}>
                <span style={{ color: '#7030A0' }}>{group.icon}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-800">{group.title}</h3>
            </div>
            <div className="space-y-1.5">
              {group.items.map(item => (
                <button key={item} className="w-full text-left px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                  {item}
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Team members */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-800 mb-3">Team Members</h3>
          <div className="space-y-2">
            {[
              { name: 'Kwame Asante', role: 'Managing Partner', initials: 'KA', color: '#005128' },
              { name: 'Amara Diallo', role: 'Partner', initials: 'AD', color: '#7030A0' },
              { name: 'James Okonkwo', role: 'Associate', initials: 'JO', color: '#0369A1' },
              { name: 'Fatima Sy', role: 'Analyst', initials: 'FS', color: '#D97706' },
            ].map(member => (
              <div key={member.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold" style={{ background: member.color }}>
                  {member.initials}
                </div>
                <div className="flex-1">
                  <div className="text-xs font-medium text-gray-800">{member.name}</div>
                  <div className="text-[10px] text-gray-400">{member.role}</div>
                </div>
                <span className="text-[10px] text-green-600 font-medium">Active</span>
              </div>
            ))}
          </div>
        </div>

        {/* Database & Sync Center */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 col-span-2">
          <div className="flex items-center justify-between mb-4 border-b border-gray-50 pb-3">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-green-50">
                <Database size={16} className="text-[#005128]" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-800">PostgreSQL Cache Database</h3>
                <p className="text-[10px] text-gray-400">Database in-between Airtable and 6igma dashboard</p>
              </div>
            </div>
            <button
              onClick={handleManualSync}
              disabled={isSyncing}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
                isSyncing
                  ? 'bg-gray-50 text-gray-400 border-gray-200 cursor-not-allowed'
                  : 'bg-[#005128] border-transparent text-white hover:bg-[#003e1f]'
              }`}
            >
              <RefreshCw size={12} className={isSyncing ? 'animate-spin' : ''} />
              <span>{isSyncing ? 'Syncing...' : 'Force System Sync'}</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
              <div className="text-[10px] text-gray-400">Database Status</div>
              <div className="text-xs font-bold text-green-700 flex items-center gap-1 mt-1">
                <CheckCircle2 size={12} className="text-green-600" /> Connected
              </div>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
              <div className="text-[10px] text-gray-400">Synced Records</div>
              <div className="text-xs font-bold text-gray-800 mt-1">{companies.length} Startups</div>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
              <div className="text-[10px] text-gray-400">Active Source</div>
              <div className="text-xs font-bold text-blue-700 mt-1">Airtable API</div>
            </div>
          </div>

          <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
            <div className="text-[10px] text-gray-400 font-semibold mb-1.5">System Logs</div>
            <div className="space-y-1 max-h-[80px] overflow-y-auto pr-1">
              {syncLogs.map((log, index) => (
                <div key={index} className="text-[10px] text-gray-500 font-mono flex items-start gap-1">
                  <span className="text-[#005128] font-bold">›</span> {log}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
