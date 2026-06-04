import React, { useState } from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle2, DollarSign, Users, Zap } from 'lucide-react';
import { portfolioUpdates } from './mockData';
import { useData } from '../context/DataContext';
import { StatusBadge, RiskBadge } from './StatusBadge';

interface PortfolioProps {
  onSelectCompany: (id: string) => void;
}

const SUPPORT_TRACKER = [
  { company: 'RetailSense', type: 'Customer Introduction', owner: 'Amara Diallo', contact: 'TotalEnergies SA', date: '2026-05-20', status: 'In Progress', outcome: 'Meeting scheduled June 5', followUp: 'Yes' },
  { company: 'EnterpriseIQ', type: 'Investor Introduction', owner: 'Kwame Asante', contact: 'Gulf Capital', date: '2026-04-15', status: 'Completed', outcome: 'Term sheet discussion initiated', followUp: 'No' },
  { company: 'MedVault', type: 'Fundraising Support', owner: 'Amara Diallo', contact: 'IFC Healthcare Division', date: '2026-05-01', status: 'In Progress', outcome: 'Intro email sent', followUp: 'Yes' },
  { company: 'EnterpriseIQ', type: 'Bank Introduction', owner: 'James Okonkwo', contact: 'Emirates NBD', date: '2026-03-10', status: 'Completed', outcome: 'Account opened, credit line extended', followUp: 'No' },
];

const FOLLOW_ON = [
  { company: 'EnterpriseIQ', round: 'Series C', newVal: '$90M pre-money', ownership: '3.5%', proposed: '$750K', proRata: 'Yes', performance: 'Strong — 50% revenue growth', recommendation: 'Follow-on' },
  { company: 'RetailSense', round: 'Series B', newVal: '$55M pre-money', ownership: '4.8%', proposed: '$500K', proRata: 'Yes', performance: 'Good — 18% MoM growth', recommendation: 'Follow-on' },
  { company: 'MedVault', round: 'Series B', newVal: '$40M pre-money', ownership: '5.2%', proposed: 'TBD', proRata: 'Yes', performance: 'Moderate — runway concern', recommendation: 'Hold' },
];

function KPICard({ label, value, icon, color, sub }: { label: string; value: string | number; icon: React.ReactNode; color: string; sub?: string }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between mb-2">
        <div className="p-2 rounded-lg" style={{ background: color + '18' }}>
          <span style={{ color }}>{icon}</span>
        </div>
      </div>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
      <div className="text-xs text-gray-500 mt-0.5">{label}</div>
      {sub && <div className="text-xs mt-0.5" style={{ color }}>{sub}</div>}
    </div>
  );
}

export function Portfolio({ onSelectCompany }: PortfolioProps) {
  const { companies } = useData();
  const portfolio = companies.filter(c => c.stage === 'Invested');
  const [selectedCo, setSelectedCo] = useState<string | null>(null);
  const activeCoId = selectedCo || portfolio[0]?.id;
  const [activeTab, setActiveTab] = useState<'overview' | 'updates' | 'support' | 'follow-on'>('overview');

  const activeCompany = portfolio.find(c => c.id === activeCoId);

  const healthCounts = {
    Green: portfolio.filter(c => c.healthStatus === 'Green' || c.healthStatus === undefined).length, // default fallback
    Yellow: portfolio.filter(c => c.healthStatus === 'Yellow').length,
    Red: portfolio.filter(c => c.healthStatus === 'Red').length,
  };

  return (
    <div className="flex flex-col h-full" style={{ background: '#F8F9FB', fontFamily: 'Inter, sans-serif' }}>
      {/* KPI Row */}
      <div className="p-5 pb-0">
        <div className="grid grid-cols-8 gap-3 mb-5">
          <KPICard label="Total Portfolio" value={portfolio.length} icon={<TrendingUp size={16} />} color="#005128" />
          <KPICard label="Active" value={portfolio.length} icon={<Zap size={16} />} color="#005128" />
          <KPICard label="Updates Received" value={2} icon={<CheckCircle2 size={16} />} color="#005128" sub="This month" />
          <KPICard label="Missing Updates" value={1} icon={<AlertTriangle size={16} />} color="#EF4444" sub="Overdue" />
          <KPICard label="Runway < 12mo" value={1} icon={<TrendingDown size={16} />} color="#EF4444" sub="MedVault" />
          <KPICard label="Fundraising Now" value={1} icon={<DollarSign size={16} />} color="#7030A0" />
          <KPICard label={`Health: ${healthCounts.Green}🟢 ${healthCounts.Yellow}🟡 ${healthCounts.Red}🔴`} value="" icon={<Users size={16} />} color="#005128" />
          <KPICard label="Need Support" value={2} icon={<Users size={16} />} color="#F59E0B" />
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-y border-gray-100 px-5 flex items-center gap-0">
        {([
          { key: 'overview', label: 'Portfolio Overview' },
          { key: 'updates', label: 'Monthly Updates' },
          { key: 'support', label: 'Support Tracker' },
          { key: 'follow-on', label: 'Follow-on Tracker' },
        ] as const).map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-3 text-xs border-b-2 transition-colors ${activeTab === tab.key ? 'border-green-600 font-medium' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            style={{ color: activeTab === tab.key ? '#005128' : undefined }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-5">
        {activeTab === 'overview' && (
          <div className="space-y-4">
            {/* Portfolio table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50">
                      {['Company', 'Sector', 'Invested', 'Amount', 'Ownership', 'Entry Val.', 'Latest Val.', 'Revenue', 'Growth', 'Burn', 'Runway', 'Last Update', 'Health', 'Next Action'].map(h => (
                        <th key={h} className="text-left px-3 py-2.5 text-xs font-semibold text-gray-500 whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {portfolio.map(co => (
                      <tr
                        key={co.id}
                        onClick={() => { setSelectedCo(co.id); onSelectCompany(co.id); }}
                        className="border-b border-gray-50 hover:bg-green-50/20 cursor-pointer transition-colors"
                      >
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-[10px] font-bold" style={{ background: co.logoColor }}>
                              {co.initials}
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-gray-900">{co.name}</div>
                              <div className="text-[10px] text-gray-400">{co.dealOwner.split(' ')[0]}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3 text-xs text-gray-600 whitespace-nowrap">{co.sector}</td>
                        <td className="px-3 py-3 text-xs text-gray-600 whitespace-nowrap">{co.investmentDate}</td>
                        <td className="px-3 py-3 text-xs font-medium text-gray-800 whitespace-nowrap">{co.amountInvested}</td>
                        <td className="px-3 py-3 text-xs font-medium text-gray-800 whitespace-nowrap">{co.ownership}%</td>
                        <td className="px-3 py-3 text-xs text-gray-600 whitespace-nowrap">{co.entryValuation}</td>
                        <td className="px-3 py-3 text-xs font-medium text-green-700 whitespace-nowrap">{co.latestValuation}</td>
                        <td className="px-3 py-3 text-xs text-gray-700 whitespace-nowrap">{co.latestRevenue}</td>
                        <td className="px-3 py-3 text-xs text-gray-700 whitespace-nowrap">{co.growthRate}</td>
                        <td className="px-3 py-3 text-xs text-gray-600 whitespace-nowrap">{co.burnRate}</td>
                        <td className="px-3 py-3 whitespace-nowrap">
                          <span className={`text-xs font-medium ${
                            parseInt(co.runway || '0') < 12 ? 'text-red-600' :
                            parseInt(co.runway || '0') < 18 ? 'text-amber-600' : 'text-green-600'
                          }`}>{co.runway}</span>
                        </td>
                        <td className="px-3 py-3 text-xs text-gray-500 whitespace-nowrap">{co.lastUpdated}</td>
                        <td className="px-3 py-3 whitespace-nowrap">
                          <StatusBadge status={co.healthStatus || 'Green'} />
                        </td>
                        <td className="px-3 py-3 text-xs text-gray-500 max-w-[180px] truncate">{co.nextSupportAction}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Detail panel for selected company */}
            {activeCompany && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm" style={{ background: activeCompany.logoColor }}>
                    {activeCompany.initials}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-gray-900">{activeCompany.name}</h3>
                    <p className="text-xs text-gray-500">{activeCompany.description}</p>
                  </div>
                  <StatusBadge status={activeCompany.healthStatus || 'Green'} size="md" />
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { label: 'Entry Valuation', value: activeCompany.entryValuation },
                    { label: 'Latest Valuation', value: activeCompany.latestValuation, highlight: true },
                    { label: 'Our Ownership', value: `${activeCompany.ownership}%` },
                    { label: 'Amount Invested', value: activeCompany.amountInvested },
                    { label: 'Current Revenue', value: activeCompany.latestRevenue },
                    { label: 'Monthly Burn', value: activeCompany.burnRate },
                    { label: 'Cash Balance', value: activeCompany.cashBalance },
                    { label: 'Runway', value: activeCompany.runway, alert: parseInt(activeCompany.runway || '0') < 12 },
                  ].map(item => (
                    <div key={item.label} className={`p-3 rounded-lg ${item.alert ? 'bg-red-50 border border-red-200' : item.highlight ? 'bg-green-50 border border-green-200' : 'bg-gray-50'}`}>
                      <div className="text-xs text-gray-500 mb-0.5">{item.label}</div>
                      <div className={`text-sm font-semibold ${item.alert ? 'text-red-700' : item.highlight ? 'text-green-700' : 'text-gray-900'}`}>{item.value}</div>
                    </div>
                  ))}
                </div>
                {activeCompany.nextSupportAction && (
                  <div className="mt-3 p-3 rounded-lg bg-amber-50 border border-amber-100">
                    <span className="text-xs font-semibold text-amber-800">Next Support Action: </span>
                    <span className="text-xs text-amber-700">{activeCompany.nextSupportAction}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'updates' && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 border-b border-gray-100">
                <h3 className="text-sm font-semibold text-gray-800">Monthly Update Tracker — MedVault</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-50 bg-gray-50">
                      {['Month', 'Revenue', 'MoM %', 'Cash', 'Burn', 'Runway', 'Key Wins', 'Key Challenges', 'Fundraising', 'Support Needed', 'Health'].map(h => (
                        <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-gray-500 whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {portfolioUpdates.map((update, i) => (
                      <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                        <td className="px-3 py-2.5 text-xs font-medium text-gray-800 whitespace-nowrap">{update.month}</td>
                        <td className="px-3 py-2.5 text-xs text-gray-700 whitespace-nowrap">{update.revenue}</td>
                        <td className="px-3 py-2.5 text-xs font-medium text-green-600 whitespace-nowrap">{update.momGrowth}</td>
                        <td className="px-3 py-2.5 text-xs text-gray-600 whitespace-nowrap">{update.cashBalance}</td>
                        <td className="px-3 py-2.5 text-xs text-gray-600 whitespace-nowrap">{update.burnRate}</td>
                        <td className="px-3 py-2.5 text-xs font-medium text-amber-600 whitespace-nowrap">{update.runway}</td>
                        <td className="px-3 py-2.5 text-xs text-gray-500 max-w-[160px] truncate">{update.wins}</td>
                        <td className="px-3 py-2.5 text-xs text-gray-500 max-w-[160px] truncate">{update.challenges}</td>
                        <td className="px-3 py-2.5 text-xs text-gray-500 max-w-[100px] truncate">{update.fundraising}</td>
                        <td className="px-3 py-2.5 text-xs text-gray-500 max-w-[140px] truncate">{update.supportNeeded}</td>
                        <td className="px-3 py-2.5 whitespace-nowrap"><StatusBadge status={update.healthStatus} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'support' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-gray-800">Portfolio Support Tracker</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-50 bg-gray-50">
                    {['Company', 'Support Type', 'Owner', 'Contact Introduced', 'Date', 'Status', 'Outcome', 'Follow-up'].map(h => (
                      <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-gray-500 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SUPPORT_TRACKER.map((item, i) => (
                    <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="px-3 py-2.5 text-xs font-medium text-gray-800 whitespace-nowrap">{item.company}</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium bg-purple-100 text-purple-800">{item.type}</span>
                      </td>
                      <td className="px-3 py-2.5 text-xs text-gray-600 whitespace-nowrap">{item.owner}</td>
                      <td className="px-3 py-2.5 text-xs text-gray-600 whitespace-nowrap">{item.contact}</td>
                      <td className="px-3 py-2.5 text-xs text-gray-500 whitespace-nowrap">{item.date}</td>
                      <td className="px-3 py-2.5 whitespace-nowrap"><StatusBadge status={item.status} /></td>
                      <td className="px-3 py-2.5 text-xs text-gray-500 max-w-[200px] truncate">{item.outcome}</td>
                      <td className="px-3 py-2.5 text-xs font-medium whitespace-nowrap" style={{ color: item.followUp === 'Yes' ? '#EF4444' : '#9CA3AF' }}>{item.followUp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'follow-on' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-gray-800">Follow-on Investment Tracker</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-50 bg-gray-50">
                    {['Company', 'Round', 'New Valuation', 'Ownership', 'Proposed', 'Pro-Rata', 'Performance', 'Recommendation'].map(h => (
                      <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-gray-500 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {FOLLOW_ON.map((item, i) => (
                    <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="px-3 py-2.5 text-xs font-medium text-gray-800 whitespace-nowrap">{item.company}</td>
                      <td className="px-3 py-2.5 text-xs text-gray-600 whitespace-nowrap">{item.round}</td>
                      <td className="px-3 py-2.5 text-xs font-medium text-gray-800 whitespace-nowrap">{item.newVal}</td>
                      <td className="px-3 py-2.5 text-xs text-gray-600 whitespace-nowrap">{item.ownership}</td>
                      <td className="px-3 py-2.5 text-xs font-medium text-gray-800 whitespace-nowrap">{item.proposed}</td>
                      <td className="px-3 py-2.5 text-xs font-medium whitespace-nowrap" style={{ color: item.proRata === 'Yes' ? '#005128' : '#9CA3AF' }}>{item.proRata}</td>
                      <td className="px-3 py-2.5 text-xs text-gray-500 max-w-[180px] truncate">{item.performance}</td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${item.recommendation === 'Follow-on' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                          {item.recommendation}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
