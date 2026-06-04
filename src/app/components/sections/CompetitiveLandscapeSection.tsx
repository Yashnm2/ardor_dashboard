import React, { useState } from 'react';
import {
  Upload, ClipboardList, Plus, Search, MoreHorizontal, Maximize2,
  Edit2, MessageSquare, X
} from 'lucide-react';

export type CompetitorRow = {
  id: string;
  companyName: string;
  companyType: string;
  hq: string;
  website: string;
  solution: string;
  productOfferings: string;
  marketServed: string;
  businessModel: string;
  foundedYear: string;
  fundingStatus: string;
  totalFunding: string;
  keyDifferentiation: string;
  source: string;
  lastUpdated: string;
  notes: string;
  isCurrent?: boolean;
};

interface CompetitiveLandscapeSectionProps {
  competitors: CompetitorRow[];
  setCompetitors: React.Dispatch<React.SetStateAction<CompetitorRow[]>>;
  competitorSearch: string;
  setCompetitorSearch: React.Dispatch<React.SetStateAction<string>>;
  importModalOpen: boolean;
  setImportModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  pasteModalOpen: boolean;
  setPasteModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  columnModalOpen: boolean;
  setColumnModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  editingCell: { rowId: string; field: string } | null;
  setEditingCell: React.Dispatch<React.SetStateAction<{ rowId: string; field: string } | null>>;
  rowMenuOpen: string | null;
  setRowMenuOpen: React.Dispatch<React.SetStateAction<string | null>>;
  rowDetailDrawer: string | null;
  setRowDetailDrawer: React.Dispatch<React.SetStateAction<string | null>>;
}

export function CompetitiveLandscapeSection({
  competitors,
  setCompetitors,
  competitorSearch,
  setCompetitorSearch,
  importModalOpen,
  setImportModalOpen,
  pasteModalOpen,
  setPasteModalOpen,
  columnModalOpen,
  setColumnModalOpen,
  editingCell,
  setEditingCell,
  rowMenuOpen,
  setRowMenuOpen,
  rowDetailDrawer,
  setRowDetailDrawer
}: CompetitiveLandscapeSectionProps) {

  const renderCell = (row: CompetitorRow, field: keyof CompetitorRow, isSticky = false) => {
    const value = row[field];
    const isEditing = editingCell?.rowId === row.id && editingCell?.field === field;

    return (
      <td className={`px-3 py-2.5 ${isSticky ? `sticky left-0 ${row.isCurrent ? 'bg-purple-50/50' : 'bg-white'} z-10 border-r border-gray-200 font-medium text-gray-900` : 'text-gray-700'}`}>
        {isEditing ? (
          <input
            type="text"
            value={String(value)}
            onChange={(e) => {
              setCompetitors(competitors.map(c =>
                c.id === row.id ? { ...c, [field]: e.target.value } : c
              ));
            }}
            onBlur={() => setEditingCell(null)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === 'Escape') setEditingCell(null);
            }}
            autoFocus
            className="w-full px-2 py-1 text-[10px] border border-purple-400 rounded focus:ring-1 focus:ring-purple-600 focus:outline-none"
          />
        ) : (
          <div
            onClick={() => setEditingCell({ rowId: row.id, field: String(field) })}
            className="cursor-pointer hover:bg-purple-100/50 rounded px-2 py-1"
          >
            {value || <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span>}
          </div>
        )}
      </td>
    );
  };

  return (
    <div className="space-y-5 md:space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <section>
        <div className="flex items-center gap-2 mb-5">
          <div className="w-1 h-6 bg-[#7030A0] rounded-full" />
          <h2 className="text-lg md:text-xl font-black text-gray-900 tracking-tight">Competitive Landscape</h2>
        </div>

        {/* COMPETITOR DATABASE */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-50">
            <h3 className="text-xs font-bold text-gray-900">Competitor Database</h3>
          </div>

          {/* Actions Bar */}
          <div className="px-5 py-3 border-b border-gray-100 flex flex-wrap items-center gap-2 bg-gray-50/50">
            <button
              onClick={() => setImportModalOpen(true)}
              className="px-3 py-1.5 text-[10px] font-bold text-purple-600 border border-purple-200 rounded-lg hover:bg-purple-50 transition-colors flex items-center gap-1"
            >
              <Upload size={12} />
              Import Excel / CSV
            </button>
            <button
              onClick={() => setPasteModalOpen(true)}
              className="px-3 py-1.5 text-[10px] font-bold text-purple-600 border border-purple-200 rounded-lg hover:bg-purple-50 transition-colors flex items-center gap-1"
            >
              <ClipboardList size={12} />
              Paste Data
            </button>
            <button
              onClick={() => {
                const newRow: CompetitorRow = {
                  id: `comp-${Date.now()}`,
                  companyName: '',
                  companyType: '',
                  hq: '',
                  website: '',
                  solution: '',
                  productOfferings: '',
                  marketServed: '',
                  businessModel: '',
                  foundedYear: '',
                  fundingStatus: '',
                  totalFunding: '',
                  keyDifferentiation: '',
                  source: '',
                  lastUpdated: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
                  notes: ''
                };
                setCompetitors([...competitors, newRow]);
              }}
              className="px-3 py-1.5 text-[10px] font-bold text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-1"
            >
              <Plus size={12} />
              Add Row
            </button>
            <button
              onClick={() => setColumnModalOpen(true)}
              className="px-3 py-1.5 text-[10px] font-bold text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-1"
            >
              <Plus size={12} />
              Add Column
            </button>
            <button
              onClick={() => setColumnModalOpen(true)}
              className="px-3 py-1.5 text-[10px] font-bold text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Columns
            </button>
            <div className="ml-auto flex items-center gap-2">
              <div className="relative">
                <Search size={12} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={competitorSearch}
                  onChange={(e) => setCompetitorSearch(e.target.value)}
                  placeholder="Search..."
                  className="pl-7 pr-3 py-1.5 text-[10px] border border-gray-300 rounded-lg focus:ring-1 focus:ring-purple-600 focus:outline-none w-40"
                />
              </div>
            </div>
          </div>

          {/* Table Container with Horizontal Scroll */}
          <div className="overflow-x-auto">
            <table className="w-full text-[10px] border-collapse">
              <thead className="sticky top-0 bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="sticky left-0 bg-gray-50 z-10 px-3 py-2.5 text-left font-bold text-gray-700 border-r border-gray-200 min-w-[180px]">Company Name</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[120px]">Company Type</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[140px]">HQ</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[160px]">Website</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[200px]">Solution</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[220px]">Product Offerings</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[160px]">Market Served</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[180px]">Business Model</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[100px]">Founded Year</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[140px]">Funding Status</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[120px]">Total Funding</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[240px]">Key Differentiation</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[140px]">Source</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[110px]">Last Updated</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[180px]">Notes</th>
                  <th className="sticky right-0 bg-gray-50 z-10 px-3 py-2.5 text-left font-bold text-gray-700 border-l border-gray-200 min-w-[60px]">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {competitors
                  .filter(row =>
                    competitorSearch === '' ||
                    Object.values(row).some(val =>
                      String(val).toLowerCase().includes(competitorSearch.toLowerCase())
                    )
                  )
                  .map((row) => (
                  <tr
                    key={row.id}
                    className={`border-b border-gray-100 hover:bg-purple-50/30 transition-colors ${row.isCurrent ? 'bg-purple-50/50' : ''}`}
                  >
                    {renderCell(row, 'companyName', true)}
                    {renderCell(row, 'companyType')}
                    {renderCell(row, 'hq')}
                    {renderCell(row, 'website')}
                    {renderCell(row, 'solution')}
                    {renderCell(row, 'productOfferings')}
                    {renderCell(row, 'marketServed')}
                    {renderCell(row, 'businessModel')}
                    {renderCell(row, 'foundedYear')}
                    {renderCell(row, 'fundingStatus')}
                    {renderCell(row, 'totalFunding')}
                    {renderCell(row, 'keyDifferentiation')}
                    {renderCell(row, 'source')}
                    {renderCell(row, 'lastUpdated')}
                    {renderCell(row, 'notes')}
                    <td className={`sticky right-0 ${row.isCurrent ? 'bg-purple-50/50' : 'bg-white'} z-10 px-3 py-2.5 border-l border-gray-200`}>
                      <div className="relative">
                        <button
                          onClick={() => setRowMenuOpen(rowMenuOpen === row.id ? null : row.id)}
                          className="p-1 hover:bg-gray-100 rounded transition-colors"
                        >
                          <MoreHorizontal size={14} className="text-gray-500" />
                        </button>
                        {rowMenuOpen === row.id && (
                          <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg z-20 min-w-[140px] py-1">
                            <button
                              onClick={() => {
                                setRowDetailDrawer(row.id);
                                setRowMenuOpen(null);
                              }}
                              className="w-full px-3 py-1.5 text-left text-[10px] hover:bg-gray-50 flex items-center gap-2"
                            >
                              <Maximize2 size={12} />
                              View Details
                            </button>
                            <button
                              onClick={() => {
                                setRowMenuOpen(null);
                              }}
                              className="w-full px-3 py-1.5 text-left text-[10px] hover:bg-gray-50 flex items-center gap-2"
                            >
                              <Edit2 size={12} />
                              Edit Row
                            </button>
                            <button
                              onClick={() => {
                                setRowMenuOpen(null);
                              }}
                              className="w-full px-3 py-1.5 text-left text-[10px] hover:bg-gray-50 flex items-center gap-2"
                            >
                              <MessageSquare size={12} />
                              Add Note
                            </button>
                            <div className="border-t border-gray-100 my-1"></div>
                            <button
                              onClick={() => {
                                if (!row.isCurrent) {
                                  setCompetitors(competitors.filter(c => c.id !== row.id));
                                }
                                setRowMenuOpen(null);
                              }}
                              className={`w-full px-3 py-1.5 text-left text-[10px] flex items-center gap-2 ${
                                row.isCurrent
                                  ? 'text-gray-300 cursor-not-allowed'
                                  : 'text-red-600 hover:bg-red-50'
                              }`}
                              disabled={row.isCurrent}
                            >
                              <X size={12} />
                              Delete Row
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-100">
            <div className="text-[10px] text-gray-400">
              {competitors.filter(row =>
                competitorSearch === '' ||
                Object.values(row).some(val =>
                  String(val).toLowerCase().includes(competitorSearch.toLowerCase())
                )
              ).length} of {competitors.length} competitors shown
            </div>
          </div>
        </div>

        {/* IMPORT MODAL */}
        {importModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-900">Import Excel / CSV</h3>
                <button
                  onClick={() => setImportModalOpen(false)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X size={16} className="text-gray-400" />
                </button>
              </div>
              <div className="px-6 py-6">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload size={32} className="text-gray-400 mx-auto mb-3" />
                  <p className="text-xs text-gray-700 mb-2 font-medium">Drop your file here or click to browse</p>
                  <p className="text-[10px] text-gray-500 mb-4">Supports .xlsx, .xls, and .csv files</p>
                  <button className="px-4 py-2 bg-purple-600 text-white text-xs font-bold rounded-lg hover:bg-purple-700">
                    Choose File
                  </button>
                </div>
                <div className="mt-4 text-[10px] text-gray-500">
                  <p className="mb-2 font-medium">Column mapping preview will appear after file selection</p>
                  <p>You'll be able to map your file columns to database fields before importing.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PASTE DATA MODAL */}
        {pasteModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-900">Paste Data</h3>
                <button
                  onClick={() => setPasteModalOpen(false)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X size={16} className="text-gray-400" />
                </button>
              </div>
              <div className="px-6 py-6">
                <p className="text-xs text-gray-600 mb-3">Paste data from Excel, Google Sheets, or any spreadsheet:</p>
                <textarea
                  placeholder="Paste your spreadsheet data here (with headers)..."
                  className="w-full h-48 p-3 text-[10px] font-mono border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:outline-none"
                />
                <div className="mt-4 text-[10px] text-gray-500">
                  <p className="mb-2 font-medium">Column mapping preview will appear after pasting</p>
                  <p>The first row should contain column headers.</p>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-2">
                <button
                  onClick={() => setPasteModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setPasteModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700"
                >
                  Import Data
                </button>
              </div>
            </div>
          </div>
        )}

        {/* COLUMN MODAL */}
        {columnModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-900">Manage Columns</h3>
                <button
                  onClick={() => setColumnModalOpen(false)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X size={16} className="text-gray-400" />
                </button>
              </div>
              <div className="px-6 py-6">
                <p className="text-xs text-gray-600 mb-4">Show/hide columns or add custom columns:</p>
                <div className="space-y-2 mb-4">
                  <label className="flex items-center gap-2 text-xs text-gray-700">
                    <input type="checkbox" defaultChecked className="rounded" />
                    Company Name
                  </label>
                  <label className="flex items-center gap-2 text-xs text-gray-700">
                    <input type="checkbox" defaultChecked className="rounded" />
                    Company Type
                  </label>
                  <label className="flex items-center gap-2 text-xs text-gray-700">
                    <input type="checkbox" defaultChecked className="rounded" />
                    HQ
                  </label>
                  <label className="flex items-center gap-2 text-xs text-gray-700">
                    <input type="checkbox" defaultChecked className="rounded" />
                    Website
                  </label>
                </div>
                <div className="border-t border-gray-100 pt-4">
                  <button className="text-xs font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1">
                    <Plus size={12} />
                    Add Custom Column
                  </button>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-2">
                <button
                  onClick={() => setColumnModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setColumnModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700"
                >
                  Apply Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ROW DETAIL DRAWER (for mobile/smaller screens) */}
        {rowDetailDrawer && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center md:justify-center">
            <div className="bg-white rounded-t-xl md:rounded-xl shadow-2xl w-full md:max-w-2xl md:max-h-[80vh] overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-900">
                  {competitors.find(c => c.id === rowDetailDrawer)?.companyName || 'Competitor Details'}
                </h3>
                <button
                  onClick={() => setRowDetailDrawer(null)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X size={16} className="text-gray-400" />
                </button>
              </div>
              <div className="px-6 py-6 overflow-y-auto max-h-[70vh]">
                {(() => {
                  const row = competitors.find(c => c.id === rowDetailDrawer);
                  if (!row) return null;
                  return (
                    <div className="space-y-4">
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Company Type</label>
                        <p className="text-xs text-gray-900 mt-1">{row.companyType}</p>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Headquarters</label>
                        <p className="text-xs text-gray-900 mt-1">{row.hq}</p>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Website</label>
                        <p className="text-xs text-gray-900 mt-1">{row.website}</p>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Solution</label>
                        <p className="text-xs text-gray-900 mt-1">{row.solution}</p>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Product Offerings</label>
                        <p className="text-xs text-gray-900 mt-1">{row.productOfferings}</p>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Market Served</label>
                        <p className="text-xs text-gray-900 mt-1">{row.marketServed}</p>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Business Model</label>
                        <p className="text-xs text-gray-900 mt-1">{row.businessModel}</p>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Founded Year</label>
                        <p className="text-xs text-gray-900 mt-1">{row.foundedYear}</p>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Funding Status</label>
                        <p className="text-xs text-gray-900 mt-1">{row.fundingStatus}</p>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Total Funding</label>
                        <p className="text-xs text-gray-900 mt-1">{row.totalFunding}</p>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Key Differentiation</label>
                        <p className="text-xs text-gray-900 mt-1">{row.keyDifferentiation}</p>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Source</label>
                        <p className="text-xs text-gray-900 mt-1">{row.source}</p>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Last Updated</label>
                        <p className="text-xs text-gray-900 mt-1">{row.lastUpdated}</p>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Notes</label>
                        <p className="text-xs text-gray-900 mt-1">{row.notes || <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span>}</p>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
