import React, { useState } from 'react';
import { Calendar, List, Clock, MessageSquare, Phone, Users, FileText, Star } from 'lucide-react';
import { useData } from '../context/DataContext';
import { StatusBadge } from './StatusBadge';

const ALL_ACTIVITIES = [
  { id: 'a1', title: 'CognifyAI IC Meeting', company: 'CognifyAI', type: 'IC Meeting', owner: 'Kwame Asante', participants: ['Kwame Asante', 'James Okonkwo', 'Amara Diallo'], date: '2026-05-29', status: 'Scheduled', priority: 'High', notes: 'Full IC panel. Memo distributed.', nextAction: 'Record decision and update pipeline' },
  { id: 'a2', title: 'ClimateGrid Term Sheet Call', company: 'ClimateGrid', type: 'Founder Meeting', owner: 'James Okonkwo', participants: ['James Okonkwo', 'Kwame Asante'], date: '2026-05-23', status: 'Completed', priority: 'High', notes: 'Pro-rata rights discussed. Founders want 30-day notice period.', nextAction: 'Send redlined term sheet' },
  { id: 'a3', title: 'FinVault Cap Table Review Call', company: 'FinVault', type: 'DD Call', owner: 'Amara Diallo', participants: ['Amara Diallo', 'FinVault CFO'], date: '2026-05-22', status: 'Completed', priority: 'High', notes: 'CEO confirmed phantom share entry was admin error.', nextAction: 'Get corrected cap table by June 3' },
  { id: 'a4', title: 'InsurFlow Group Call', company: 'InsurFlow', type: 'Group Call', owner: 'Fatima Sy', participants: ['Fatima Sy', 'James Okonkwo', 'InsurFlow CEO', 'InsurFlow COO'], date: '2026-06-05', status: 'Scheduled', priority: 'Medium', notes: '', nextAction: 'Prepare group call agenda' },
  { id: 'a5', title: 'DataSift Product Demo', company: 'DataSift', type: 'Intro Call', owner: 'Fatima Sy', participants: ['Fatima Sy', 'DataSift CEO'], date: '2026-06-08', status: 'Scheduled', priority: 'Low', notes: '', nextAction: 'Send demo agenda' },
  { id: 'a6', title: 'MedVault Q1 Update Review', company: 'MedVault', type: 'Portfolio Support', owner: 'Amara Diallo', participants: ['Amara Diallo'], date: '2026-05-30', status: 'Scheduled', priority: 'High', notes: 'Q1 update overdue. Follow up required.', nextAction: 'Call founder today' },
  { id: 'a7', title: 'EnterpriseIQ Board Observer Call', company: 'EnterpriseIQ', type: 'Partner Review', owner: 'James Okonkwo', participants: ['James Okonkwo', 'Kwame Asante'], date: '2026-06-15', status: 'Scheduled', priority: 'Medium', notes: 'Q1 board observer call.', nextAction: 'Prepare board questions' },
  { id: 'a8', title: 'RetailSense TotalEnergies Intro', company: 'RetailSense', type: 'Portfolio Support', owner: 'Amara Diallo', participants: ['Amara Diallo', 'RetailSense CEO'], date: '2026-06-05', status: 'In Progress', priority: 'Medium', notes: 'Email intro sent to TotalEnergies SA head of retail.', nextAction: 'Follow up with both parties' },
];

const TYPE_ICONS: Record<string, React.ReactNode> = {
  'IC Meeting': <Star size={13} style={{ color: '#7030A0' }} />,
  'Founder Meeting': <MessageSquare size={13} style={{ color: '#005128' }} />,
  'DD Call': <FileText size={13} style={{ color: '#F59E0B' }} />,
  'Group Call': <Users size={13} style={{ color: '#0369A1' }} />,
  'Intro Call': <Phone size={13} style={{ color: '#60A5FA' }} />,
  'Portfolio Support': <Users size={13} style={{ color: '#10B981' }} />,
  'Partner Review': <Star size={13} style={{ color: '#7030A0' }} />,
};

export function Activities() {
  const { recentActivities } = useData();
  const [view, setView] = useState<'list' | 'calendar'>('list');
  const [typeFilter, setTypeFilter] = useState('All');

  const types = ['All', ...Array.from(new Set(recentActivities.map(a => a.type)))];
  const filtered = recentActivities.filter(a => typeFilter === 'All' || a.type === typeFilter);

  // Group by date
  const grouped: Record<string, typeof recentActivities> = {};
  filtered.forEach(a => {
    if (!grouped[a.date]) grouped[a.date] = [];
    grouped[a.date].push(a);
  });

  return (
    <div className="flex flex-col h-full" style={{ background: '#F8F9FB', fontFamily: 'Inter, sans-serif' }}>
      {/* Controls */}
      <div className="bg-white border-b border-gray-100 px-6 py-3 flex items-center gap-3">
        <select
          value={typeFilter}
          onChange={e => setTypeFilter(e.target.value)}
          className="px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-700 outline-none focus:border-purple-300 text-xs"
        >
          {types.map(t => <option key={t}>{t}</option>)}
        </select>
        <div className="flex-1" />
        <div className="flex rounded-lg border border-gray-200 overflow-hidden">
          <button onClick={() => setView('list')} className={`flex items-center gap-1.5 px-3 py-1.5 text-xs transition-colors ${view === 'list' ? 'text-white' : 'text-gray-500 hover:bg-gray-50'}`}
            style={view === 'list' ? { background: '#7030A0' } : {}}>
            <List size={13} /> List
          </button>
          <button onClick={() => setView('calendar')} className={`flex items-center gap-1.5 px-3 py-1.5 text-xs transition-colors ${view === 'calendar' ? 'text-white' : 'text-gray-500 hover:bg-gray-50'}`}
            style={view === 'calendar' ? { background: '#7030A0' } : {}}>
            <Calendar size={13} /> Calendar
          </button>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-medium" style={{ background: '#7030A0' }}>
          + Add Activity
        </button>
      </div>

      <div className="flex-1 overflow-auto p-5">
        {view === 'list' ? (
          <div className="space-y-4">
            {Object.entries(grouped).sort(([a], [b]) => a.localeCompare(b)).map(([date, activities]) => (
              <div key={date}>
                <div className="flex items-center gap-3 mb-2.5">
                  <span className="text-xs font-semibold text-gray-500">{date}</span>
                  <div className="flex-1 h-px bg-gray-100" />
                </div>
                <div className="space-y-2">
                  {activities.map(activity => (
                    <div key={activity.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:border-purple-200 transition-all cursor-pointer">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-gray-50 flex-shrink-0 mt-0.5">
                            {TYPE_ICONS[activity.type] || <Calendar size={13} className="text-gray-400" />}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className="text-sm font-medium text-gray-900">{activity.title}</span>
                              {activity.priority === 'High' && (
                                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full text-white" style={{ background: '#7030A0' }}>High</span>
                              )}
                            </div>
                            <div className="flex items-center gap-3 text-xs text-gray-500">
                              <span className="text-gray-400">{activity.type}</span>
                              <span>·</span>
                              <span style={{ color: '#005128' }}>{activity.company}</span>
                              <span>·</span>
                              <span>{activity.owner}</span>
                              <span>·</span>
                              <span>{activity.participants.length} participants</span>
                            </div>
                            {activity.notes && (
                              <p className="text-xs text-gray-500 mt-1 leading-relaxed">{activity.notes}</p>
                            )}
                            {activity.nextAction && (
                              <p className="text-xs mt-1">
                                <span className="text-gray-400">→ Next: </span>
                                <span className="text-gray-700">{activity.nextAction}</span>
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <StatusBadge status={activity.status} />
                          <Clock size={12} className="text-gray-300" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Calendar-style view — simplified grid */
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">June 2026</h3>
            <div className="grid grid-cols-7 gap-1 mb-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                <div key={d} className="text-center text-xs font-medium text-gray-400 py-2">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {/* Offset for June 1 = Monday */}
              {Array.from({ length: 30 }, (_, i) => {
                const day = i + 1;
                const dateStr = `2026-06-${String(day).padStart(2, '0')}`;
                const dayActivities = ALL_ACTIVITIES.filter(a => a.date === dateStr);
                return (
                  <div key={day} className={`min-h-[60px] rounded-lg p-1.5 ${dayActivities.length ? 'bg-purple-50 border border-purple-100' : 'bg-gray-50'}`}>
                    <div className="text-xs text-gray-500 mb-1 font-medium">{day}</div>
                    {dayActivities.map(a => (
                      <div key={a.id} className="text-[9px] rounded px-1 py-0.5 mb-0.5 truncate text-white" style={{ background: '#7030A0' }}>
                        {a.title}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
