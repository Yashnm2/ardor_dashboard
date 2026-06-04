import React, { useState } from 'react';
import {
  Search, Filter, FileText, TrendingUp, AlertTriangle, Clock,
  CheckCircle2, Eye, MoreVertical, ArrowRight, FileEdit, Download,
  Star, ChevronDown, X
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { StatusBadge, RiskBadge } from './StatusBadge';

interface CompanyReportsProps {
  onSelectCompany: (id: string) => void;
}

function KPICard({
  label, value, icon, color, onClick
}: {
  label: string; value: number; icon: React.ReactNode; color: string; onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl p-4 shadow-sm border border-gray-100 ${onClick ? 'cursor-pointer hover:shadow-md' : ''} transition-shadow`}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="p-2 rounded-lg" style={{ background: color + '18' }}>
          <span style={{ color }}>{icon}</span>
        </div>
      </div>
      <div className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>{value}</div>
      <div className="text-xs text-gray-500 mt-0.5" style={{ fontFamily: 'Inter, sans-serif' }}>{label}</div>
    </div>
  );
}

function RecommendationBadge({ recommendation }: { recommendation: string }) {
  const colors: Record<string, { bg: string; text: string }> = {
    Proceed: { bg: '#D1FAE5', text: '#065F46' },
    Watch: { bg: '#FEF3C7', text: '#92400E' },
    Pass: { bg: '#FEE2E2', text: '#991B1B' },
    Invested: { bg: '#DBEAFE', text: '#1E40AF' },
  };
  const style = colors[recommendation] || colors.Watch;
  return (
    <span
      className="px-2 py-1 rounded-md text-[10px] font-semibold"
      style={{ background: style.bg, color: style.text }}
    >
      {recommendation}
    </span>
  );
}

function MemoStatusBadge({ status }: { status: string }) {
  const colors: Record<string, { bg: string; text: string }> = {
    'Not Started': { bg: '#F3F4F6', text: '#6B7280' },
    'Drafting': { bg: '#E0E7FF', text: '#4338CA' },
    'Ready for Review': { bg: '#FEF3C7', text: '#92400E' },
    'Finalized': { bg: '#D1FAE5', text: '#065F46' },
  };
  const style = colors[status] || colors['Not Started'];
  return (
    <span
      className="px-2 py-1 rounded-md text-[10px] font-medium"
      style={{ background: style.bg, color: style.text }}
    >
      {status}
    </span>
  );
}

function DDStatusBadge({ status }: { status: string }) {
  const colors: Record<string, { bg: string; text: string }> = {
    'Not Started': { bg: '#F3F4F6', text: '#6B7280' },
    'In Progress': { bg: '#DBEAFE', text: '#1E40AF' },
    'Issues Found': { bg: '#FEE2E2', text: '#991B1B' },
    'Cleared': { bg: '#D1FAE5', text: '#065F46' },
    'Ready for IC': { bg: '#E0E7FF', text: '#4338CA' },
  };
  const style = colors[status] || colors['Not Started'];
  return (
    <span
      className="px-2 py-1 rounded-md text-[10px] font-medium"
      style={{ background: style.bg, color: style.text }}
    >
      {status}
    </span>
  );
}

export function CompanyReports({ onSelectCompany }: CompanyReportsProps) {
  const { companies } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState('All');
  const [recommendationFilter, setRecommendationFilter] = useState('All');
  const [memoStatusFilter, setMemoStatusFilter] = useState('All');
  const [ownerFilter, setOwnerFilter] = useState('All');
  const [showMoreFilters, setShowMoreFilters] = useState(false);

  // Derive memo status from company data
  const getReportStatus = (company: any) => {
    if (company.stage === 'Invested') return 'Finalized';
    if (company.stage === 'IC Review') return 'Ready for Review';
    if (['Due Diligence', 'Term Negotiation'].includes(company.stage)) return 'Drafting';
    if (['Group Call', 'Pre-Memo'].includes(company.stage)) return 'Not Started';
    if (company.stage === 'Sourced' || company.stage === 'Intro Call') return 'Not Started';
    return 'Not Started';
  };

  const getDDStatus = (company: any) => {
    if (company.ddStatus) return company.ddStatus;
    if (company.stage === 'Due Diligence') return 'In Progress';
    if (company.stage === 'IC Review' || company.stage === 'Term Negotiation') return 'Ready for IC';
    if (company.stage === 'Invested') return 'Cleared';
    return 'Not Started';
  };

  const getProgressLabel = (company: any) => {
    if (company.stage === 'Invested') return 'Invested';
    if (company.stage === 'IC Review') return 'Ready for IC';
    if (company.stage === 'Due Diligence') return 'DD In Progress';
    if (company.stage === 'Term Negotiation') return 'Term Negotiation';
    if (company.stage === 'Pre-Memo' || company.stage === 'Group Call') return 'Early Stage';
    return 'Sourced';
  };

  // Enhanced company data
  const companiesWithReportData = companies.map(c => ({
    ...c,
    reportStatus: getReportStatus(c),
    ddStatusDerived: getDDStatus(c),
    progressLabel: getProgressLabel(c),
    lastViewedDate: '2026-05-26', // Mock data
  }));

  // KPI calculations
  const totalReports = companies.length;
  const reportsUpdatedThisWeek = companies.filter(c =>
    new Date(c.lastUpdated) >= new Date('2026-05-25')
  ).length;
  const reportsInDD = companies.filter(c => c.stage === 'Due Diligence').length;
  const memosInProgress = companies.filter(c =>
    ['Drafting', 'Ready for Review'].includes(getReportStatus(c))
  ).length;
  const reportsReadyForIC = companies.filter(c => c.stage === 'IC Review').length;
  const needsAttention = companies.filter(c =>
    (c.missingDocuments && c.missingDocuments > 0) ||
    c.ddStatus === 'Blocked' ||
    (c.stage === 'IC Review' && !c.ddStatus)
  ).length;

  // Recently viewed reports (top 4 active deals)
  const recentReports = companiesWithReportData
    .filter(c => !['Passed', 'Watchlist'].includes(c.stage))
    .sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime())
    .slice(0, 4);

  // Filtered reports
  const filteredReports = companiesWithReportData.filter(c => {
    if (searchQuery && !c.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !c.sector.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (stageFilter !== 'All' && c.stage !== stageFilter) return false;
    if (recommendationFilter !== 'All' && c.recommendation !== recommendationFilter) return false;
    if (memoStatusFilter !== 'All' && getReportStatus(c) !== memoStatusFilter) return false;
    if (ownerFilter !== 'All' && c.dealOwner !== ownerFilter) return false;
    return true;
  });

  // Needs attention items
  const needsAttentionItems = [
    { company: 'FinVault', issue: '3 missing DD documents', priority: 'High', owner: 'Amara Diallo', companyId: 'c1' },
    { company: 'CognifyAI', issue: 'IC memo awaiting partner review', priority: 'High', owner: 'James Okonkwo', companyId: 'c2' },
    { company: 'InsurFlow', issue: 'Recommendation not updated after group call', priority: 'Medium', owner: 'Fatima Sy', companyId: 'c3' },
    { company: 'ClimateGrid', issue: 'Term summary requires confirmation', priority: 'Medium', owner: 'James Okonkwo', companyId: 'c7' },
  ];

  const clearFilters = () => {
    setSearchQuery('');
    setStageFilter('All');
    setRecommendationFilter('All');
    setMemoStatusFilter('All');
    setOwnerFilter('All');
  };

  const hasActiveFilters = searchQuery || stageFilter !== 'All' || recommendationFilter !== 'All' ||
                           memoStatusFilter !== 'All' || ownerFilter !== 'All';

  return (
    <div className="p-4 md:p-6 space-y-5 md:space-y-6" style={{ background: '#F8F9FB', minHeight: '100%', fontFamily: 'Inter, sans-serif' }}>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <KPICard label="Total Company Reports" value={totalReports} icon={<FileText size={16} />} color="#7030A0" />
        <KPICard label="Updated This Week" value={reportsUpdatedThisWeek} icon={<TrendingUp size={16} />} color="#005128" />
        <KPICard label="Reports in Due Diligence" value={reportsInDD} icon={<Search size={16} />} color="#F59E0B" />
        <KPICard label="Memos In Progress" value={memosInProgress} icon={<FileEdit size={16} />} color="#0284C7" />
        <KPICard label="Ready for IC" value={reportsReadyForIC} icon={<CheckCircle2 size={16} />} color="#7030A0" />
        <KPICard label="Needs Attention" value={needsAttention} icon={<AlertTriangle size={16} />} color="#EF4444" />
      </div>

      {/* Recently Viewed Reports */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-800">Recently Updated</h3>
          <button className="text-xs font-medium flex items-center gap-1" style={{ color: '#7030A0' }}>
            View all <ArrowRight size={12} />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {recentReports.map((company) => (
            <div
              key={company.id}
              onClick={() => onSelectCompany(company.id)}
              className="p-4 rounded-xl border border-gray-100 hover:border-purple-200 hover:bg-purple-50/30 cursor-pointer transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                    style={{ background: company.logoColor }}
                  >
                    {company.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{company.name}</div>
                    <div className="text-xs text-gray-500">{company.sector}</div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <StatusBadge status={company.stage} size="sm" />
                <RecommendationBadge recommendation={company.recommendation} />
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-gray-700">Score: {company.overallScore.toFixed(1)}</span>
                <span className="text-gray-400">{company.progressLabel}</span>
              </div>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100">
                <span className="text-[10px] text-gray-400">{company.dealOwner}</span>
                <span className="text-[10px] text-gray-400">{company.lastUpdated}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Needs Attention Panel */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-800">Needs Attention</h3>
          <span className="text-xs text-gray-400">{needsAttentionItems.length} items</span>
        </div>
        <div className="space-y-2.5">
          {needsAttentionItems.map((item, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-gray-900">{item.company}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                      item.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {item.priority}
                  </span>
                </div>
                <p className="text-xs text-gray-600">{item.issue}</p>
                <span className="text-[10px] text-gray-400 mt-1 block">{item.owner}</span>
              </div>
              <button
                onClick={() => onSelectCompany(item.companyId)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                style={{ background: '#7030A0' }}
              >
                Review Now
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* All Company Reports */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-800">All Company Reports</h3>
        </div>

        {/* Filters */}
        <div className="mb-4 space-y-3">
          <div className="flex flex-wrap gap-3">
            {/* Search */}
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                <input
                  type="text"
                  placeholder="Search company reports..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400"
                />
              </div>
            </div>

            {/* Stage Filter */}
            <div className="min-w-[140px]">
              <select
                value={stageFilter}
                onChange={(e) => setStageFilter(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400"
              >
                <option value="All">Stage: All</option>
                <option value="Sourced">Sourced</option>
                <option value="Intro Call">Intro Call</option>
                <option value="Pre-Memo">Pre-Memo</option>
                <option value="Group Call">Group Call</option>
                <option value="Due Diligence">Due Diligence</option>
                <option value="IC Review">IC Review</option>
                <option value="Term Negotiation">Term Negotiation</option>
                <option value="Invested">Invested</option>
              </select>
            </div>

            {/* Recommendation Filter */}
            <div className="min-w-[160px]">
              <select
                value={recommendationFilter}
                onChange={(e) => setRecommendationFilter(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400"
              >
                <option value="All">Recommendation: All</option>
                <option value="Proceed">Proceed</option>
                <option value="Watch">Watch</option>
                <option value="Pass">Pass</option>
                <option value="Invested">Invested</option>
              </select>
            </div>

            {/* More Filters Toggle */}
            <button
              onClick={() => setShowMoreFilters(!showMoreFilters)}
              className="px-3 py-2 text-xs font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-1"
            >
              <Filter size={14} />
              More Filters
              <ChevronDown size={12} className={`transform transition-transform ${showMoreFilters ? 'rotate-180' : ''}`} />
            </button>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="px-3 py-2 text-xs font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-1"
              >
                <X size={14} />
                Clear Filters
              </button>
            )}
          </div>

          {/* Extended Filters */}
          {showMoreFilters && (
            <div className="flex flex-wrap gap-3 pt-3 border-t border-gray-100">
              <div className="min-w-[160px]">
                <select
                  value={memoStatusFilter}
                  onChange={(e) => setMemoStatusFilter(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400"
                >
                  <option value="All">Memo Status: All</option>
                  <option value="Not Started">Not Started</option>
                  <option value="Drafting">Drafting</option>
                  <option value="Ready for Review">Ready for Review</option>
                  <option value="Finalized">Finalized</option>
                </select>
              </div>
              <div className="min-w-[160px]">
                <select
                  value={ownerFilter}
                  onChange={(e) => setOwnerFilter(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400"
                >
                  <option value="All">Owner: All</option>
                  <option value="Amara Diallo">Amara Diallo</option>
                  <option value="James Okonkwo">James Okonkwo</option>
                  <option value="Fatima Sy">Fatima Sy</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Empty State */}
        {filteredReports.length === 0 ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <FileText className="text-gray-400" size={24} />
            </div>
            <h3 className="text-sm font-semibold text-gray-800 mb-1">No company reports match your current filters</h3>
            <p className="text-xs text-gray-500 mb-4">Try adjusting your search or filters</p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={clearFilters}
                className="px-4 py-2 text-xs font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Clear Filters
              </button>
              <button
                onClick={clearFilters}
                className="px-4 py-2 text-xs font-medium text-white rounded-lg hover:opacity-90 transition-opacity"
                style={{ background: '#7030A0' }}
              >
                View All Reports
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left pb-2 pr-4 text-[11px] text-gray-500 font-semibold">Company</th>
                    <th className="text-left pb-2 pr-4 text-[11px] text-gray-500 font-semibold">Sector</th>
                    <th className="text-left pb-2 pr-4 text-[11px] text-gray-500 font-semibold">Current Stage</th>
                    <th className="text-left pb-2 pr-4 text-[11px] text-gray-500 font-semibold">Recommendation</th>
                    <th className="text-left pb-2 pr-4 text-[11px] text-gray-500 font-semibold">Score</th>
                    <th className="text-left pb-2 pr-4 text-[11px] text-gray-500 font-semibold">Memo Status</th>
                    <th className="text-left pb-2 pr-4 text-[11px] text-gray-500 font-semibold">DD Status</th>
                    <th className="text-left pb-2 pr-4 text-[11px] text-gray-500 font-semibold">Owner</th>
                    <th className="text-left pb-2 pr-4 text-[11px] text-gray-500 font-semibold">Last Updated</th>
                    <th className="text-left pb-2 pr-4 text-[11px] text-gray-500 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReports.map((company) => (
                    <tr
                      key={company.id}
                      className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-2.5 pr-4">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-6 h-6 rounded flex items-center justify-center text-white text-[9px] font-bold"
                            style={{ background: company.logoColor }}
                          >
                            {company.initials}
                          </div>
                          <span className="text-xs font-medium text-gray-800">{company.name}</span>
                        </div>
                      </td>
                      <td className="py-2.5 pr-4 text-xs text-gray-600">{company.sector}</td>
                      <td className="py-2.5 pr-4">
                        <StatusBadge status={company.stage} size="sm" />
                      </td>
                      <td className="py-2.5 pr-4">
                        <RecommendationBadge recommendation={company.recommendation} />
                      </td>
                      <td className="py-2.5 pr-4 text-xs font-semibold text-gray-800">{company.overallScore.toFixed(1)}</td>
                      <td className="py-2.5 pr-4">
                        <MemoStatusBadge status={company.reportStatus} />
                      </td>
                      <td className="py-2.5 pr-4">
                        <DDStatusBadge status={company.ddStatusDerived} />
                      </td>
                      <td className="py-2.5 pr-4 text-xs text-gray-600">{company.dealOwner}</td>
                      <td className="py-2.5 pr-4 text-xs text-gray-500">{company.lastUpdated}</td>
                      <td className="py-2.5 pr-4">
                        <button
                          onClick={() => onSelectCompany(company.id)}
                          className="text-xs font-medium hover:opacity-80 transition-opacity"
                          style={{ color: '#7030A0' }}
                        >
                          Open Report
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile/Tablet Cards */}
            <div className="lg:hidden space-y-3">
              {filteredReports.map((company) => (
                <div
                  key={company.id}
                  onClick={() => onSelectCompany(company.id)}
                  className="p-4 rounded-xl border border-gray-100 hover:border-purple-200 hover:bg-purple-50/30 cursor-pointer transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                        style={{ background: company.logoColor }}
                      >
                        {company.initials}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{company.name}</div>
                        <div className="text-xs text-gray-500">{company.sector}</div>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-gray-700">{company.overallScore.toFixed(1)}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <StatusBadge status={company.stage} size="sm" />
                    <RecommendationBadge recommendation={company.recommendation} />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <MemoStatusBadge status={company.reportStatus} />
                    <DDStatusBadge status={company.ddStatusDerived} />
                  </div>
                  <div className="flex items-center justify-between text-xs border-t border-gray-100 pt-2">
                    <span className="text-gray-400">{company.dealOwner}</span>
                    <span className="text-gray-400">{company.lastUpdated}</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
