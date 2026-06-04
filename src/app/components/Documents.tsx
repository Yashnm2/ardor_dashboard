import React, { useState } from 'react';
import { Upload, Search, AlertTriangle, FileText, FolderOpen } from 'lucide-react';
import { useData } from '../context/DataContext';
import { StatusBadge } from './StatusBadge';

const CATEGORIES = [
  'All', 'Pitch Deck', 'Financial Statements', 'Bank Statements', 'Cap Table',
  'Corporate Documents', 'Customer Contracts', 'Employment Agreements', 'IP Assignments',
  'Product Documents', 'Compliance Documents', 'Tax Documents', 'Investor Updates', 'Legal Documents',
];

const STATUS_ICONS: Record<string, React.ReactNode> = {
  'Reviewed': <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />,
  'Pending Review': <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />,
  'Issue Found': <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />,
  'Cleared': <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />,
  'Missing': <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />,
  'Uploaded': <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />,
};

export function Documents() {
  const { documents } = useData();
  const [searchVal, setSearchVal] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [companyFilter, setCompanyFilter] = useState('All');

  const companies = ['All', ...Array.from(new Set(documents.map(d => d.company)))];
  const statuses = ['All', 'Uploaded', 'Pending Review', 'Reviewed', 'Issue Found', 'Cleared', 'Missing'];

  const filtered = documents.filter(d => {
    if (searchVal && !d.name.toLowerCase().includes(searchVal.toLowerCase())) return false;
    if (categoryFilter !== 'All' && d.category !== categoryFilter) return false;
    if (statusFilter !== 'All' && d.status !== statusFilter) return false;
    if (companyFilter !== 'All' && d.company !== companyFilter) return false;
    return true;
  });

  const flagged = filtered.filter(d => d.riskFlag);
  const missing = filtered.filter(d => d.status === 'Missing');

  return (
    <div className="flex flex-col h-full" style={{ background: '#F8F9FB', fontFamily: 'Inter, sans-serif' }}>
      {/* Summary row */}
      <div className="px-5 pt-5 pb-0">
        <div className="grid grid-cols-4 gap-3 mb-5">
          {[
            { label: 'Total Documents', value: documents.length, color: '#7030A0' },
            { label: 'Pending Review', value: documents.filter(d => d.status === 'Pending Review').length, color: '#F59E0B' },
            { label: 'Risk Flags', value: documents.filter(d => d.riskFlag).length, color: '#EF4444' },
            { label: 'Missing', value: documents.filter(d => d.status === 'Missing').length, color: '#EF4444' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white border-y border-gray-100 px-5 py-3 flex items-center gap-3 flex-wrap">
        <div className="relative">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={searchVal}
            onChange={e => setSearchVal(e.target.value)}
            placeholder="Search documents..."
            className="pl-7 pr-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 outline-none text-xs"
            style={{ width: '200px' }}
          />
        </div>
        {[
          { label: 'Category', value: categoryFilter, options: CATEGORIES, set: setCategoryFilter },
          { label: 'Status', value: statusFilter, options: statuses, set: setStatusFilter },
          { label: 'Company', value: companyFilter, options: companies, set: setCompanyFilter },
        ].map(filter => (
          <select key={filter.label} value={filter.value} onChange={e => filter.set(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-700 outline-none text-xs cursor-pointer">
            {filter.options.map(o => <option key={o}>{o}</option>)}
          </select>
        ))}
        <div className="flex-1" />
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-medium" style={{ background: '#7030A0' }}>
          <Upload size={13} /> Upload Document
        </button>
      </div>

      <div className="flex-1 overflow-auto p-5 space-y-4">
        {/* Risk flags */}
        {flagged.length > 0 && (
          <div className="bg-red-50 border border-red-100 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle size={14} className="text-red-500" />
              <span className="text-xs font-semibold text-red-700">{flagged.length} documents with risk flags</span>
            </div>
            <div className="space-y-1">
              {flagged.map(d => (
                <div key={d.id} className="flex items-center gap-2 text-xs text-red-600">
                  <span className="font-medium">{d.name}</span>
                  <span className="text-red-400">—</span>
                  <span>{d.notes}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Document table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  {['Document', 'Company', 'Category', 'Uploaded', 'Status', 'Owner', 'Risk Flag', 'Notes'].map(h => (
                    <th key={h} className="text-left px-3 py-2.5 text-xs font-semibold text-gray-500 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(doc => (
                  <tr key={doc.id} className={`border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors ${doc.riskFlag ? 'bg-red-50/30' : ''}`}>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-2">
                        <FileText size={13} className={doc.status === 'Missing' ? 'text-red-400' : 'text-gray-400'} />
                        <span className="text-xs font-medium text-gray-800 max-w-[220px] truncate">{doc.name || 'Missing'}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-xs text-gray-600 whitespace-nowrap">{doc.company}</td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <span className="text-xs bg-gray-100 text-gray-600 rounded px-2 py-0.5">{doc.category}</span>
                    </td>
                    <td className="px-3 py-2.5 text-xs text-gray-500 whitespace-nowrap">{doc.uploadDate || '—'}</td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        {STATUS_ICONS[doc.status]}
                        <StatusBadge status={doc.status} />
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-xs text-gray-600 whitespace-nowrap">{doc.owner}</td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      {doc.riskFlag ? (
                        <span className="flex items-center gap-1 text-xs font-medium text-red-600">
                          <AlertTriangle size={11} /> Risk
                        </span>
                      ) : (
                        <span className="text-xs text-gray-300">—</span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 text-xs text-gray-500 max-w-[200px] truncate">{doc.notes || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Category breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h3 className="text-sm font-semibold text-gray-800 mb-3">By Company</h3>
          <div className="grid grid-cols-3 gap-3">
            {['FinVault', 'CognifyAI', 'ClimateGrid', 'RetailSense', 'EnterpriseIQ', 'MedVault'].map(co => {
              const coDocs = documents.filter(d => d.company === co);
              const issues = coDocs.filter(d => d.riskFlag || d.status === 'Missing' || d.status === 'Issue Found');
              return (
                <div key={co} className="p-3 rounded-lg border border-gray-100 hover:border-purple-200 cursor-pointer transition-colors">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold text-gray-800">{co}</span>
                    {issues.length > 0 && (
                      <span className="text-[10px] font-medium text-red-600 flex items-center gap-0.5">
                        <AlertTriangle size={10} /> {issues.length}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-gray-500">{coDocs.length} documents</div>
                  <div className="flex gap-1 mt-1.5 flex-wrap">
                    {coDocs.map(d => (
                      <span key={d.id} className="w-2 h-2 rounded-full" style={{
                        background: d.status === 'Reviewed' || d.status === 'Cleared' ? '#10B981' :
                          d.status === 'Issue Found' || d.status === 'Missing' ? '#EF4444' :
                          d.status === 'Pending Review' ? '#F59E0B' : '#94A3B8'
                      }} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
