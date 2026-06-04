import React from 'react';
import { Settings as SettingsIcon, Users, Bell, Lock, Database, Palette } from 'lucide-react';

export function Settings() {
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
      </div>
    </div>
  );
}
