import React, { useState } from 'react';
import {
  TrendingUp, TrendingDown, AlertTriangle, CheckCircle2, Clock,
  FileX, Star, Eye, ChevronRight, ArrowRight, Activity, ChevronDown, ChevronUp,
  ExternalLink, Plus
} from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip } from 'recharts';
import { useData } from '../context/DataContext';
import { StatusBadge, RiskBadge } from './StatusBadge';

interface DashboardProps {
  onSelectCompany: (id: string) => void;
  onNavigate: (page: string) => void;
}

const STAGE_ORDER = [
  'Sourced', 'Intro Call', 'Pre-Memo', 'Group Call',
  'Due Diligence', 'IC Review', 'Term Negotiation',
  'Committed', 'Invested', 'Watchlist', 'Passed',
];

const STAGE_COLORS: Record<string, string> = {
  'Sourced': '#94A3B8',
  'Intro Call': '#60A5FA',
  'Pre-Memo': '#818CF8',
  'Group Call': '#A78BFA',
  'Due Diligence': '#F59E0B',
  'IC Review': '#7030A0',
  'Term Negotiation': '#F97316',
  'Committed': '#34D399',
  'Invested': '#005128',
  'Watchlist': '#FCD34D',
  'Passed': '#D1D5DB',
};

function CompactKPICard({
  label, value, icon, color, onClick
}: {
  label: string; value: string | number;
  icon: React.ReactNode; color: string; onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg p-3 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="p-1.5 rounded-md" style={{ background: color + '18' }}>
          <span style={{ color }}>{icon}</span>
        </div>
        <div className="text-xl font-bold text-gray-900">{value}</div>
      </div>
      <div className="text-[10px] text-gray-600 font-medium">{label}</div>
    </div>
  );
}

function Avatar({ initials, color, size = 'sm' }: { initials: string; color: string; size?: 'sm' | 'md' }) {
  const sz = size === 'sm' ? 'w-6 h-6 text-[10px]' : 'w-8 h-8 text-xs';
  return (
    <div className={`${sz} rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0`} style={{ background: color }}>
      {initials}
    </div>
  );
}

const INDUSTRY_COLORS = [
  '#7030A0', '#005128', '#60A5FA', '#F59E0B', '#34D399',
  '#F97316', '#818CF8', '#EC4899', '#94A3B8', '#14B8A6',
];

function CompanyBreakdownChart({ companies }: { companies: any[] }) {
  const [mode, setMode] = useState<'funding' | 'industry' | 'geography'>('funding');

  const fundingData = (() => {
    const counts: Record<string, number> = {};
    companies.forEach(c => {
      const label = c.fundingStatus;
      counts[label] = (counts[label] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  })();

  const industryData = (() => {
    const counts: Record<string, number> = {};
    companies.forEach(c => { counts[c.sector] = (counts[c.sector] || 0) + 1; });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  })();

  const geographyData = (() => {
    const counts: Record<string, number> = {};
    companies.forEach(c => {
      const region = c.location?.split(',')[1]?.trim() || c.location || 'Unknown';
      counts[region] = (counts[region] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  })();

  const data = mode === 'funding' ? fundingData : mode === 'industry' ? industryData : geographyData;
  const getColor = (i: number, name: string) => INDUSTRY_COLORS[i % INDUSTRY_COLORS.length];

  return (
    <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-bold text-gray-900">Company Breakdown</h3>
        <div className="flex rounded-lg border border-gray-200 overflow-hidden">
          {(['funding', 'industry', 'geography'] as const).map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-2.5 py-1 text-[10px] font-medium transition-colors ${
                mode === m ? 'bg-purple-600 text-white' : 'bg-white text-gray-600'
              }`}
            >
              {m === 'funding' ? 'Funding' : m === 'industry' ? 'Industry' : 'Geography'}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="w-full md:w-auto flex justify-center">
          <PieChart width={160} height={160}>
            <Pie data={data} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={2} dataKey="value">
              {data.map((entry, i) => (
                <Cell key={`cell-${i}`} fill={getColor(i, entry.name)} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ fontSize: '10px', borderRadius: '6px', border: '1px solid #E5E7EB', padding: '4px 8px' }}
              formatter={(value: number, name: string) => [value, name]}
            />
          </PieChart>
        </div>
        <div className="flex-1 w-full space-y-1.5">
          {data.slice(0, 6).map((entry, i) => (
            <div key={entry.name} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: getColor(i, entry.name) }} />
              <span className="text-[10px] text-gray-600 flex-1 min-w-0 truncate">{entry.name}</span>
              <span className="text-[10px] font-bold text-gray-800 flex-shrink-0">{entry.value}</span>
              <span className="text-[9px] text-gray-400 flex-shrink-0">
                {Math.round((entry.value / companies.length) * 100)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Dashboard({ onSelectCompany, onNavigate }: DashboardProps) {
  const { companies, recentActivities, teamTasks } = useData();
  const activeDeals = companies.filter(c => !['Invested', 'Passed', 'Watchlist'].includes(c.stage));
  const ddDeals = companies.filter(c => c.stage === 'Due Diligence');
  const icDeals = companies.filter(c => c.stage === 'IC Review');
  const portfolioCompanies = companies.filter(c => c.stage === 'Invested');
  const highConviction = companies.filter(c => c.convictionLevel === 'High' && !['Invested', 'Passed'].includes(c.stage));
  const watchlist = companies.filter(c => c.stage === 'Watchlist' || c.stage === 'Passed');
  const overdueTasks = teamTasks.filter(t => t.status !== 'Completed' && new Date(t.dueDate) < new Date('2026-05-28'));
  const missingDocs = 4;

  const stageCounts = STAGE_ORDER.map(stage => ({
    stage,
    count: companies.filter(c => c.stage === stage).length,
  }));

  const priorityDeals = companies
    .filter(c => c.priority === 'High' && !['Invested', 'Passed'].includes(c.stage))
    .slice(0, 3);

  const portfolioSnapshot = portfolioCompanies.slice(0, 3);

  const actionAlerts = [
    { id: 1, title: 'Missing DD documents', company: 'FinVault', severity: 'Urgent', owner: 'Amara Diallo', dueDate: 'Due 06 Jun', action: 'Open DD' },
    { id: 2, title: 'IC vote overdue', company: 'CognifyAI', severity: 'Action Required', owner: 'Kwame A.', dueDate: 'Overdue', action: 'Open IC Review' },
    { id: 3, title: 'Runway below 6 months', company: 'Portfolio Company', severity: 'Urgent', owner: 'James Okonkwo', dueDate: 'Review Now', action: 'Open Portfolio' },
    { id: 4, title: 'Founder follow-up due this week', company: 'InsurFlow', severity: 'Watch', owner: 'Fatima Sy', dueDate: 'Due 09 Jun', action: 'Create Task' }
  ];

  return (
    <div className="p-4 md:p-6 space-y-5" style={{ background: '#F8F9FB', minHeight: '100%' }}>
      {/* Row 1: Compact KPI Summary Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        <CompactKPICard label="Active Deals" value={activeDeals.length} icon={<Activity size={14} />} color="#7030A0" onClick={() => onNavigate('pipeline')} />
        <CompactKPICard label="Due Diligence" value={ddDeals.length} icon={<CheckCircle2 size={14} />} color="#7030A0" onClick={() => onNavigate('pipeline')} />
        <CompactKPICard label="IC Review" value={icDeals.length} icon={<Star size={14} />} color="#7030A0" onClick={() => onNavigate('pipeline')} />
        <CompactKPICard label="Portfolio Cos." value={portfolioCompanies.length} icon={<TrendingUp size={14} />} color="#005128" onClick={() => onNavigate('portfolio')} />
        <CompactKPICard label="Overdue Actions" value={overdueTasks.length} icon={<Clock size={14} />} color="#EF4444" />
        <CompactKPICard label="Missing Docs" value={missingDocs} icon={<FileX size={14} />} color="#EF4444" />
        <CompactKPICard label="High Conviction" value={highConviction.length} icon={<Star size={14} />} color="#005128" />
        <CompactKPICard label="Watch / Passed" value={watchlist.length} icon={<Eye size={14} />} color="#9CA3AF" />
      </div>

      {/* Row 2: Action Required + Priority Deals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Action Required */}
        <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-gray-900">Action Required</h3>
            <button className="text-[10px] font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1">
              View All Alerts <ArrowRight size={10} />
            </button>
          </div>
          <div className="space-y-2">
            {actionAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors border border-gray-100"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-bold text-gray-900">{alert.title}</span>
                    <span
                      className={`text-[9px] px-2 py-0.5 rounded-full font-bold ${
                        alert.severity === 'Urgent' ? 'bg-red-100 text-red-700' :
                        alert.severity === 'Action Required' ? 'bg-purple-100 text-purple-700' :
                        'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {alert.severity}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-gray-600">
                    <span className="font-medium">{alert.company}</span>
                    <span className="text-gray-300">•</span>
                    <span>{alert.owner}</span>
                    <span className="text-gray-300">•</span>
                    <span className={alert.dueDate.includes('Overdue') ? 'text-red-600 font-bold' : ''}>{alert.dueDate}</span>
                  </div>
                </div>
                <button className="text-[10px] font-bold text-purple-600 hover:text-purple-700 px-3 py-1.5 rounded border border-purple-200 hover:border-purple-300 whitespace-nowrap">
                  {alert.action}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Deals */}
        <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-gray-900">Priority Deals</h3>
            <button
              onClick={() => onNavigate('pipeline')}
              className="text-[10px] font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1"
            >
              View All Pipeline <ArrowRight size={10} />
            </button>
          </div>
          <div className="space-y-3">
            {priorityDeals.map((company) => (
              <div
                key={company.id}
                onClick={() => onSelectCompany(company.id)}
                className="p-3 rounded-lg border border-gray-100 hover:border-purple-200 hover:bg-purple-50/30 cursor-pointer transition-all"
              >
                <div className="flex items-start gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0" style={{ background: company.logoColor }}>
                    {company.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-bold text-gray-900">{company.name}</span>
                      <span className="text-[10px] text-gray-500">{company.sector}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <StatusBadge status={company.stage} size="sm" />
                      <RiskBadge level={company.riskLevel} />
                      <span className="text-[10px] font-bold text-gray-700">{company.overallScore.toFixed(1)}</span>
                      <Avatar initials={company.dealOwnerInitials} color={company.logoColor} />
                    </div>
                  </div>
                </div>
                <div className="ml-11 flex items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] text-gray-600 mb-0.5">
                      <strong>Next Action:</strong> {company.nextStep}
                    </div>
                    <div className="text-[9px] text-gray-500">
                      <strong>Due:</strong> {company.dueDate}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button className="text-[9px] font-bold text-purple-600 hover:text-purple-700 px-2 py-1 rounded border border-purple-200">
                      Open
                    </button>
                    <button className="text-[9px] font-bold text-gray-600 hover:text-gray-700 px-2 py-1 rounded border border-gray-200">
                      Task
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Investment Funnel + Company Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-5">
        {/* Investment Funnel */}
        <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-gray-900">Investment Funnel</h3>
            <span className="text-[10px] text-gray-500">{companies.length} total companies</span>
          </div>
          <div className="space-y-2">
            {(() => {
              const FUNNEL_STAGES = ['Sourced', 'Intro Call', 'Group Call', 'Due Diligence', 'IC Review', 'Watchlist', 'Portfolio'];
              const funnelData = FUNNEL_STAGES.map(stage => {
                const actualStage = stage === 'Portfolio' ? 'Invested' : stage;
                return {
                  stage,
                  count: companies.filter(c => c.stage === actualStage).length
                };
              });
              const maxCount = Math.max(...funnelData.map(s => s.count), 1);

              return funnelData.map((entry, i) => {
                const pct = (entry.count / maxCount) * 100;
                const colorKey = entry.stage === 'Portfolio' ? 'Invested' : entry.stage;
                return (
                  <div
                    key={i}
                    onClick={() => onNavigate('pipeline')}
                    className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
                  >
                    <span className="text-[10px] text-gray-600 w-24 text-right flex-shrink-0 font-medium">{entry.stage}</span>
                    <div className="flex-1 h-7 bg-gray-100 rounded-lg overflow-hidden">
                      {entry.count > 0 && (
                        <div
                          className="h-full rounded-lg flex items-center px-3 transition-all"
                          style={{ width: `${Math.max(pct, 10)}%`, background: STAGE_COLORS[colorKey] || '#94A3B8' }}
                        >
                          <span className="text-[11px] font-bold text-white">{entry.count}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              });
            })()}
          </div>
        </div>

        {/* Company Breakdown */}
        <CompanyBreakdownChart companies={companies} />
      </div>

      {/* Row 4: Portfolio Snapshot + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-[65%_35%] gap-5">
        {/* Portfolio Snapshot */}
        <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-gray-900">Portfolio Snapshot</h3>
            <button
              onClick={() => onNavigate('portfolio')}
              className="text-[10px] font-bold text-green-700 hover:text-green-800 flex items-center gap-1"
            >
              View Full Portfolio <ArrowRight size={10} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left pb-2 pr-4 text-[10px] text-gray-600 font-bold">Company</th>
                  <th className="text-left pb-2 pr-4 text-[10px] text-gray-600 font-bold">Investment Date</th>
                  <th className="text-left pb-2 pr-4 text-[10px] text-gray-600 font-bold">Ownership</th>
                  <th className="text-left pb-2 pr-4 text-[10px] text-gray-600 font-bold">Latest Revenue</th>
                  <th className="text-left pb-2 pr-4 text-[10px] text-gray-600 font-bold">Runway</th>
                  <th className="text-left pb-2 pr-4 text-[10px] text-gray-600 font-bold">Health</th>
                  <th className="text-left pb-2 pr-4 text-[10px] text-gray-600 font-bold">Next Action</th>
                  <th className="text-left pb-2 pr-4 text-[10px] text-gray-600 font-bold">Last Update</th>
                </tr>
              </thead>
              <tbody>
                {portfolioSnapshot.map((co) => {
                  const lowRunway = co.runway?.includes('month') && parseInt(co.runway) < 6;
                  return (
                    <tr
                      key={co.id}
                      onClick={() => onSelectCompany(co.id)}
                      className={`border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors ${
                        lowRunway ? 'bg-red-50/30' : ''
                      }`}
                    >
                      <td className="py-2.5 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded flex items-center justify-center text-white text-[9px] font-bold" style={{ background: co.logoColor }}>
                            {co.initials}
                          </div>
                          <span className="text-[11px] font-bold text-gray-900">{co.name}</span>
                        </div>
                      </td>
                      <td className="py-2.5 pr-4 text-[10px] text-gray-600">{co.investmentDate}</td>
                      <td className="py-2.5 pr-4 text-[10px] font-bold text-gray-800">{co.ownership}%</td>
                      <td className="py-2.5 pr-4 text-[10px] text-gray-600">{co.latestRevenue}</td>
                      <td className="py-2.5 pr-4">
                        <span className={`text-[10px] font-medium ${lowRunway ? 'text-red-600' : 'text-gray-600'}`}>
                          {co.runway}
                        </span>
                      </td>
                      <td className="py-2.5 pr-4">
                        <StatusBadge status={co.healthStatus || 'Green'} size="sm" />
                      </td>
                      <td className="py-2.5 pr-4 text-[10px] text-gray-600 max-w-[200px]">{co.nextSupportAction}</td>
                      <td className="py-2.5 pr-4 text-[10px] text-gray-500">{co.lastUpdated}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-gray-900">Recent Activity</h3>
          </div>
          <div className="space-y-3">
            {recentActivities.slice(0, 8).map((activity) => (
              <div key={activity.id} className="flex items-start gap-2.5">
                <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 bg-purple-600" />
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-gray-700 leading-snug mb-0.5">{activity.description}</p>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[9px] text-gray-600 font-medium">{activity.company}</span>
                    <span className="text-[9px] text-gray-300">·</span>
                    <span className="text-[9px] text-gray-500">{activity.date}</span>
                    {activity.actionLabel && (
                      <>
                        <span className="text-[9px] text-gray-300">·</span>
                        <button className="text-[9px] text-purple-600 hover:text-purple-700 font-bold">
                          {activity.actionLabel}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
