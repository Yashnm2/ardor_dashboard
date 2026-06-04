import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutGrid, List, Plus, Download, Filter, Search, ChevronDown, ArrowUpDown, X, ChevronRight, Save, Bookmark, MoreVertical, Edit2, Trash2, Star,
  FileText, MessageSquare, CheckSquare, ArrowRight, ChevronUp
} from 'lucide-react';
import { PIPELINE_STAGES } from './mockData';
import { useData } from '../context/DataContext';
import type { Company, Stage } from './mockData';
import { StatusBadge, RiskBadge, ScoreBadge, ConvictionDot } from './StatusBadge';

type GroupByOption = 'None' | 'Stage' | 'Sector' | 'Market' | 'Deal Owner' | 'Risk Level' | 'Priority' | 'Recommendation' | 'Funding Stage' | 'Overdue Status';

interface SavedView {
  id: string;
  name: string;
  description?: string;
  isDefault: boolean;
  config: {
    searchVal: string;
    sectorFilter: string;
    stageFilter: string;
    marketFilter: string;
    ownerFilter: string;
    riskFilter: string;
    groupBy: GroupByOption;
    subGroupBy: GroupByOption;
    viewMode: 'kanban' | 'table';
  };
}

interface GroupedCompanies {
  groupName: string;
  companies: Company[];
  highPriority: number;
  overdue: number;
  highRisk: number;
}

interface PipelineProps {
  onSelectCompany: (id: string) => void;
}

const STAGE_COLORS: Record<Stage, string> = {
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

function KanbanCard({ company, onClick }: { company: Company; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 hover:shadow-md hover:border-purple-200 cursor-pointer transition-all mb-2.5"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0" style={{ background: company.logoColor }}>
            {company.initials}
          </div>
          <div>
            <div className="text-xs font-semibold text-gray-900">{company.name}</div>
            <div className="text-[10px] text-gray-400">{company.sector}</div>
          </div>
        </div>
        <ScoreBadge score={company.overallScore} />
      </div>
      <p className="text-[10px] text-gray-500 mb-2 line-clamp-2">{company.description}</p>
      <div className="flex flex-wrap gap-1 mb-2">
        <RiskBadge level={company.riskLevel} />
      </div>
      <div className="flex items-center justify-between">
        <div className="text-[10px] text-gray-400">{company.roundSize} · {company.market}</div>
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-bold" style={{ background: company.logoColor }}>
            {company.dealOwnerInitials}
          </div>
        </div>
      </div>
      <div className="mt-1.5 pt-1.5 border-t border-gray-50">
        <p className="text-[10px] text-gray-500 truncate">→ {company.nextStep}</p>
      </div>
    </div>
  );
}

// Expandable row component for mobile/tablet
function ExpandableRowDetails({ company, onSelectCompany }: { company: Company; onSelectCompany: (id: string) => void }) {
  return (
    <div className="p-4 bg-gray-50 border-t border-gray-100 space-y-3">
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div>
          <span className="text-gray-500">Market:</span>
          <span className="ml-2 font-medium text-gray-900">{company.market}</span>
        </div>
        <div>
          <span className="text-gray-500">HQ:</span>
          <span className="ml-2 font-medium text-gray-900">{company.hq}</span>
        </div>
        <div>
          <span className="text-gray-500">Funding Stage:</span>
          <span className="ml-2 font-medium text-gray-900">{company.fundingStatus}</span>
        </div>
        <div>
          <span className="text-gray-500">Round Size:</span>
          <span className="ml-2 font-medium text-gray-900">{company.roundSize}</span>
        </div>
        <div>
          <span className="text-gray-500">Committed:</span>
          <span className="ml-2 font-medium text-gray-900">{company.allocation}</span>
        </div>
        <div>
          <span className="text-gray-500">Valuation:</span>
          <span className="ml-2 font-medium text-gray-900">{company.valuation}</span>
        </div>
        <div>
          <span className="text-gray-500">Revenue:</span>
          <span className="ml-2 font-medium text-gray-900">{company.revenue}</span>
        </div>
        <div>
          <span className="text-gray-500">Due Date:</span>
          <span className="ml-2 font-medium text-gray-900">{company.dueDate}</span>
        </div>
        <div>
          <span className="text-gray-500">Last Updated:</span>
          <span className="ml-2 font-medium text-gray-900">{company.lastUpdated}</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-200">
        <button
          onClick={() => onSelectCompany(company.id)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-[10px] font-bold text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <FileText size={12} /> Open Report
        </button>
        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-[10px] font-bold text-gray-700 hover:bg-gray-50 transition-colors">
          <MessageSquare size={12} /> Add Note
        </button>
        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-[10px] font-bold text-gray-700 hover:bg-gray-50 transition-colors">
          <CheckSquare size={12} /> Create Task
        </button>
        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-[10px] font-bold text-gray-700 hover:bg-gray-50 transition-colors">
          <ArrowRight size={12} /> Move Stage
        </button>
      </div>
    </div>
  );
}

export function Pipeline({ onSelectCompany }: PipelineProps) {
  const { companies } = useData();
  // View and filters
  const [view, setView] = useState<'kanban' | 'table'>('table');
  const [searchVal, setSearchVal] = useState('');
  const [sectorFilter, setSectorFilter] = useState('All');
  const [stageFilter, setStageFilter] = useState('All');
  const [marketFilter, setMarketFilter] = useState('All');
  const [ownerFilter, setOwnerFilter] = useState('All');
  const [riskFilter, setRiskFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [showMoreFilters, setShowMoreFilters] = useState(false);

  // Grouping
  const [groupBy, setGroupBy] = useState<GroupByOption>('None');
  const [subGroupBy, setSubGroupBy] = useState<GroupByOption>('None');
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [collapseAll, setCollapseAll] = useState(false);

  // Saved views
  const [savedViews, setSavedViews] = useState<SavedView[]>([
    {
      id: 'v1',
      name: 'All Active Deals',
      isDefault: true,
      config: {
        searchVal: '',
        sectorFilter: 'All',
        stageFilter: 'All',
        marketFilter: 'All',
        ownerFilter: 'All',
        riskFilter: 'All',
        groupBy: 'None',
        subGroupBy: 'None',
        viewMode: 'table'
      }
    },
    {
      id: 'v2',
      name: 'High Priority DD Deals',
      isDefault: false,
      config: {
        searchVal: '',
        sectorFilter: 'All',
        stageFilter: 'Due Diligence',
        marketFilter: 'All',
        ownerFilter: 'All',
        riskFilter: 'All',
        groupBy: 'Deal Owner',
        subGroupBy: 'Risk Level',
        viewMode: 'table'
      }
    },
    {
      id: 'v3',
      name: 'IC Review This Week',
      isDefault: false,
      config: {
        searchVal: '',
        sectorFilter: 'All',
        stageFilter: 'IC Review',
        marketFilter: 'All',
        ownerFilter: 'All',
        riskFilter: 'All',
        groupBy: 'None',
        subGroupBy: 'None',
        viewMode: 'table'
      }
    },
  ]);

  // Modals and dropdowns
  const [showSaveViewModal, setShowSaveViewModal] = useState(false);
  const [showMyViewsDropdown, setShowMyViewsDropdown] = useState(false);
  const [newViewName, setNewViewName] = useState('');
  const [newViewDescription, setNewViewDescription] = useState('');
  const [setAsDefault, setSetAsDefault] = useState(false);

  const myViewsRef = useRef<HTMLDivElement>(null);
  const moreFiltersRef = useRef<HTMLDivElement>(null);

  // Click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (myViewsRef.current && !myViewsRef.current.contains(event.target as Node)) {
        setShowMyViewsDropdown(false);
      }
      if (moreFiltersRef.current && !moreFiltersRef.current.contains(event.target as Node)) {
        setShowMoreFilters(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const sectors = ['All', ...Array.from(new Set(companies.map(c => c.sector)))];
  const markets = ['All', ...Array.from(new Set(companies.map(c => c.market)))];
  const owners = ['All', ...Array.from(new Set(companies.map(c => c.dealOwner)))];
  const groupByOptions: GroupByOption[] = ['None', 'Stage', 'Priority', 'Risk Level', 'Deal Owner', 'Sector', 'Market', 'Recommendation', 'Overdue Status'];

  const filtered = companies.filter(c => {
    if (searchVal && !c.name.toLowerCase().includes(searchVal.toLowerCase())) return false;
    if (sectorFilter !== 'All' && c.sector !== sectorFilter) return false;
    if (stageFilter !== 'All' && c.stage !== stageFilter) return false;
    if (marketFilter !== 'All' && c.market !== marketFilter) return false;
    if (ownerFilter !== 'All' && c.dealOwner !== ownerFilter) return false;
    if (riskFilter !== 'All' && c.riskLevel !== riskFilter) return false;
    if (priorityFilter !== 'All' && c.priority !== priorityFilter) return false;
    return true;
  });

  const visibleStages = PIPELINE_STAGES.filter(s =>
    filtered.some(c => c.stage === s)
  );

  // Helper to get group value
  const getGroupValue = (company: Company, option: GroupByOption): string => {
    if (option === 'None') return 'All';
    if (option === 'Stage') return company.stage;
    if (option === 'Sector') return company.sector;
    if (option === 'Market') return company.market;
    if (option === 'Deal Owner') return company.dealOwner;
    if (option === 'Risk Level') return company.riskLevel;
    if (option === 'Priority') return company.priority;
    if (option === 'Recommendation') return company.recommendation;
    if (option === 'Funding Stage') return company.fundingStatus;
    if (option === 'Overdue Status') {
      const today = new Date('2026-05-30');
      const due = new Date(company.dueDate);
      return due < today ? 'Overdue' : 'On Track';
    }
    return 'All';
  };

  // Helper to check if company is overdue
  const isOverdue = (company: Company): boolean => {
    const today = new Date('2026-05-30');
    const due = new Date(company.dueDate);
    return due < today;
  };

  // Group companies
  const groupCompanies = (companies: Company[], primaryGroup: GroupByOption, secondaryGroup: GroupByOption): GroupedCompanies[] => {
    if (primaryGroup === 'None') {
      return [{
        groupName: 'All Companies',
        companies,
        highPriority: companies.filter(c => c.priority === 'High').length,
        overdue: companies.filter(c => isOverdue(c)).length,
        highRisk: companies.filter(c => c.riskLevel === 'High' || c.riskLevel === 'Critical').length,
      }];
    }

    const grouped = new Map<string, Company[]>();
    companies.forEach(c => {
      const key = getGroupValue(c, primaryGroup);
      if (!grouped.has(key)) grouped.set(key, []);
      grouped.get(key)!.push(c);
    });

    const result: GroupedCompanies[] = [];
    grouped.forEach((groupCompanies, groupName) => {
      if (secondaryGroup === 'None') {
        result.push({
          groupName,
          companies: groupCompanies,
          highPriority: groupCompanies.filter(c => c.priority === 'High').length,
          overdue: groupCompanies.filter(c => isOverdue(c)).length,
          highRisk: groupCompanies.filter(c => c.riskLevel === 'High' || c.riskLevel === 'Critical').length,
        });
      } else {
        const subGrouped = new Map<string, Company[]>();
        groupCompanies.forEach(c => {
          const subKey = getGroupValue(c, secondaryGroup);
          if (!subGrouped.has(subKey)) subGrouped.set(subKey, []);
          subGrouped.get(subKey)!.push(c);
        });

        subGrouped.forEach((subCompanies, subName) => {
          result.push({
            groupName: `${groupName} → ${subName}`,
            companies: subCompanies,
            highPriority: subCompanies.filter(c => c.priority === 'High').length,
            overdue: subCompanies.filter(c => isOverdue(c)).length,
            highRisk: subCompanies.filter(c => c.riskLevel === 'High' || c.riskLevel === 'Critical').length,
          });
        });
      }
    });

    return result;
  };

  const groupedData = groupCompanies(filtered, groupBy, subGroupBy);

  // Toggle group expansion
  const toggleGroup = (groupName: string) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(groupName)) {
      newExpanded.delete(groupName);
    } else {
      newExpanded.add(groupName);
    }
    setExpandedGroups(newExpanded);
  };

  // Toggle row expansion
  const toggleRow = (id: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  // Expand/Collapse all
  const toggleCollapseAll = () => {
    if (collapseAll) {
      const allGroups = new Set(groupedData.map(g => g.groupName));
      setExpandedGroups(allGroups);
    } else {
      setExpandedGroups(new Set());
    }
    setCollapseAll(!collapseAll);
  };

  // Clear all filters
  const clearAllFilters = () => {
    setSearchVal('');
    setSectorFilter('All');
    setStageFilter('All');
    setMarketFilter('All');
    setOwnerFilter('All');
    setRiskFilter('All');
    setPriorityFilter('All');
    setGroupBy('None');
    setSubGroupBy('None');
  };

  // Apply saved view
  const applyView = (view: SavedView) => {
    setSearchVal(view.config.searchVal);
    setSectorFilter(view.config.sectorFilter);
    setStageFilter(view.config.stageFilter);
    setMarketFilter(view.config.marketFilter);
    setOwnerFilter(view.config.ownerFilter);
    setRiskFilter(view.config.riskFilter);
    setGroupBy(view.config.groupBy);
    setSubGroupBy(view.config.subGroupBy);
    setView(view.config.viewMode);
    setShowMyViewsDropdown(false);
  };

  // Save current view
  const saveCurrentView = () => {
    if (!newViewName.trim()) return;

    const newView: SavedView = {
      id: `v${Date.now()}`,
      name: newViewName,
      description: newViewDescription,
      isDefault: setAsDefault,
      config: {
        searchVal,
        sectorFilter,
        stageFilter,
        marketFilter,
        ownerFilter,
        riskFilter,
        groupBy,
        subGroupBy,
        viewMode: view
      }
    };

    if (setAsDefault) {
      setSavedViews(prev => prev.map(v => ({ ...v, isDefault: false })).concat(newView));
    } else {
      setSavedViews(prev => [...prev, newView]);
    }

    setShowSaveViewModal(false);
    setNewViewName('');
    setNewViewDescription('');
    setSetAsDefault(false);
  };

  // Delete view
  const deleteView = (id: string) => {
    setSavedViews(prev => prev.filter(v => v.id !== id));
  };

  // Get active filters count
  const activeFiltersCount = [
    searchVal !== '',
    sectorFilter !== 'All',
    stageFilter !== 'All',
    marketFilter !== 'All',
    ownerFilter !== 'All',
    riskFilter !== 'All',
    priorityFilter !== 'All',
    groupBy !== 'None'
  ].filter(Boolean).length;

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: '#F8F9FB', fontFamily: 'Inter, sans-serif' }}>
      {/* Responsive control bar */}
      <div className="bg-white border-b border-gray-100">
        {/* ROW 1: Primary Search and Filters */}
        <div className="px-4 md:px-6 py-2.5 border-b border-gray-50">
          <div className="flex flex-wrap items-center gap-2">
            {/* Search */}
            <div className="relative flex-shrink-0">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={searchVal}
                onChange={e => setSearchVal(e.target.value)}
                placeholder="Search companies..."
                className="pl-7 pr-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 outline-none focus:border-purple-300 w-full sm:w-48"
                style={{ fontSize: '12px' }}
              />
            </div>

            {/* Primary Filters */}
            <div className="relative flex-shrink-0">
              <select
                value={stageFilter}
                onChange={e => setStageFilter(e.target.value)}
                className="appearance-none pl-3 pr-7 py-1.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-700 outline-none focus:border-purple-300 cursor-pointer"
                style={{ fontSize: '12px' }}
              >
                {['All', ...PIPELINE_STAGES].map(o => (
                  <option key={o} value={o}>Stage: {o}</option>
                ))}
              </select>
              <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>

            <div className="relative flex-shrink-0">
              <select
                value={ownerFilter}
                onChange={e => setOwnerFilter(e.target.value)}
                className="appearance-none pl-3 pr-7 py-1.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-700 outline-none focus:border-purple-300 cursor-pointer"
                style={{ fontSize: '12px' }}
              >
                {owners.map(o => (
                  <option key={o} value={o}>Owner: {o}</option>
                ))}
              </select>
              <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>

            {/* More Filters Button */}
            <div className="relative flex-shrink-0" ref={moreFiltersRef}>
              <button
                onClick={() => setShowMoreFilters(!showMoreFilters)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors"
                style={{ fontSize: '12px' }}
              >
                <Filter size={13} /> More Filters
                {(sectorFilter !== 'All' || marketFilter !== 'All' || riskFilter !== 'All' || priorityFilter !== 'All') && (
                  <span className="w-2 h-2 rounded-full bg-purple-600" />
                )}
              </button>

              {showMoreFilters && (
                <div className="absolute left-0 top-full mt-1 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50 p-3 space-y-3">
                  <div>
                    <label className="block text-[10px] text-gray-500 font-bold mb-1">SECTOR</label>
                    <select
                      value={sectorFilter}
                      onChange={e => setSectorFilter(e.target.value)}
                      className="w-full px-2 py-1.5 rounded border border-gray-200 text-xs"
                    >
                      {sectors.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] text-gray-500 font-bold mb-1">MARKET</label>
                    <select
                      value={marketFilter}
                      onChange={e => setMarketFilter(e.target.value)}
                      className="w-full px-2 py-1.5 rounded border border-gray-200 text-xs"
                    >
                      {markets.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] text-gray-500 font-bold mb-1">RISK</label>
                    <select
                      value={riskFilter}
                      onChange={e => setRiskFilter(e.target.value)}
                      className="w-full px-2 py-1.5 rounded border border-gray-200 text-xs"
                    >
                      {['All', 'Low', 'Medium', 'High', 'Critical'].map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] text-gray-500 font-bold mb-1">PRIORITY</label>
                    <select
                      value={priorityFilter}
                      onChange={e => setPriorityFilter(e.target.value)}
                      className="w-full px-2 py-1.5 rounded border border-gray-200 text-xs"
                    >
                      {['All', 'Low', 'Medium', 'High'].map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Group By - Only in Table View */}
            {view === 'table' && (
              <>
                <div className="hidden lg:block w-px h-5 bg-gray-200" />
                <div className="relative flex-shrink-0 hidden lg:block">
                  <select
                    value={groupBy}
                    onChange={e => {
                      const newValue = e.target.value as GroupByOption;
                      setGroupBy(newValue);
                      if (newValue === 'None') setSubGroupBy('None');
                      setExpandedGroups(new Set());
                    }}
                    className="appearance-none pl-3 pr-7 py-1.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-700 outline-none focus:border-purple-300 cursor-pointer"
                    style={{ fontSize: '12px', minWidth: '140px' }}
                  >
                    {groupByOptions.map(o => (
                      <option key={o} value={o}>Group by: {o}</option>
                    ))}
                  </select>
                  <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>

                {groupBy !== 'None' && (
                  <button
                    onClick={toggleCollapseAll}
                    className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors flex-shrink-0"
                    style={{ fontSize: '12px' }}
                  >
                    {collapseAll ? 'Expand All' : 'Collapse All'}
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {/* ROW 2: Active Filter Chips and Actions */}
        <div className="px-4 md:px-6 py-2.5">
          <div className="flex flex-wrap items-center gap-2">
            {/* Left: Active filter chips */}
            <div className="flex items-center gap-2 flex-1 flex-wrap min-w-0">
              {activeFiltersCount > 0 && (
                <>
                  {groupBy !== 'None' && (
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-50 border border-purple-200 flex-shrink-0">
                      <span className="text-xs text-purple-700 font-medium">Grouped by: {groupBy}</span>
                      <button onClick={() => setGroupBy('None')} className="text-purple-600 hover:text-purple-800">
                        <X size={12} />
                      </button>
                    </div>
                  )}
                  {stageFilter !== 'All' && (
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-50 border border-purple-200 flex-shrink-0">
                      <span className="text-xs text-purple-700 font-medium">Stage: {stageFilter}</span>
                      <button onClick={() => setStageFilter('All')} className="text-purple-600 hover:text-purple-800"><X size={12} /></button>
                    </div>
                  )}
                  {ownerFilter !== 'All' && (
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-50 border border-purple-200 flex-shrink-0">
                      <span className="text-xs text-purple-700 font-medium">Owner: {ownerFilter}</span>
                      <button onClick={() => setOwnerFilter('All')} className="text-purple-600 hover:text-purple-800"><X size={12} /></button>
                    </div>
                  )}
                  <button onClick={clearAllFilters} className="text-xs text-gray-500 hover:text-gray-700 font-medium flex-shrink-0">
                    Clear All
                  </button>
                </>
              )}
            </div>

            {/* Right: Actions - wrapping */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative hidden md:block" ref={myViewsRef}>
                <button
                  onClick={() => setShowMyViewsDropdown(!showMyViewsDropdown)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors flex-shrink-0"
                  style={{ fontSize: '12px' }}
                >
                  <Bookmark size={13} /> My Views
                </button>

                {showMyViewsDropdown && (
                  <div className="absolute right-0 top-full mt-1 w-72 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                    <div className="p-2">
                      {savedViews.map(savedView => (
                        <div key={savedView.id} className="flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-50 group">
                          <button onClick={() => applyView(savedView)} className="flex-1 text-left">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-medium text-gray-900">{savedView.name}</span>
                              {savedView.isDefault && <Star size={10} className="text-yellow-500 fill-yellow-500" />}
                            </div>
                          </button>
                          <button
                            onClick={() => deleteView(savedView.id)}
                            className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-50 text-gray-400 hover:text-red-600"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => setShowSaveViewModal(true)}
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors flex-shrink-0"
                style={{ fontSize: '12px' }}
              >
                <Save size={13} /> Save View
              </button>

              <button className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors flex-shrink-0" style={{ fontSize: '12px' }}>
                <Download size={13} /> Export CSV
              </button>

              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white font-medium transition-colors flex-shrink-0" style={{ background: '#7030A0', fontSize: '12px' }}>
                <Plus size={13} /> <span className="hidden sm:inline">Add Company</span><span className="sm:hidden">Add</span>
              </button>

              {/* View toggle */}
              <div className="flex rounded-lg border border-gray-200 overflow-hidden flex-shrink-0">
                <button
                  onClick={() => setView('kanban')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 transition-colors ${view === 'kanban' ? 'text-white' : 'text-gray-500 hover:bg-gray-50'}`}
                  style={view === 'kanban' ? { background: '#7030A0', fontSize: '12px' } : { fontSize: '12px' }}
                >
                  <LayoutGrid size={13} /> <span className="hidden sm:inline">Kanban</span>
                </button>
                <button
                  onClick={() => setView('table')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 transition-colors ${view === 'table' ? 'text-white' : 'text-gray-500 hover:bg-gray-50'}`}
                  style={view === 'table' ? { background: '#7030A0', fontSize: '12px' } : { fontSize: '12px' }}
                >
                  <List size={13} /> <span className="hidden sm:inline">Table</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Save View Modal */}
      {showSaveViewModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4" onClick={() => setShowSaveViewModal(false)}>
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
            <div className="px-6 py-4 border-b border-gray-100">
              <h3 className="text-base font-semibold text-gray-900">Save Current View</h3>
            </div>
            <div className="px-6 py-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">View name</label>
                <input
                  type="text"
                  value={newViewName}
                  onChange={e => setNewViewName(e.target.value)}
                  placeholder="e.g., High Priority DD Deals"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none focus:border-purple-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1.5">Description (optional)</label>
                <textarea
                  value={newViewDescription}
                  onChange={e => setNewViewDescription(e.target.value)}
                  placeholder="Brief description..."
                  rows={2}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 outline-none focus:border-purple-300 text-sm resize-none"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="setDefault"
                  checked={setAsDefault}
                  onChange={e => setSetAsDefault(e.target.checked)}
                  className="rounded border-gray-300"
                />
                <label htmlFor="setDefault" className="text-xs text-gray-700">Set as my default view</label>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-2">
              <button
                onClick={() => setShowSaveViewModal(false)}
                className="px-4 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={saveCurrentView}
                disabled={!newViewName.trim()}
                className="px-4 py-2 rounded-lg text-sm text-white font-medium transition-colors disabled:opacity-50"
                style={{ background: '#7030A0' }}
              >
                Save View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-auto p-4 md:p-5">
        {view === 'kanban' ? (
          <div className="flex gap-3 h-full overflow-x-auto pb-4">
            {(() => {
              const EXCLUDED = new Set(['Pre-Memo', 'Term Negotiation', 'Committed', 'Passed']);
              const displayStages = [
                ...PIPELINE_STAGES.filter(s => !EXCLUDED.has(s) && s !== 'Invested'),
                'Portfolio',
              ];
              return displayStages.map(stage => {
                const sourceStage = stage === 'Portfolio' ? 'Invested' : stage;
                const stageCompanies = filtered.filter(c => c.stage === sourceStage);
                return (
                  <div key={stage} className="flex-shrink-0" style={{ width: '210px' }}>
                    <div className="flex items-center justify-between mb-2.5">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: STAGE_COLORS[sourceStage] }} />
                        <span className="text-xs font-semibold text-gray-700">{stage}</span>
                      </div>
                      <span className="text-xs font-medium rounded-full px-1.5 py-0.5 bg-gray-100 text-gray-500">
                        {stageCompanies.length}
                      </span>
                    </div>
                    <div className="space-y-0">
                      {stageCompanies.map(co => (
                        <KanbanCard key={co.id} company={co} onClick={() => onSelectCompany(co.id)} />
                      ))}
                      {stageCompanies.length === 0 && (
                        <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center">
                          <p className="text-xs text-gray-300">No deals</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              });
            })()}
          </div>
        ) : (
          /* Responsive Table view */
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Desktop Table (1280px+) */}
            <div className="hidden 2xl:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Company</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Sector</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Market</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">HQ</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Funding</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Stage</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Round</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Committed</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Valuation</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Score</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Risk</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Owner</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Next Step</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {groupBy === 'None' ? (
                    filtered.map((co) => (
                      <tr
                        key={co.id}
                        onClick={() => onSelectCompany(co.id)}
                        className="border-b border-gray-50 hover:bg-purple-50/20 cursor-pointer transition-colors"
                      >
                        <td className="px-3 py-2.5">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded flex items-center justify-center text-white text-[9px] font-bold" style={{ background: co.logoColor }}>
                              {co.initials}
                            </div>
                            <span className="text-xs font-medium text-gray-900">{co.name}</span>
                          </div>
                        </td>
                        <td className="px-3 py-2.5 text-xs text-gray-600">{co.sector}</td>
                        <td className="px-3 py-2.5 text-xs text-gray-600">{co.market}</td>
                        <td className="px-3 py-2.5 text-xs text-gray-600">{co.hq}</td>
                        <td className="px-3 py-2.5 text-xs text-gray-600">{co.fundingStatus}</td>
                        <td className="px-3 py-2.5"><StatusBadge status={co.stage} /></td>
                        <td className="px-3 py-2.5 text-xs font-medium text-gray-800">{co.roundSize}</td>
                        <td className="px-3 py-2.5 text-xs text-gray-600">{co.allocation}</td>
                        <td className="px-3 py-2.5 text-xs text-gray-600">{co.valuation}</td>
                        <td className="px-3 py-2.5"><ScoreBadge score={co.overallScore} /></td>
                        <td className="px-3 py-2.5"><RiskBadge level={co.riskLevel} /></td>
                        <td className="px-3 py-2.5 text-xs text-gray-600">{co.dealOwner.split(' ')[0]}</td>
                        <td className="px-3 py-2.5 text-xs text-gray-500 truncate max-w-[150px]">{co.nextStep}</td>
                        <td className="px-3 py-2.5"><StatusBadge status={co.recommendation} size="sm" /></td>
                      </tr>
                    ))
                  ) : (
                    groupedData.map(group => {
                      const isExpanded = expandedGroups.has(group.groupName);
                      return (
                        <React.Fragment key={group.groupName}>
                          <tr
                            onClick={() => toggleGroup(group.groupName)}
                            className="border-b border-gray-200 cursor-pointer hover:bg-purple-50/40 transition-colors bg-purple-50/20"
                          >
                            <td colSpan={14} className="px-3 py-2.5">
                              <div className="flex items-center gap-3">
                                {isExpanded ? <ChevronDown size={14} className="text-purple-600" /> : <ChevronRight size={14} className="text-purple-600" />}
                                <span className="text-xs font-semibold text-gray-900">{group.groupName}</span>
                                <span className="text-[11px] text-gray-600">{group.companies.length} Companies</span>
                                {group.highPriority > 0 && <span className="text-[11px] text-orange-600">{group.highPriority} High Priority</span>}
                                {group.overdue > 0 && <span className="text-[11px] text-red-600">{group.overdue} Overdue</span>}
                                {group.highRisk > 0 && <span className="text-[11px] text-amber-600">{group.highRisk} High Risk</span>}
                              </div>
                            </td>
                          </tr>
                          {isExpanded && group.companies.map((co) => (
                            <tr
                              key={co.id}
                              onClick={() => onSelectCompany(co.id)}
                              className="border-b border-gray-50 hover:bg-purple-50/20 cursor-pointer transition-colors"
                            >
                              <td className="px-3 py-2.5">
                                <div className="flex items-center gap-2 pl-6">
                                  <div className="w-6 h-6 rounded flex items-center justify-center text-white text-[9px] font-bold" style={{ background: co.logoColor }}>
                                    {co.initials}
                                  </div>
                                  <span className="text-xs font-medium text-gray-900">{co.name}</span>
                                </div>
                              </td>
                              <td className="px-3 py-2.5 text-xs text-gray-600">{co.sector}</td>
                              <td className="px-3 py-2.5 text-xs text-gray-600">{co.market}</td>
                              <td className="px-3 py-2.5 text-xs text-gray-600">{co.hq}</td>
                              <td className="px-3 py-2.5 text-xs text-gray-600">{co.fundingStatus}</td>
                              <td className="px-3 py-2.5"><StatusBadge status={co.stage} /></td>
                              <td className="px-3 py-2.5 text-xs font-medium text-gray-800">{co.roundSize}</td>
                              <td className="px-3 py-2.5 text-xs text-gray-600">{co.allocation}</td>
                              <td className="px-3 py-2.5 text-xs text-gray-600">{co.valuation}</td>
                              <td className="px-3 py-2.5"><ScoreBadge score={co.overallScore} /></td>
                              <td className="px-3 py-2.5"><RiskBadge level={co.riskLevel} /></td>
                              <td className="px-3 py-2.5 text-xs text-gray-600">{co.dealOwner.split(' ')[0]}</td>
                              <td className="px-3 py-2.5 text-xs text-gray-500 truncate max-w-[150px]">{co.nextStep}</td>
                              <td className="px-3 py-2.5"><StatusBadge status={co.recommendation} size="sm" /></td>
                            </tr>
                          ))}
                        </React.Fragment>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Compact Table (1000px-1279px) */}
            <div className="hidden lg:block 2xl:hidden overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap w-4"></th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Company</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Sector</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Stage</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Committed</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Score</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Risk</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Owner</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Next Step</th>
                    <th className="text-left px-3 py-2.5 text-[11px] font-semibold text-gray-500 whitespace-nowrap">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((co) => {
                    const isExpanded = expandedRows.has(co.id);
                    return (
                      <React.Fragment key={co.id}>
                        <tr className="border-b border-gray-50 hover:bg-purple-50/20 transition-colors">
                          <td className="px-3 py-2.5">
                            <button onClick={() => toggleRow(co.id)} className="text-gray-400 hover:text-gray-700">
                              {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            </button>
                          </td>
                          <td className="px-3 py-2.5 cursor-pointer" onClick={() => onSelectCompany(co.id)}>
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded flex items-center justify-center text-white text-[9px] font-bold" style={{ background: co.logoColor }}>
                                {co.initials}
                              </div>
                              <span className="text-xs font-medium text-gray-900">{co.name}</span>
                            </div>
                          </td>
                          <td className="px-3 py-2.5 text-xs text-gray-600">{co.sector}</td>
                          <td className="px-3 py-2.5"><StatusBadge status={co.stage} /></td>
                          <td className="px-3 py-2.5 text-xs text-gray-600">{co.allocation}</td>
                          <td className="px-3 py-2.5"><ScoreBadge score={co.overallScore} /></td>
                          <td className="px-3 py-2.5"><RiskBadge level={co.riskLevel} /></td>
                          <td className="px-3 py-2.5 text-xs text-gray-600">{co.dealOwner.split(' ')[0]}</td>
                          <td className="px-3 py-2.5 text-xs text-gray-500 truncate max-w-[120px]">{co.nextStep}</td>
                          <td className="px-3 py-2.5"><StatusBadge status={co.recommendation} size="sm" /></td>
                        </tr>
                        {isExpanded && (
                          <tr>
                            <td colSpan={10} className="p-0">
                              <ExpandableRowDetails company={co} onSelectCompany={onSelectCompany} />
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile/Tablet Stacked View (<1000px) */}
            <div className="lg:hidden divide-y divide-gray-100">
              {filtered.map((co) => {
                const isExpanded = expandedRows.has(co.id);
                return (
                  <div key={co.id} className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2 flex-1">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-[10px] font-bold" style={{ background: co.logoColor }}>
                          {co.initials}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-bold text-gray-900">{co.name}</div>
                          <div className="text-[11px] text-gray-500">{co.sector}</div>
                        </div>
                        <button onClick={() => toggleRow(co.id)} className="text-gray-400">
                          {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <StatusBadge status={co.stage} size="sm" />
                      <RiskBadge level={co.riskLevel} />
                      <ScoreBadge score={co.overallScore} />
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                      <span>Committed: <span className="font-medium text-gray-900">{co.allocation}</span></span>
                      <span>Owner: <span className="font-medium text-gray-900">{co.dealOwner.split(' ')[0]}</span></span>
                    </div>
                    <div className="text-[11px] text-gray-500 truncate">→ {co.nextStep}</div>
                    {isExpanded && <ExpandableRowDetails company={co} onSelectCompany={onSelectCompany} />}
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
