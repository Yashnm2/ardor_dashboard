import React, { useState } from 'react';
import {
  FileText, Upload, Link as LinkIcon, Search, Filter,
  MoreHorizontal, Edit2, MessageSquare, Plus, X, ExternalLink,
  CheckCircle, Clock, AlertCircle, FileCheck, Eye
} from 'lucide-react';

export type Document = {
  id: string;
  name: string;
  category: string;
  fileSource: string;
  relatedStage: string;
  addedDate: string;
  reviewStatus: string;
  reviewer: string;
  relatedItem: string;
  notes: string;
};

interface DocumentsSectionProps {
  documents: Document[];
  setDocuments: React.Dispatch<React.SetStateAction<Document[]>>;
}

export function DocumentsSection({
  documents,
  setDocuments
}: DocumentsSectionProps) {
  const [docSearch, setDocSearch] = useState('');
  const [docMenuOpen, setDocMenuOpen] = useState<string | null>(null);
  const [addDocModalOpen, setAddDocModalOpen] = useState(false);
  const [linkFileModalOpen, setLinkFileModalOpen] = useState(false);
  const [docDetailDrawer, setDocDetailDrawer] = useState<string | null>(null);
  const [commentOpen, setCommentOpen] = useState(false);
  const [comment, setComment] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [stageFilter, setStageFilter] = useState('All Stages');
  const [statusFilter, setStatusFilter] = useState('All Statuses');

  const getStatusBadge = (status: string) => {
    const statusMap: { [key: string]: { color: string; icon: any } } = {
      'Reviewed': { color: 'bg-green-100 text-green-700', icon: <CheckCircle size={10} /> },
      'In Review': { color: 'bg-purple-100 text-purple-700', icon: <Clock size={10} /> },
      'Issue Found': { color: 'bg-red-100 text-red-700', icon: <AlertCircle size={10} /> },
      'Not Reviewed': { color: 'bg-gray-100 text-gray-600', icon: null },
      'Pending Review': { color: 'bg-gray-100 text-gray-600', icon: <Clock size={10} /> }
    };

    const config = statusMap[status] || { color: 'bg-gray-100 text-gray-600', icon: null };
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-bold ${config.color}`}>
        {config.icon}
        {status}
      </span>
    );
  };

  const getLinkedToBadge = (relatedItem: string) => {
    if (relatedItem === '—' || relatedItem === 'Missing Data') return null;

    if (relatedItem.includes('DD')) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-bold bg-purple-50 text-purple-700 cursor-pointer hover:bg-purple-100">
          Linked to DD
        </span>
      );
    }
    if (relatedItem.includes('Meeting')) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-bold bg-blue-50 text-blue-700 cursor-pointer hover:bg-blue-100">
          Linked to Meeting
        </span>
      );
    }
    if (relatedItem.includes('IC')) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-bold bg-green-50 text-green-700 cursor-pointer hover:bg-green-100">
          Linked to IC Memo
        </span>
      );
    }
    return null;
  };

  // Sort documents by attention priority
  const getSortPriority = (status: string) => {
    if (status === 'Issue Found') return 1;
    if (status === 'Pending Review' || status === 'In Review') return 2;
    if (status === 'Not Reviewed') return 3;
    if (status === 'Reviewed') return 4;
    return 5;
  };

  const filteredDocs = documents
    .filter(doc => {
      const matchesSearch = doc.name.toLowerCase().includes(docSearch.toLowerCase()) ||
                           doc.category.toLowerCase().includes(docSearch.toLowerCase()) ||
                           doc.notes.toLowerCase().includes(docSearch.toLowerCase());
      const matchesCategory = categoryFilter === 'All Categories' || doc.category === categoryFilter;
      const matchesStage = stageFilter === 'All Stages' || doc.relatedStage === stageFilter;
      const matchesStatus = statusFilter === 'All Statuses' || doc.reviewStatus === statusFilter;
      return matchesSearch && matchesCategory && matchesStage && matchesStatus;
    })
    .sort((a, b) => getSortPriority(a.reviewStatus) - getSortPriority(b.reviewStatus));

  const totalFiles = documents.length;
  const pendingReview = documents.filter(d => d.reviewStatus === 'Pending Review' || d.reviewStatus === 'In Review').length;
  const issuesFound = documents.filter(d => d.reviewStatus === 'Issue Found').length;
  const linkedToDD = documents.filter(d => d.relatedItem.includes('DD')).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-sm font-bold text-gray-900">Documents</h2>
          <p className="text-[10px] text-gray-500 mt-0.5">Manage company files, data room links and review status.</p>
          <div className="flex items-center gap-4 mt-3">
            <span className="text-[9px] text-gray-500">
              <span className="font-bold text-gray-900">{totalFiles}</span> Total Files
            </span>
            <span className="text-[9px] text-gray-300">•</span>
            <span className="text-[9px] text-gray-500">
              <span className="font-bold text-purple-600">{pendingReview}</span> Pending Review
            </span>
            <span className="text-[9px] text-gray-300">•</span>
            <span className="text-[9px] text-gray-500">
              <span className="font-bold text-red-600">{issuesFound}</span> Issues Found
            </span>
            <span className="text-[9px] text-gray-300">•</span>
            <span className="text-[9px] text-gray-500">
              <span className="font-bold text-purple-600">{linkedToDD}</span> Linked to DD
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="text-[10px] font-bold text-gray-400 hover:text-gray-600 flex items-center gap-1">
            <MessageSquare size={12} />
          </button>
        </div>
      </div>

      {/* Documents Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        {/* Action Bar */}
        <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAddDocModalOpen(true)}
              className="text-[10px] font-bold text-white bg-purple-600 hover:bg-purple-700 px-3 py-1.5 rounded flex items-center gap-1"
            >
              <Plus size={12} /> Add Document
            </button>
            <button
              onClick={() => setLinkFileModalOpen(true)}
              className="text-[10px] font-bold text-purple-600 hover:text-purple-700 border border-purple-200 hover:border-purple-300 px-3 py-1.5 rounded flex items-center gap-1"
            >
              <LinkIcon size={12} /> Link File
            </button>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search documents..."
                value={docSearch}
                onChange={(e) => setDocSearch(e.target.value)}
                className="text-[10px] pl-8 pr-3 py-1.5 border border-gray-200 rounded w-48 focus:ring-1 focus:ring-purple-500 focus:outline-none"
              />
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="text-[10px] px-2 py-1.5 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none"
            >
              <option>All Categories</option>
              <option>Pitch Deck</option>
              <option>Financials</option>
              <option>Cap Table</option>
              <option>Legal / Corporate</option>
              <option>Commercial Contract</option>
              <option>Product / Technology</option>
              <option>Team / HR</option>
              <option>Fundraising</option>
              <option>Investment Document</option>
              <option>Other</option>
            </select>
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="text-[10px] px-2 py-1.5 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none"
            >
              <option>All Stages</option>
              <option>Sourced</option>
              <option>Intro Call</option>
              <option>Pre-Memo</option>
              <option>Group Call</option>
              <option>Due Diligence</option>
              <option>IC Review</option>
              <option>Term Negotiation</option>
              <option>Closing</option>
              <option>Portfolio</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-[10px] px-2 py-1.5 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none"
            >
              <option>All Statuses</option>
              <option>Issue Found</option>
              <option>Pending Review</option>
              <option>In Review</option>
              <option>Not Reviewed</option>
              <option>Reviewed</option>
            </select>
          </div>
        </div>

        {/* Documents Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-[10px]">
            <thead className="bg-gray-50 sticky top-0 z-10">
              <tr className="border-b border-gray-100">
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Document Name</th>
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Category</th>
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Related Stage</th>
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Review Status</th>
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Linked To</th>
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Reviewer</th>
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Added Date</th>
                <th className="text-right px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocs.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-gray-400">
                    <FileText size={32} className="mx-auto mb-3 opacity-30" />
                    <p className="text-[11px] font-medium">No documents found</p>
                    <button
                      onClick={() => setAddDocModalOpen(true)}
                      className="text-[10px] text-purple-600 hover:text-purple-700 font-bold mt-2"
                    >
                      + Add Document
                    </button>
                  </td>
                </tr>
              ) : (
                filteredDocs.map((doc) => (
                  <tr
                    key={doc.id}
                    className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <FileText size={14} className="text-gray-400 flex-shrink-0" />
                        <span className="font-medium text-gray-900">{doc.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{doc.category}</td>
                    <td className="px-4 py-3 text-gray-600">{doc.relatedStage}</td>
                    <td className="px-4 py-3">{getStatusBadge(doc.reviewStatus)}</td>
                    <td className="px-4 py-3">
                      {getLinkedToBadge(doc.relatedItem) || <span className="text-gray-400">—</span>}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {doc.reviewer === 'Missing Data' ? (
                        <span className="text-[9px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded font-bold">Missing Data</span>
                      ) : (
                        doc.reviewer
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-500">
                      {doc.addedDate === 'Missing Data' ? (
                        <span className="text-[9px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded font-bold">Missing Data</span>
                      ) : (
                        doc.addedDate
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => {/* Open file */}}
                          className="text-gray-400 hover:text-purple-600 transition-colors"
                          title="Open File"
                        >
                          <ExternalLink size={14} />
                        </button>
                        <div className="relative">
                          <button
                            onClick={() => setDocMenuOpen(docMenuOpen === doc.id ? null : doc.id)}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                          >
                            <MoreHorizontal size={14} />
                          </button>
                          {docMenuOpen === doc.id && (
                            <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                              <button
                                onClick={() => { setDocDetailDrawer(doc.id); setDocMenuOpen(null); }}
                                className="w-full text-left px-4 py-2 text-[10px] text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                              >
                                <Eye size={12} /> View Details
                              </button>
                              <button className="w-full text-left px-4 py-2 text-[10px] text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                                <Edit2 size={12} /> Edit Metadata
                              </button>
                              <button className="w-full text-left px-4 py-2 text-[10px] text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                                <LinkIcon size={12} /> Replace Link
                              </button>
                              <button className="w-full text-left px-4 py-2 text-[10px] text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                                <MessageSquare size={12} /> Add Note
                              </button>
                              <div className="h-px bg-gray-100 my-1" />
                              <button className="w-full text-left px-4 py-2 text-[10px] text-gray-700 hover:bg-gray-50">Link to DD</button>
                              <button className="w-full text-left px-4 py-2 text-[10px] text-gray-700 hover:bg-gray-50">Link to Meeting</button>
                              <button className="w-full text-left px-4 py-2 text-[10px] text-gray-700 hover:bg-gray-50">Link to IC Review</button>
                              <div className="h-px bg-gray-100 my-1" />
                              <button className="w-full text-left px-4 py-2 text-[10px] text-green-600 hover:bg-green-50 flex items-center gap-2">
                                <CheckCircle size={12} /> Mark Reviewed
                              </button>
                              <button className="w-full text-left px-4 py-2 text-[10px] text-red-600 hover:bg-red-50 flex items-center gap-2">
                                <AlertCircle size={12} /> Flag Issue
                              </button>
                              <button className="w-full text-left px-4 py-2 text-[10px] text-gray-500 hover:bg-gray-50">Archive Document</button>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Link File Modal */}
      {linkFileModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setLinkFileModalOpen(false)}>
          <div className="bg-white rounded-lg w-full max-w-lg p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-gray-900">Link External File</h3>
              <button onClick={() => setLinkFileModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={16} />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-bold text-gray-700 block mb-1">Document Name</label>
                <input type="text" className="w-full text-[10px] px-3 py-2 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-700 block mb-1">Category</label>
                <select className="w-full text-[10px] px-3 py-2 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none">
                  <option>Select category...</option>
                  <option>Pitch Deck</option>
                  <option>Financials</option>
                  <option>Cap Table</option>
                  <option>Legal / Corporate</option>
                  <option>Product / Technology</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-700 block mb-1">Paste OneDrive / SharePoint / Google Drive Link</label>
                <input
                  type="url"
                  placeholder="https://..."
                  className="w-full text-[10px] px-3 py-2 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold text-gray-700 block mb-1">Related Stage</label>
                  <select className="w-full text-[10px] px-3 py-2 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none">
                    <option>Select stage...</option>
                    <option>Due Diligence</option>
                    <option>IC Review</option>
                    <option>Initial Assessment</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-700 block mb-1">Reviewer</label>
                  <input type="text" className="w-full text-[10px] px-3 py-2 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-700 block mb-1">Review Status</label>
                <select className="w-full text-[10px] px-3 py-2 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none">
                  <option>Not Reviewed</option>
                  <option>In Review</option>
                  <option>Reviewed</option>
                  <option>Issue Found</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-700 block mb-1">Notes</label>
                <textarea
                  rows={3}
                  className="w-full text-[10px] px-3 py-2 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none resize-none"
                  placeholder="Add any relevant notes..."
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 mt-6">
              <button
                onClick={() => setLinkFileModalOpen(false)}
                className="text-[10px] font-bold text-gray-600 hover:text-gray-700 px-4 py-2"
              >
                Cancel
              </button>
              <button
                onClick={() => setLinkFileModalOpen(false)}
                className="text-[10px] font-bold text-white bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded"
              >
                Save File
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
