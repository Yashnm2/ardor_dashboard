import React from 'react';
import {
  Edit2, MessageSquare, Plus, Upload, ClipboardList, X, AlertCircle
} from 'lucide-react';
import { MarketContentEditor } from '../MarketContentEditor';
import { MarketCommentBox } from '../MarketCommentBox';

export type RoundTerm = {
  id: string;
  term: string;
  currentInfo: string;
  statusNote: string;
  isHighlighted?: boolean;
};

export type CapTableRow = {
  id: string;
  shareholderName: string;
  shareholderType: string;
  shares: string;
  ownershipPct: string;
  securityType: string;
  notes: string;
};

export type UseOfFundsRow = {
  id: string;
  category: string;
  amount: string;
  percentage: string;
  purpose: string;
  status: string;
};

export type FundingHistoryRow = {
  id: string;
  date: string;
  round: string;
  amountRaised: string;
  instrument: string;
  valuationCap: string;
  investors: string;
  status: string;
};

type FundingCardType = 'offering' | 'captable' | 'useoffunds' | 'history' | null;

interface FundingSectionProps {
  editingFundingCard: FundingCardType;
  setEditingFundingCard: React.Dispatch<React.SetStateAction<FundingCardType>>;
  fundingEditContent: string;
  fundingCommentOpen: FundingCardType;
  setFundingCommentOpen: React.Dispatch<React.SetStateAction<FundingCardType>>;
  capTableView: 'current' | 'proforma';
  setCapTableView: React.Dispatch<React.SetStateAction<'current' | 'proforma'>>;
  fundingImportModalOpen: boolean;
  setFundingImportModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  fundingPasteModalOpen: boolean;
  setFundingPasteModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  roundTerms: RoundTerm[];
  setRoundTerms: React.Dispatch<React.SetStateAction<RoundTerm[]>>;
  capTableRows: CapTableRow[];
  setCapTableRows: React.Dispatch<React.SetStateAction<CapTableRow[]>>;
  useOfFundsRows: UseOfFundsRow[];
  setUseOfFundsRows: React.Dispatch<React.SetStateAction<UseOfFundsRow[]>>;
  fundingHistoryRows: FundingHistoryRow[];
  setFundingHistoryRows: React.Dispatch<React.SetStateAction<FundingHistoryRow[]>>;
  editingCell: { rowId: string; field: string } | null;
  setEditingCell: React.Dispatch<React.SetStateAction<{ rowId: string; field: string } | null>>;
  handleEditFundingCard: (cardType: FundingCardType) => void;
  handleSaveFundingCard: (content: string) => void;
  handleCancelFundingEdit: () => void;
  handlePostFundingComment: (cardType: FundingCardType, comment: string) => void;
}

export function FundingSection({
  editingFundingCard,
  fundingEditContent,
  fundingCommentOpen,
  setFundingCommentOpen,
  capTableView,
  setCapTableView,
  fundingImportModalOpen,
  setFundingImportModalOpen,
  fundingPasteModalOpen,
  setFundingPasteModalOpen,
  roundTerms,
  setRoundTerms,
  capTableRows,
  setCapTableRows,
  useOfFundsRows,
  setUseOfFundsRows,
  fundingHistoryRows,
  setFundingHistoryRows,
  editingCell,
  setEditingCell,
  handleEditFundingCard,
  handleSaveFundingCard,
  handleCancelFundingEdit,
  handlePostFundingComment
}: FundingSectionProps) {

  const renderEditableCell = (
    rowId: string,
    field: string,
    value: string,
    updateFn: (id: string, field: string, value: string) => void,
    isHighlighted = false,
    isBold = false
  ) => {
    const isEditing = editingCell?.rowId === rowId && editingCell?.field === field;

    return (
      <td className={`px-3 py-2.5 ${isBold ? 'font-medium text-gray-900' : 'text-gray-700'} ${isHighlighted ? 'bg-purple-50/50' : ''}`}>
        {isEditing ? (
          <input
            type="text"
            value={value}
            onChange={(e) => updateFn(rowId, field, e.target.value)}
            onBlur={() => setEditingCell(null)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === 'Escape') setEditingCell(null);
            }}
            autoFocus
            className="w-full px-2 py-1 text-[10px] border border-purple-400 rounded focus:ring-1 focus:ring-purple-600 focus:outline-none"
          />
        ) : (
          <div
            onClick={() => setEditingCell({ rowId, field })}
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
          <h2 className="text-lg md:text-xl font-black text-gray-900 tracking-tight">Investment Needs & Funding</h2>
        </div>

        {/* 1. CURRENT OFFERING / ROUND TERMS */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-4 md:mb-5 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-50">
            <h3 className="text-xs font-bold text-gray-900">Current Offering / Round Terms</h3>
          </div>

          <div className="px-5 py-4">
            {editingFundingCard === 'offering' ? (
              <MarketContentEditor
                cardType="Current Offering Context"
                initialContent={fundingEditContent}
                placeholder="Explain why the company is raising capital, the strategic objectives for this round, and how the funding will support the company's growth trajectory..."
                onSave={handleSaveFundingCard}
                onCancel={handleCancelFundingEdit}
                minHeight={120}
                helperText="Add context about the current fundraising round. Supports bold, italic, bullet points."
              />
            ) : (
              <>
                <p className="text-xs text-gray-700 leading-relaxed mb-4">
                  Sleepify is raising US$2.0M to accelerate product development, expand customer acquisition channels, and strengthen market position in the premium direct-to-consumer sleep products category. The funding will support critical team expansion, regulatory compliance preparation, and working capital for operational scaling as the company transitions from early traction to sustainable growth.
                </p>

                {fundingCommentOpen === 'offering' && (
                  <MarketCommentBox
                    onPost={(comment) => handlePostFundingComment('offering', comment)}
                    onCancel={() => setFundingCommentOpen(null)}
                  />
                )}
              </>
            )}

            {/* Round Terms Table */}
            {editingFundingCard !== 'offering' && (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-[10px] border-collapse">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[200px]">Term</th>
                      <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[200px]">Current Information</th>
                      <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[180px]">Status / Note</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {roundTerms.map((term) => (
                      <tr
                        key={term.id}
                        className={`border-b border-gray-100 hover:bg-purple-50/30 transition-colors ${term.isHighlighted ? 'bg-purple-50/50' : ''}`}
                      >
                        <td className="px-3 py-2.5 font-medium text-gray-900">{term.term}</td>
                        {renderEditableCell(
                          term.id,
                          'currentInfo',
                          term.currentInfo,
                          (id, field, value) => {
                            setRoundTerms(roundTerms.map(t =>
                              t.id === id ? { ...t, currentInfo: value } : t
                            ));
                          },
                          term.isHighlighted
                        )}
                        {renderEditableCell(
                          term.id,
                          'statusNote',
                          term.statusNote,
                          (id, field, value) => {
                            setRoundTerms(roundTerms.map(t =>
                              t.id === id ? { ...t, statusNote: value } : t
                            ));
                          },
                          term.isHighlighted
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="mt-3">
                  <button
                    onClick={() => {
                      const newTerm: RoundTerm = {
                        id: `rt-${Date.now()}`,
                        term: '',
                        currentInfo: '',
                        statusNote: ''
                      };
                      setRoundTerms([...roundTerms, newTerm]);
                    }}
                    className="text-[10px] font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1"
                  >
                    <Plus size={12} />
                    Add Term
                  </button>
                </div>
              </div>
            )}
          </div>

          {editingFundingCard !== 'offering' && (
            <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
              <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 01 Jun 2026</div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleEditFundingCard('offering')}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <Edit2 size={14} className="text-gray-400" />
                </button>
                <button
                  onClick={() => setFundingCommentOpen('offering')}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <MessageSquare size={14} className="text-gray-400" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 2. CURRENT CAP TABLE */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-4 md:mb-5 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold text-gray-900">Current Cap Table</h3>
              <span className="text-[9px] text-gray-500">Last Updated: 01 Jun 2026</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setCapTableView('current')}
                className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition-colors ${
                  capTableView === 'current'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Current Cap Table
              </button>
              <button
                onClick={() => setCapTableView('proforma')}
                className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition-colors ${
                  capTableView === 'proforma'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Post-Round Pro Forma
              </button>
            </div>
          </div>

          <div className="px-5 py-3 border-b border-gray-100 flex flex-wrap items-center gap-2 bg-gray-50/50">
            <button
              onClick={() => setFundingImportModalOpen(true)}
              className="px-3 py-1.5 text-[10px] font-bold text-purple-600 border border-purple-200 rounded-lg hover:bg-purple-50 transition-colors flex items-center gap-1"
            >
              <Upload size={12} />
              Import Excel / CSV
            </button>
            <button
              onClick={() => setFundingPasteModalOpen(true)}
              className="px-3 py-1.5 text-[10px] font-bold text-purple-600 border border-purple-200 rounded-lg hover:bg-purple-50 transition-colors flex items-center gap-1"
            >
              <ClipboardList size={12} />
              Paste Data
            </button>
            <button
              onClick={() => {
                const newRow: CapTableRow = {
                  id: `ct-${Date.now()}`,
                  shareholderName: '',
                  shareholderType: '',
                  shares: '',
                  ownershipPct: '',
                  securityType: '',
                  notes: ''
                };
                setCapTableRows([...capTableRows, newRow]);
              }}
              className="px-3 py-1.5 text-[10px] font-bold text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-1"
            >
              <Plus size={12} />
              Add Shareholder
            </button>
            <button className="px-3 py-1.5 text-[10px] font-bold text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-1">
              <Plus size={12} />
              Add Column
            </button>
          </div>

          <div className="px-5 py-4">
            {capTableView === 'current' ? (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full text-[10px] border-collapse">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[180px]">Shareholder Name</th>
                        <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[140px]">Shareholder Type</th>
                        <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[120px]">Shares</th>
                        <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[120px]">Ownership %</th>
                        <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[180px]">Security Type</th>
                        <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[200px]">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white">
                      {capTableRows.map((row) => (
                        <tr key={row.id} className="border-b border-gray-100 hover:bg-purple-50/30 transition-colors">
                          {renderEditableCell(
                            row.id,
                            'shareholderName',
                            row.shareholderName,
                            (id, field, value) => {
                              setCapTableRows(capTableRows.map(r =>
                                r.id === id ? { ...r, shareholderName: value } : r
                              ));
                            },
                            false,
                            true
                          )}
                          {renderEditableCell(
                            row.id,
                            'shareholderType',
                            row.shareholderType,
                            (id, field, value) => {
                              setCapTableRows(capTableRows.map(r =>
                                r.id === id ? { ...r, shareholderType: value } : r
                              ));
                            }
                          )}
                          {renderEditableCell(
                            row.id,
                            'shares',
                            row.shares,
                            (id, field, value) => {
                              setCapTableRows(capTableRows.map(r =>
                                r.id === id ? { ...r, shares: value } : r
                              ));
                            }
                          )}
                          {renderEditableCell(
                            row.id,
                            'ownershipPct',
                            row.ownershipPct,
                            (id, field, value) => {
                              setCapTableRows(capTableRows.map(r =>
                                r.id === id ? { ...r, ownershipPct: value } : r
                              ));
                            }
                          )}
                          {renderEditableCell(
                            row.id,
                            'securityType',
                            row.securityType,
                            (id, field, value) => {
                              setCapTableRows(capTableRows.map(r =>
                                r.id === id ? { ...r, securityType: value } : r
                              ));
                            }
                          )}
                          {renderEditableCell(
                            row.id,
                            'notes',
                            row.notes,
                            (id, field, value) => {
                              setCapTableRows(capTableRows.map(r =>
                                r.id === id ? { ...r, notes: value } : r
                              ));
                            }
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                  <div>
                    <div className="text-[9px] text-gray-500 mb-1">Founder Ownership</div>
                    <div className="text-xs font-bold text-gray-900">72.0%</div>
                  </div>
                  <div>
                    <div className="text-[9px] text-gray-500 mb-1">ESOP Pool</div>
                    <div className="text-xs font-bold text-gray-900">10.0%</div>
                  </div>
                  <div>
                    <div className="text-[9px] text-gray-500 mb-1">Existing Investor Ownership</div>
                    <div className="text-xs font-bold text-gray-900">18.0%</div>
                  </div>
                  <div>
                    <div className="text-[9px] text-gray-500 mb-1">Fully Diluted Ownership</div>
                    <div className="text-xs font-bold text-gray-900">
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="py-12 text-center">
                <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-3">
                  <AlertCircle size={24} className="text-purple-600" />
                </div>
                <p className="text-xs text-gray-700 font-medium mb-2">Post-Round Pro Forma Not Available</p>
                <p className="text-[10px] text-gray-500">Enter round details and current cap table data to calculate post-round ownership.</p>
              </div>
            )}
          </div>

          <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
            <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 01 Jun 2026</div>
            <div className="flex items-center gap-2">
              <button className="p-1 hover:bg-gray-100 rounded">
                <Edit2 size={14} className="text-gray-400" />
              </button>
              <button
                onClick={() => setFundingCommentOpen('captable')}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <MessageSquare size={14} className="text-gray-400" />
              </button>
            </div>
          </div>
        </div>

        {/* 3. USE OF FUNDS */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-4 md:mb-5 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-50">
            <h3 className="text-xs font-bold text-gray-900">Use of Funds</h3>
          </div>

          <div className="px-5 py-4">
            <div className="overflow-x-auto">
              <table className="w-full text-[10px] border-collapse">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[200px]">Allocation Category</th>
                    <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[120px]">Amount</th>
                    <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[100px]">Percentage</th>
                    <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[240px]">Purpose / Milestone Supported</th>
                    <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[140px]">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {useOfFundsRows.map((row) => (
                    <tr key={row.id} className="border-b border-gray-100 hover:bg-purple-50/30 transition-colors">
                      {renderEditableCell(
                        row.id,
                        'category',
                        row.category,
                        (id, field, value) => {
                          setUseOfFundsRows(useOfFundsRows.map(r =>
                            r.id === id ? { ...r, category: value } : r
                          ));
                        },
                        false,
                        true
                      )}
                      {renderEditableCell(
                        row.id,
                        'amount',
                        row.amount,
                        (id, field, value) => {
                          setUseOfFundsRows(useOfFundsRows.map(r =>
                            r.id === id ? { ...r, amount: value } : r
                          ));
                        }
                      )}
                      {renderEditableCell(
                        row.id,
                        'percentage',
                        row.percentage,
                        (id, field, value) => {
                          setUseOfFundsRows(useOfFundsRows.map(r =>
                            r.id === id ? { ...r, percentage: value } : r
                          ));
                        }
                      )}
                      {renderEditableCell(
                        row.id,
                        'purpose',
                        row.purpose,
                        (id, field, value) => {
                          setUseOfFundsRows(useOfFundsRows.map(r =>
                            r.id === id ? { ...r, purpose: value } : r
                          ));
                        }
                      )}
                      {renderEditableCell(
                        row.id,
                        'status',
                        row.status,
                        (id, field, value) => {
                          setUseOfFundsRows(useOfFundsRows.map(r =>
                            r.id === id ? { ...r, status: value } : r
                          ));
                        }
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <button
                onClick={() => {
                  const newRow: UseOfFundsRow = {
                    id: `uof-${Date.now()}`,
                    category: '',
                    amount: '',
                    percentage: '',
                    purpose: '',
                    status: ''
                  };
                  setUseOfFundsRows([...useOfFundsRows, newRow]);
                }}
                className="text-[10px] font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1"
              >
                <Plus size={12} />
                Add Row
              </button>
              <div className="flex items-center gap-4">
                <div>
                  <span className="text-[10px] text-gray-500">Total Percentage: </span>
                  <span className="text-[10px] font-bold text-gray-900">100%</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-500">Expected Runway: </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span>
                </div>
              </div>
            </div>
          </div>

          <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
            <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 01 Jun 2026</div>
            <div className="flex items-center gap-2">
              <button className="p-1 hover:bg-gray-100 rounded">
                <Edit2 size={14} className="text-gray-400" />
              </button>
              <button
                onClick={() => setFundingCommentOpen('useoffunds')}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <MessageSquare size={14} className="text-gray-400" />
              </button>
            </div>
          </div>
        </div>

        {/* 4. FUNDING HISTORY */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-4 md:mb-5 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-50">
            <h3 className="text-xs font-bold text-gray-900">Funding History</h3>
          </div>

          <div className="px-5 py-4">
            <div className="overflow-x-auto">
              <table className="w-full text-[10px] border-collapse">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[100px]">Date</th>
                    <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[140px]">Round</th>
                    <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[140px]">Amount Raised</th>
                    <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[120px]">Instrument</th>
                    <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[140px]">Valuation / Cap</th>
                    <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[180px]">Investors</th>
                    <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[120px]">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {fundingHistoryRows.map((row) => (
                    <tr key={row.id} className="border-b border-gray-100 hover:bg-purple-50/30 transition-colors">
                      {renderEditableCell(
                        row.id,
                        'date',
                        row.date,
                        (id, field, value) => {
                          setFundingHistoryRows(fundingHistoryRows.map(r =>
                            r.id === id ? { ...r, date: value } : r
                          ));
                        }
                      )}
                      {renderEditableCell(
                        row.id,
                        'round',
                        row.round,
                        (id, field, value) => {
                          setFundingHistoryRows(fundingHistoryRows.map(r =>
                            r.id === id ? { ...r, round: value } : r
                          ));
                        },
                        false,
                        true
                      )}
                      {renderEditableCell(
                        row.id,
                        'amountRaised',
                        row.amountRaised,
                        (id, field, value) => {
                          setFundingHistoryRows(fundingHistoryRows.map(r =>
                            r.id === id ? { ...r, amountRaised: value } : r
                          ));
                        }
                      )}
                      {renderEditableCell(
                        row.id,
                        'instrument',
                        row.instrument,
                        (id, field, value) => {
                          setFundingHistoryRows(fundingHistoryRows.map(r =>
                            r.id === id ? { ...r, instrument: value } : r
                          ));
                        }
                      )}
                      {renderEditableCell(
                        row.id,
                        'valuationCap',
                        row.valuationCap,
                        (id, field, value) => {
                          setFundingHistoryRows(fundingHistoryRows.map(r =>
                            r.id === id ? { ...r, valuationCap: value } : r
                          ));
                        }
                      )}
                      {renderEditableCell(
                        row.id,
                        'investors',
                        row.investors,
                        (id, field, value) => {
                          setFundingHistoryRows(fundingHistoryRows.map(r =>
                            r.id === id ? { ...r, investors: value } : r
                          ));
                        }
                      )}
                      {renderEditableCell(
                        row.id,
                        'status',
                        row.status,
                        (id, field, value) => {
                          setFundingHistoryRows(fundingHistoryRows.map(r =>
                            r.id === id ? { ...r, status: value } : r
                          ));
                        }
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-3">
              <button
                onClick={() => {
                  const newRow: FundingHistoryRow = {
                    id: `fh-${Date.now()}`,
                    date: '',
                    round: '',
                    amountRaised: '',
                    instrument: '',
                    valuationCap: '',
                    investors: '',
                    status: ''
                  };
                  setFundingHistoryRows([...fundingHistoryRows, newRow]);
                }}
                className="text-[10px] font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1"
              >
                <Plus size={12} />
                Add Round
              </button>
            </div>
          </div>

          <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
            <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 01 Jun 2026</div>
            <div className="flex items-center gap-2">
              <button className="p-1 hover:bg-gray-100 rounded">
                <Edit2 size={14} className="text-gray-400" />
              </button>
              <button
                onClick={() => setFundingCommentOpen('history')}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <MessageSquare size={14} className="text-gray-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Import/Paste Modals for Cap Table */}
        {fundingImportModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-900">Import Cap Table Data</h3>
                <button
                  onClick={() => setFundingImportModalOpen(false)}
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

        {fundingPasteModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-900">Paste Cap Table Data</h3>
                <button
                  onClick={() => setFundingPasteModalOpen(false)}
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
                  onClick={() => setFundingPasteModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setFundingPasteModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700"
                >
                  Import Data
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
