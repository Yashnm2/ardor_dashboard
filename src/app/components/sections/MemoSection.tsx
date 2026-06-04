import React, { useState } from 'react';
import {
  FileText, Download, History, RefreshCw, Save, Sparkles,
  MoreHorizontal, MessageSquare, X, CheckCircle, Clock,
  Bold, Italic, Underline, Strikethrough, List, ListOrdered,
  Link as LinkIcon, Undo, Redo, Type, Palette, Highlighter,
  ChevronDown, IndentDecrease, IndentIncrease
} from 'lucide-react';

interface MemoSectionProps {
  memoExists: boolean;
  onGenerateMemo: () => void;
  onStartBlank: () => void;
}

export function MemoSection({
  memoExists,
  onGenerateMemo,
  onStartBlank
}: MemoSectionProps) {
  const [hasEdits, setHasEdits] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [commentPanelOpen, setCommentPanelOpen] = useState(false);
  const [updateModalOpen, setUpdateModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [memoContent, setMemoContent] = useState('');
  const [isAIDraft, setIsAIDraft] = useState(false);

  const handleSave = () => {
    setHasEdits(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleGenerateDraft = () => {
    setIsAIDraft(true);
    onGenerateMemo();
  };

  // Empty State
  if (!memoExists) {
    return (
      <div className="max-w-2xl mx-auto mt-24">
        <div className="text-center bg-white rounded-2xl border-2 border-dashed border-gray-200 p-12">
          <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileText size={32} className="text-purple-600" />
          </div>
          <h3 className="text-sm font-bold text-gray-900 mb-2">Investment Memo</h3>
          <p className="text-[11px] text-gray-500 mb-1">No investment memo has been created for this company.</p>
          <p className="text-[11px] text-gray-500 mb-8">Generate a draft from existing company data or start writing manually.</p>

          <div className="flex items-center justify-center gap-3 mb-6">
            <button
              onClick={handleGenerateDraft}
              className="text-[11px] font-bold text-white bg-purple-600 hover:bg-purple-700 px-6 py-2.5 rounded-lg flex items-center gap-2"
            >
              <Sparkles size={14} /> Generate Draft
            </button>
            <button
              onClick={onStartBlank}
              className="text-[11px] font-bold text-purple-600 hover:text-purple-700 border border-purple-200 hover:border-purple-300 px-6 py-2.5 rounded-lg"
            >
              Start Blank Memo
            </button>
          </div>

          <p className="text-[9px] text-gray-400 italic">
            Generated content must be reviewed and approved by the investment team before use.
          </p>
        </div>
      </div>
    );
  }

  // Memo Editor State
  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-5">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-sm font-bold text-gray-900">Investment Memo</h2>
              {isAIDraft && (
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-[9px] font-bold bg-amber-100 text-amber-700">
                  <Sparkles size={10} /> AI Draft — Review Required
                </span>
              )}
              <button
                onClick={() => setCommentPanelOpen(!commentPanelOpen)}
                className="text-gray-400 hover:text-gray-600 ml-2"
                title="Comments"
              >
                <MessageSquare size={14} />
              </button>
            </div>
            <div className="flex items-center gap-4 text-[10px] text-gray-500">
              <span>Last updated: <strong className="text-gray-700">05 Jun 2026, 3:42 PM</strong></span>
              <span className="text-gray-300">•</span>
              <span>Prepared by: <strong className="text-gray-700">Amara Diallo</strong></span>
              <span className="text-gray-300">•</span>
              <span className="inline-flex items-center gap-1">
                Status: <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-purple-100 text-purple-700 flex items-center gap-1">
                  <Clock size={9} /> Draft
                </span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleGenerateDraft}
              className="text-[10px] font-bold text-purple-600 hover:text-purple-700 border border-purple-200 hover:border-purple-300 px-3 py-1.5 rounded flex items-center gap-1"
            >
              <Sparkles size={12} /> Generate Draft
            </button>
            <button
              onClick={() => setUpdateModalOpen(true)}
              className="text-[10px] font-bold text-gray-600 hover:text-gray-700 border border-gray-200 hover:border-gray-300 px-3 py-1.5 rounded flex items-center gap-1"
            >
              <RefreshCw size={12} /> Update from Company Report
            </button>
            <button className="text-[10px] font-bold text-gray-600 hover:text-gray-700 border border-gray-200 hover:border-gray-300 px-3 py-1.5 rounded flex items-center gap-1">
              <Download size={12} /> Download
            </button>
            <button
              onClick={handleSave}
              disabled={!hasEdits}
              className={`text-[10px] font-bold px-3 py-1.5 rounded flex items-center gap-1 ${
                hasEdits
                  ? 'text-white bg-purple-600 hover:bg-purple-700'
                  : 'text-gray-400 bg-gray-100 cursor-not-allowed'
              }`}
            >
              <Save size={12} /> Save Changes
            </button>
            <div className="relative">
              <button
                onClick={() => setMoreMenuOpen(!moreMenuOpen)}
                className="text-gray-400 hover:text-gray-600 p-1.5"
              >
                <MoreHorizontal size={16} />
              </button>
              {moreMenuOpen && (
                <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                  <button className="w-full text-left px-4 py-2 text-[10px] text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                    <History size={12} /> Version History
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Rich Text Editor Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        {/* Toolbar */}
        <div className="border-b border-gray-200 bg-gray-50 px-4 py-2 flex items-center gap-1 flex-wrap">
          <button className="p-1.5 hover:bg-gray-200 rounded text-gray-700" title="Bold">
            <Bold size={14} />
          </button>
          <button className="p-1.5 hover:bg-gray-200 rounded text-gray-700" title="Italic">
            <Italic size={14} />
          </button>
          <button className="p-1.5 hover:bg-gray-200 rounded text-gray-700" title="Underline">
            <Underline size={14} />
          </button>
          <button className="p-1.5 hover:bg-gray-200 rounded text-gray-700" title="Strikethrough">
            <Strikethrough size={14} />
          </button>

          <div className="w-px h-6 bg-gray-300 mx-1" />

          <select className="text-[10px] px-2 py-1 border border-gray-200 rounded bg-white">
            <option>Normal Text</option>
            <option>Heading 1</option>
            <option>Heading 2</option>
            <option>Heading 3</option>
          </select>

          <select className="text-[10px] px-2 py-1 border border-gray-200 rounded bg-white">
            <option>Font Size</option>
            <option>Small</option>
            <option>Normal</option>
            <option>Large</option>
          </select>

          <div className="w-px h-6 bg-gray-300 mx-1" />

          <div className="relative">
            <button className="p-1.5 hover:bg-gray-200 rounded text-gray-700 flex items-center gap-1" title="Text Colour">
              <Palette size={14} />
              <ChevronDown size={10} />
            </button>
          </div>

          <div className="relative">
            <button className="p-1.5 hover:bg-gray-200 rounded text-gray-700 flex items-center gap-1" title="Highlight">
              <Highlighter size={14} />
              <ChevronDown size={10} />
            </button>
          </div>

          <div className="w-px h-6 bg-gray-300 mx-1" />

          <button className="p-1.5 hover:bg-gray-200 rounded text-gray-700" title="Bullet List">
            <List size={14} />
          </button>
          <button className="p-1.5 hover:bg-gray-200 rounded text-gray-700" title="Numbered List">
            <ListOrdered size={14} />
          </button>
          <button className="p-1.5 hover:bg-gray-200 rounded text-gray-700" title="Decrease Indent">
            <IndentDecrease size={14} />
          </button>
          <button className="p-1.5 hover:bg-gray-200 rounded text-gray-700" title="Increase Indent">
            <IndentIncrease size={14} />
          </button>

          <div className="w-px h-6 bg-gray-300 mx-1" />

          <button className="p-1.5 hover:bg-gray-200 rounded text-gray-700" title="Insert Link">
            <LinkIcon size={14} />
          </button>

          <div className="w-px h-6 bg-gray-300 mx-1" />

          <button className="p-1.5 hover:bg-gray-200 rounded text-gray-700" title="Undo">
            <Undo size={14} />
          </button>
          <button className="p-1.5 hover:bg-gray-200 rounded text-gray-700" title="Redo">
            <Redo size={14} />
          </button>
        </div>

        {/* Document Editor Content */}
        <div
          className="p-8 min-h-[800px] prose prose-sm max-w-none"
          contentEditable
          onInput={() => setHasEdits(true)}
          suppressContentEditableWarning
        >
          <h1 className="text-lg font-bold text-gray-900 mb-6">1. Executive Summary</h1>
          <p className="text-[11px] text-gray-500 italic mb-8">[Enter a concise summary of the company, investment opportunity and current recommendation.]</p>

          <h1 className="text-lg font-bold text-gray-900 mb-4 mt-12">2. Key Investment Highlights</h1>
          <ul className="text-[11px] text-gray-700 space-y-2 mb-8">
            <li><strong>Market Opportunity:</strong> [To Fill]</li>
            <li><strong>Product / Solution:</strong> [To Fill]</li>
            <li><strong>Business Model:</strong> [To Fill]</li>
            <li><strong>Traction:</strong> [To Fill]</li>
            <li><strong>Team:</strong> [To Fill]</li>
            <li><strong>Strategic Fit with 6igma:</strong> [To Fill]</li>
          </ul>

          <h1 className="text-lg font-bold text-gray-900 mb-4 mt-12">3. Key Concerns / Risks</h1>
          <ul className="text-[11px] text-gray-700 space-y-2 mb-8">
            <li><strong>Market or competition risk:</strong> [To Fill]</li>
            <li><strong>Product or technology risk:</strong> [To Fill]</li>
            <li><strong>Financial or unit economics risk:</strong> [To Fill]</li>
            <li><strong>Regulatory or legal risk:</strong> [To Fill]</li>
            <li><strong>Team or execution risk:</strong> [To Fill]</li>
          </ul>

          <h1 className="text-lg font-bold text-gray-900 mb-4 mt-12">4. Traction & Financial Performance</h1>
          <ul className="text-[11px] text-gray-700 space-y-2 mb-8">
            <li><strong>Latest Users / Customers:</strong> [To Fill]</li>
            <li><strong>Monthly Revenue / MRR:</strong> [To Fill]</li>
            <li><strong>ARR / Annualized Revenue Run Rate:</strong> [To Fill]</li>
            <li><strong>Gross Margin:</strong> [To Fill]</li>
            <li><strong>Burn / Net Profit or Loss:</strong> [To Fill]</li>
            <li><strong>Runway:</strong> [To Fill]</li>
          </ul>

          <h1 className="text-lg font-bold text-gray-900 mb-4 mt-12">5. Investment Needs & Funding</h1>
          <ul className="text-[11px] text-gray-700 space-y-2 mb-8">
            <li><strong>Round Size / Amount Being Raised:</strong> [To Fill]</li>
            <li><strong>Target Close:</strong> [To Fill]</li>
            <li><strong>Instrument:</strong> [To Fill]</li>
            <li><strong>Valuation Cap / Valuation:</strong> [To Fill]</li>
            <li><strong>Discount:</strong> [To Fill]</li>
            <li><strong>Lead / Key Co-investors:</strong> [To Fill]</li>
            <li><strong>Committed Investors:</strong> [To Fill]</li>
            <li><strong>Remaining Room for 6igma:</strong> [To Fill]</li>
          </ul>

          <h1 className="text-lg font-bold text-gray-900 mb-4 mt-12">6. Due Diligence Findings</h1>

          <p className="text-[11px] font-bold text-gray-900 mb-2">Documents Reviewed:</p>
          <ul className="text-[11px] text-gray-700 space-y-1 mb-4">
            <li>[To Fill]</li>
          </ul>

          <p className="text-[11px] font-bold text-gray-900 mb-2">Material Findings:</p>
          <ul className="text-[11px] text-gray-700 space-y-1 mb-4">
            <li>[To Fill]</li>
          </ul>

          <p className="text-[11px] font-bold text-gray-900 mb-2">Outstanding Items:</p>
          <ul className="text-[11px] text-gray-700 space-y-1 mb-4">
            <li>[To Fill]</li>
          </ul>

          <p className="text-[11px] font-bold text-gray-900 mb-2">Required Before Closing:</p>
          <ul className="text-[11px] text-gray-700 space-y-1 mb-8">
            <li>[To Fill]</li>
          </ul>

          <h1 className="text-lg font-bold text-gray-900 mb-4 mt-12">7. Exit Opportunities</h1>
          <ul className="text-[11px] text-gray-700 space-y-2 mb-8">
            <li><strong>Potential Exit Routes:</strong> [To Fill]</li>
            <li><strong>Founders' Aspiration:</strong> [To Fill]</li>
            <li><strong>6igma View:</strong> [To Fill]</li>
          </ul>

          <h1 className="text-lg font-bold text-gray-900 mb-4 mt-12">8. Recommendation & Next Steps</h1>

          <p className="text-[11px] font-bold text-gray-900 mb-2">Recommendation:</p>
          <p className="text-[11px] text-gray-500 italic mb-4">[Proceed / Watch / Pass / More DD Required]</p>

          <p className="text-[11px] font-bold text-gray-900 mb-2">Rationale:</p>
          <p className="text-[11px] text-gray-500 italic mb-4">[Enter concise investment rationale.]</p>

          <p className="text-[11px] font-bold text-gray-900 mb-2">Next Steps:</p>
          <ol className="text-[11px] text-gray-700 space-y-1 mb-4">
            <li>[To Fill]</li>
            <li>[To Fill]</li>
            <li>[To Fill]</li>
          </ol>

          <p className="text-[11px] font-bold text-gray-900 mb-2">Conditions Before Investment:</p>
          <ul className="text-[11px] text-gray-700 space-y-1 mb-8">
            <li>[To Fill]</li>
          </ul>
        </div>
      </div>

      {/* Update from Company Report Modal */}
      {updateModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setUpdateModalOpen(false)}>
          <div className="bg-white rounded-lg w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-gray-900">Update from Company Report</h3>
              <button onClick={() => setUpdateModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={16} />
              </button>
            </div>
            <p className="text-[10px] text-gray-600 mb-6">
              Pull updated information from Company Report and Due Diligence?
            </p>
            <p className="text-[9px] text-amber-600 bg-amber-50 border border-amber-100 rounded p-3 mb-6">
              This will suggest updates based on the latest data. Your existing content will not be overwritten automatically.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setUpdateModalOpen(false)}
                className="text-[10px] font-bold text-gray-600 hover:text-gray-700 px-4 py-2"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setUpdateModalOpen(false);
                  // Insert suggested updates logic here
                }}
                className="text-[10px] font-bold text-white bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded"
              >
                Insert Suggested Updates
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Comment Panel */}
      {commentPanelOpen && (
        <div className="fixed right-0 top-0 bottom-0 w-80 bg-white shadow-2xl border-l border-gray-200 z-40 overflow-y-auto">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-xs font-bold text-gray-900">Comments</h3>
            <button onClick={() => setCommentPanelOpen(false)} className="text-gray-400 hover:text-gray-600">
              <X size={16} />
            </button>
          </div>
          <div className="p-4">
            <textarea
              placeholder="Add a comment..."
              className="w-full text-[10px] px-3 py-2 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none resize-none"
              rows={3}
            />
            <button className="mt-2 text-[10px] font-bold text-white bg-purple-600 hover:bg-purple-700 px-3 py-1.5 rounded w-full">
              Post Comment
            </button>
            <p className="text-[9px] text-gray-400 text-center mt-4">No comments yet</p>
          </div>
        </div>
      )}

      {/* Save Toast */}
      {showToast && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 z-50">
          <CheckCircle size={16} />
          <span className="text-[11px] font-bold">Investment Memo saved.</span>
        </div>
      )}
    </div>
  );
}
