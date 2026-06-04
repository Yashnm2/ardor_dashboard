import React, { useState } from 'react';
import {
  Star, Shield, CheckCircle2, XCircle, Clock, Users, ChevronDown,
  FileText, AlertCircle, MessageSquare, ExternalLink, Send, Paperclip,
  CheckCheck, UserCheck, Calendar, TrendingUp, Flag, AlertTriangle
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { StatusBadge, RiskBadge, ScoreBadge } from './StatusBadge';

interface ICReviewProps {
  onSelectCompany: (id: string) => void;
}

type VoteChoice = 'approve' | 'reject' | 'more-info' | 'abstain' | null;
type ICStatus = 'awaiting-vote' | 'voting-in-progress' | 'approved' | 'rejected' | 'more-info-required' | 'deferred';

interface ICDeal {
  id: string;
  icDate: string;
  recommendation: string;
  proposedInvestment: string;
  valuation: string;
  assignedReviewers: string[];
  votesSubmitted: number;
  totalReviewers: number;
  decisionDeadline: string;
  icStatus: ICStatus;
  thesis: string;
  keyStrengths: string[];
  keyRisks: string[];
  openItems: string[];
  instrument: string;
}

interface Reviewer {
  name: string;
  role: string;
  voteStatus: 'pending' | 'submitted';
  voteChoice: VoteChoice;
  comment: string;
  timestamp?: string;
}

const IC_DEALS: ICDeal[] = [
  {
    id: 'c2',
    icDate: '2026-05-29',
    recommendation: 'Approve',
    proposedInvestment: '$500K',
    valuation: '$18M',
    assignedReviewers: ['Kwame Asante', 'Sarah Thompson', 'David Chen'],
    votesSubmitted: 2,
    totalReviewers: 3,
    decisionDeadline: '2026-06-05',
    icStatus: 'voting-in-progress',
    thesis: 'Enterprise AI automation at right price point for SEA market with clear path to profitability.',
    keyStrengths: [
      'Exceptional founder-market fit with 10+ years domain expertise',
      '82% gross margins with proven unit economics',
      'Strong existing customer pipeline worth $2M ARR'
    ],
    keyRisks: [
      'Customer concentration risk (top 3 = 60% revenue)',
      'Competitive market with larger funded players',
      'Regulatory uncertainty in key markets'
    ],
    openItems: [
      'Final cap table confirmation required',
      'Legal review of term sheet in progress',
      'Reference check with lead customer pending'
    ],
    instrument: 'Equity - Series A'
  },
  {
    id: 'c7',
    icDate: '2026-05-15',
    recommendation: 'Approve',
    proposedInvestment: '$1.5M',
    valuation: '$42M',
    assignedReviewers: ['Kwame Asante', 'Sarah Thompson'],
    votesSubmitted: 2,
    totalReviewers: 2,
    decisionDeadline: '2026-05-22',
    icStatus: 'approved',
    thesis: 'Differentiated climate infrastructure play with strong offtake contracts and government support.',
    keyStrengths: [
      'Secured $15M in offtake contracts',
      'Government backing and regulatory approvals in place',
      'Experienced management team with prior exits'
    ],
    keyRisks: [
      'Project execution risk and timeline delays',
      'Permitting and regulatory dependencies',
      'Capital intensive with long payback period'
    ],
    openItems: [],
    instrument: 'Equity - Series B'
  },
];

const REVIEWERS: Record<string, Reviewer[]> = {
  'c2': [
    {
      name: 'Kwame Asante',
      role: 'Partner',
      voteStatus: 'submitted',
      voteChoice: 'approve',
      comment: 'Strong team and clear market opportunity. Comfortable with valuation given the traction. Recommend we lead.',
      timestamp: '2026-05-28 14:32'
    },
    {
      name: 'Sarah Thompson',
      role: 'Investment Principal',
      voteStatus: 'submitted',
      voteChoice: 'more-info',
      comment: 'Need clarity on customer concentration mitigation strategy before approving. Also want to review the updated financial model.',
      timestamp: '2026-05-28 16:45'
    },
    {
      name: 'David Chen',
      role: 'Partner',
      voteStatus: 'pending',
      voteChoice: null,
      comment: '',
    }
  ],
  'c7': [
    {
      name: 'Kwame Asante',
      role: 'Partner',
      voteStatus: 'submitted',
      voteChoice: 'approve',
      comment: 'Excellent strategic fit. Offtake contracts de-risk the investment significantly.',
      timestamp: '2026-05-16 10:15'
    },
    {
      name: 'Sarah Thompson',
      role: 'Investment Principal',
      voteStatus: 'submitted',
      voteChoice: 'approve',
      comment: 'Aligned with investment thesis. Team has proven execution capability.',
      timestamp: '2026-05-16 11:22'
    }
  ]
};

function KPICard({ label, value, icon, color }: { label: string; value: string | number; icon: React.ReactNode; color: string }) {
  return (
    <div className="bg-white rounded-xl p-4 md:p-5 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between mb-3">
        <div className="p-2 rounded-lg" style={{ background: color + '18' }}>
          <span style={{ color }}>{icon}</span>
        </div>
      </div>
      <div className="text-2xl md:text-3xl font-bold text-gray-900">{value}</div>
      <div className="text-xs text-gray-500 mt-1">{label}</div>
    </div>
  );
}

function ICStatusBadge({ status }: { status: ICStatus }) {
  const config: Record<ICStatus, { label: string; bg: string; text: string }> = {
    'awaiting-vote': { label: 'Awaiting Vote', bg: 'bg-gray-100', text: 'text-gray-700' },
    'voting-in-progress': { label: 'Voting In Progress', bg: 'bg-purple-50', text: 'text-purple-700' },
    'approved': { label: 'Approved', bg: 'bg-green-50', text: 'text-green-700' },
    'rejected': { label: 'Rejected', bg: 'bg-red-50', text: 'text-red-700' },
    'more-info-required': { label: 'More Info Required', bg: 'bg-yellow-50', text: 'text-yellow-700' },
    'deferred': { label: 'Deferred', bg: 'bg-gray-100', text: 'text-gray-600' },
  };

  const { label, bg, text } = config[status];
  return (
    <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${bg} ${text}`}>
      {label}
    </span>
  );
}

export function ICReview({ onSelectCompany }: ICReviewProps) {
  const { companies } = useData();
  const [selectedDealId, setSelectedDealId] = useState<string | null>(IC_DEALS[0]?.id || null);
  const [myVote, setMyVote] = useState<VoteChoice>(null);
  const [myComment, setMyComment] = useState('');
  const [newComment, setNewComment] = useState('');

  const selectedDeal = IC_DEALS.find(d => d.id === selectedDealId);
  const company = selectedDeal ? companies.find(c => c.id === selectedDeal.id) : null;
  const reviewers = selectedDealId ? REVIEWERS[selectedDealId] || [] : [];

  const currentUser = 'David Chen'; // Simulated logged-in user
  const currentUserReviewer = reviewers.find(r => r.name === currentUser);
  const isAssignedReviewer = !!currentUserReviewer;

  const handleSubmitVote = () => {
    if (myVote && myComment.trim()) {
      alert(`Vote submitted: ${myVote}\nComment: ${myComment}`);
      setMyVote(null);
      setMyComment('');
    }
  };

  return (
    <div className="flex flex-col h-full overflow-auto" style={{ background: '#F8F9FB', fontFamily: 'Inter, sans-serif' }}>
      {/* KPI Row */}
      <div className="p-4 md:p-6 pb-0">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-5 md:mb-6">
          <KPICard label="Awaiting My Vote" value={1} icon={<Clock size={18} />} color="#F59E0B" />
          <KPICard label="Voting In Progress" value={1} icon={<Users size={18} />} color="#7030A0" />
          <KPICard label="Approved" value={1} icon={<CheckCircle2 size={18} />} color="#005128" />
          <KPICard label="More Information Required" value={0} icon={<AlertCircle size={18} />} color="#F59E0B" />
        </div>
      </div>

      {/* IC Deal Queue */}
      <div className="px-4 md:px-6 mb-5">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-800">IC Deal Queue</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-50 bg-gray-50">
                  {['Company', 'Current Stage', 'Recommendation', 'Proposed Investment', 'Valuation', 'Assigned Reviewers', 'Votes', 'Decision Deadline', 'IC Status', 'Action'].map(h => (
                    <th key={h} className="text-left px-3 py-2.5 text-[10px] font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {IC_DEALS.map(deal => {
                  const co = companies.find(c => c.id === deal.id);
                  if (!co) return null;
                  return (
                    <tr
                      key={deal.id}
                      className={`border-b border-gray-50 transition-colors ${selectedDealId === deal.id ? 'bg-purple-50/50' : 'hover:bg-gray-50'}`}
                    >
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0" style={{ background: co.logoColor }}>
                            {co.initials}
                          </div>
                          <span className="text-xs font-bold text-gray-900">{co.name}</span>
                        </div>
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap"><StatusBadge status={co.stage} size="sm" /></td>
                      <td className="px-3 py-3 whitespace-nowrap"><StatusBadge status={deal.recommendation} size="sm" /></td>
                      <td className="px-3 py-3 text-xs font-bold text-gray-800 whitespace-nowrap">{deal.proposedInvestment}</td>
                      <td className="px-3 py-3 text-xs text-gray-600 whitespace-nowrap">{deal.valuation}</td>
                      <td className="px-3 py-3">
                        <div className="flex -space-x-1">
                          {deal.assignedReviewers.slice(0, 3).map((name, i) => (
                            <div key={i} className="w-6 h-6 rounded-full bg-purple-100 border-2 border-white flex items-center justify-center" title={name}>
                              <span className="text-[9px] font-bold text-purple-700">{name.split(' ').map(n => n[0]).join('')}</span>
                            </div>
                          ))}
                          {deal.assignedReviewers.length > 3 && (
                            <div className="w-6 h-6 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center">
                              <span className="text-[8px] font-bold text-gray-600">+{deal.assignedReviewers.length - 3}</span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-3 py-3 text-xs font-medium text-gray-700 whitespace-nowrap">
                        <span className={deal.votesSubmitted === deal.totalReviewers ? 'text-green-600' : 'text-purple-600'}>
                          {deal.votesSubmitted} / {deal.totalReviewers}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-xs text-gray-600 whitespace-nowrap">{deal.decisionDeadline}</td>
                      <td className="px-3 py-3 whitespace-nowrap"><ICStatusBadge status={deal.icStatus} /></td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        <button
                          onClick={() => setSelectedDealId(deal.id)}
                          className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-purple-600 border border-purple-200 hover:bg-purple-50 transition-colors"
                        >
                          Open Review
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Selected Deal Review Panel */}
      {selectedDeal && company && (
        <div className="px-4 md:px-6 pb-6 space-y-5">
          {/* Decision Snapshot + Voting Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-5">
            {/* Decision Snapshot */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-gray-900">{company.name}</h3>
                  <p className="text-[10px] text-gray-500 mt-0.5">{company.sector} • {company.market}</p>
                </div>
                <div className="flex gap-2">
                  <StatusBadge status={selectedDeal.recommendation} size="sm" />
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-[9px] text-gray-400 uppercase font-bold mb-1">Proposed Investment</div>
                    <div className="text-sm font-bold text-gray-900">{selectedDeal.proposedInvestment}</div>
                  </div>
                  <div>
                    <div className="text-[9px] text-gray-400 uppercase font-bold mb-1">Instrument</div>
                    <div className="text-xs font-medium text-gray-700">{selectedDeal.instrument}</div>
                  </div>
                  <div>
                    <div className="text-[9px] text-gray-400 uppercase font-bold mb-1">Valuation</div>
                    <div className="text-sm font-bold text-gray-900">{selectedDeal.valuation}</div>
                  </div>
                  <div>
                    <div className="text-[9px] text-gray-400 uppercase font-bold mb-1">Current Stage</div>
                    <div className="text-xs"><StatusBadge status={company.stage} size="sm" /></div>
                  </div>
                  <div>
                    <div className="text-[9px] text-gray-400 uppercase font-bold mb-1">Overall Score</div>
                    <div className="text-xl font-black" style={{ color: company.overallScore >= 8 ? '#005128' : '#F59E0B' }}>
                      {company.overallScore.toFixed(1)}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-[9px] text-gray-400 uppercase font-bold mb-1.5">Investment Thesis</div>
                  <p className="text-[11px] text-gray-700 leading-relaxed">{selectedDeal.thesis}</p>
                </div>

                <div>
                  <div className="text-[9px] text-gray-400 uppercase font-bold mb-1.5 flex items-center gap-1">
                    <CheckCircle2 size={10} className="text-green-500" /> Key Strengths
                  </div>
                  <ul className="space-y-1">
                    {selectedDeal.keyStrengths.map((strength, i) => (
                      <li key={i} className="text-[11px] text-gray-700 flex items-start gap-1.5">
                        <span className="text-green-500 mt-0.5">•</span>
                        <span>{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-[9px] text-gray-400 uppercase font-bold mb-1.5 flex items-center gap-1">
                    <AlertTriangle size={10} className="text-amber-500" /> Key Risks
                  </div>
                  <ul className="space-y-1">
                    {selectedDeal.keyRisks.map((risk, i) => (
                      <li key={i} className="text-[11px] text-gray-700 flex items-start gap-1.5">
                        <span className="text-amber-500 mt-0.5">•</span>
                        <span>{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedDeal.openItems.length > 0 && (
                  <div>
                    <div className="text-[9px] text-gray-400 uppercase font-bold mb-1.5 flex items-center gap-1">
                      <Flag size={10} className="text-purple-500" /> Outstanding Conditions
                    </div>
                    <ul className="space-y-1">
                      {selectedDeal.openItems.map((item, i) => (
                        <li key={i} className="text-[11px] text-gray-700 flex items-start gap-1.5">
                          <span className="text-purple-500 mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100">
                <button
                  onClick={() => onSelectCompany(company.id)}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-white border border-gray-200 rounded-lg text-[11px] font-bold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <FileText size={12} /> View Full Report
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-white border border-gray-200 rounded-lg text-[11px] font-bold text-gray-700 hover:bg-gray-50 transition-colors">
                  <ExternalLink size={12} /> Documents
                </button>
              </div>
            </div>

            {/* Formal Voting Panel */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-gray-900">Formal IC Voting</h3>
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1.5 text-gray-500">
                    <Calendar size={12} />
                    <span>Deadline: {selectedDeal.decisionDeadline}</span>
                  </div>
                  <div className={`font-bold ${reviewers.filter(r => r.voteStatus === 'submitted').length === reviewers.length ? 'text-green-600' : 'text-purple-600'}`}>
                    {reviewers.filter(r => r.voteStatus === 'submitted').length} / {reviewers.length} votes
                  </div>
                </div>
              </div>

              {/* Reviewer Votes */}
              <div className="space-y-3 mb-5">
                {reviewers.map((reviewer, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-[11px] font-bold text-purple-700">
                        {reviewer.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-xs font-bold text-gray-900">{reviewer.name}</span>
                        <span className="text-[10px] text-gray-500">{reviewer.role}</span>
                        {reviewer.voteStatus === 'submitted' ? (
                          <>
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                              reviewer.voteChoice === 'approve' ? 'bg-green-100 text-green-700' :
                              reviewer.voteChoice === 'reject' ? 'bg-red-100 text-red-700' :
                              reviewer.voteChoice === 'more-info' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-gray-100 text-gray-600'
                            }`}>
                              {reviewer.voteChoice === 'approve' ? 'APPROVE' :
                               reviewer.voteChoice === 'reject' ? 'REJECT' :
                               reviewer.voteChoice === 'more-info' ? 'MORE INFO' : 'ABSTAIN'}
                            </span>
                            <span className="text-[10px] text-gray-400 ml-auto">{reviewer.timestamp}</span>
                          </>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-gray-100 text-gray-500">PENDING</span>
                        )}
                      </div>
                      {reviewer.comment && (
                        <p className="text-[11px] text-gray-600 leading-relaxed">{reviewer.comment}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Current User Voting Section */}
              {isAssignedReviewer && currentUserReviewer?.voteStatus === 'pending' && (
                <div className="border-t border-gray-100 pt-4">
                  <h4 className="text-xs font-bold text-gray-900 mb-3">Submit Your Vote</h4>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
                    {[
                      { value: 'approve', label: 'Approve', color: 'green' },
                      { value: 'reject', label: 'Reject', color: 'red' },
                      { value: 'more-info', label: 'More Info', color: 'yellow' },
                      { value: 'abstain', label: 'Abstain', color: 'gray' }
                    ].map(option => (
                      <button
                        key={option.value}
                        onClick={() => setMyVote(option.value as VoteChoice)}
                        className={`py-2.5 px-3 rounded-lg text-[11px] font-bold transition-all border-2 ${
                          myVote === option.value
                            ? option.color === 'green' ? 'border-green-500 bg-green-50 text-green-700' :
                              option.color === 'red' ? 'border-red-500 bg-red-50 text-red-700' :
                              option.color === 'yellow' ? 'border-yellow-500 bg-yellow-50 text-yellow-700' :
                              'border-gray-400 bg-gray-50 text-gray-700'
                            : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>

                  <div className="mb-4">
                    <label className="block text-xs font-bold text-gray-700 mb-2">
                      Comment / Rationale <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={myComment}
                      onChange={(e) => setMyComment(e.target.value)}
                      placeholder="Provide your rationale for this vote..."
                      className="w-full p-3 text-xs border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none resize-none"
                      rows={3}
                    />
                  </div>

                  <button
                    onClick={handleSubmitVote}
                    disabled={!myVote || !myComment.trim()}
                    className="w-full py-2.5 px-4 rounded-lg text-xs font-bold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ background: myVote && myComment.trim() ? '#7030A0' : '#ccc' }}
                  >
                    Submit Vote
                  </button>
                </div>
              )}

              {isAssignedReviewer && currentUserReviewer?.voteStatus === 'submitted' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                  <CheckCheck size={24} className="text-green-600 mx-auto mb-2" />
                  <p className="text-xs font-bold text-green-700">Your vote has been submitted</p>
                </div>
              )}

              {!isAssignedReviewer && (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
                  <UserCheck size={24} className="text-gray-400 mx-auto mb-2" />
                  <p className="text-xs text-gray-600">You are not an assigned reviewer for this deal</p>
                </div>
              )}
            </div>
          </div>

          {/* IC Comments and Discussion */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <h3 className="text-sm font-bold text-gray-900 mb-4">IC Discussion</h3>

            <div className="space-y-3 mb-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-[11px] font-bold text-purple-700">ST</span>
                </div>
                <div className="flex-1 bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-xs font-bold text-gray-900">Sarah Thompson</span>
                    <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-yellow-100 text-yellow-700">QUESTION</span>
                    <span className="text-[10px] text-gray-400 ml-auto">May 28, 16:30</span>
                  </div>
                  <p className="text-[11px] text-gray-700 leading-relaxed">
                    @David Chen - Can you review the customer concentration mitigation plan in the updated deck? Want to understand their strategy for diversification.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-[11px] font-bold text-purple-700">KA</span>
                </div>
                <div className="flex-1 bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-xs font-bold text-gray-900">Kwame Asante</span>
                    <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-green-100 text-green-700">SUPPORT</span>
                    <span className="text-[10px] text-gray-400 ml-auto">May 28, 14:30</span>
                  </div>
                  <p className="text-[11px] text-gray-700 leading-relaxed">
                    Strong alignment with our thesis. Team has deep expertise and clear execution plan. Comfortable leading this round.
                  </p>
                </div>
              </div>
            </div>

            {isAssignedReviewer && (
              <div className="border-t border-gray-100 pt-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-[11px] font-bold text-purple-700">DC</span>
                  </div>
                  <div className="flex-1">
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Add a comment or question..."
                      className="w-full p-3 text-xs border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none resize-none mb-2"
                      rows={2}
                    />
                    <div className="flex items-center gap-2">
                      <button className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors">
                        <Paperclip size={12} className="inline mr-1" /> Attach
                      </button>
                      <select className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-gray-600 border border-gray-200">
                        <option>Comment</option>
                        <option>Question</option>
                        <option>Concern</option>
                        <option>Support</option>
                      </select>
                      <button
                        disabled={!newComment.trim()}
                        className="ml-auto px-4 py-1.5 rounded-lg text-[10px] font-bold text-white transition-all disabled:opacity-50"
                        style={{ background: newComment.trim() ? '#7030A0' : '#ccc' }}
                      >
                        <Send size={12} className="inline mr-1" /> Post
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Decision Summary Panel */}
          {selectedDeal.icStatus === 'approved' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <h3 className="text-sm font-bold text-gray-900 mb-4">Final IC Decision</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="text-[9px] text-gray-400 uppercase font-bold mb-2">Vote Breakdown</div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Approve</span>
                      <span className="font-bold text-green-700">2</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Reject</span>
                      <span className="font-bold text-gray-400">0</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">More Info</span>
                      <span className="font-bold text-gray-400">0</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Abstain</span>
                      <span className="font-bold text-gray-400">0</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="text-[9px] text-gray-400 uppercase font-bold mb-1">Final Decision</div>
                    <div className="inline-block px-3 py-1.5 rounded-lg bg-green-50 text-green-700 text-xs font-bold">APPROVED</div>
                  </div>
                  <div>
                    <div className="text-[9px] text-gray-400 uppercase font-bold mb-1">Decision Date</div>
                    <div className="text-xs text-gray-700">May 16, 2026</div>
                  </div>
                  <div>
                    <div className="text-[9px] text-gray-400 uppercase font-bold mb-1">Decision Chair</div>
                    <div className="text-xs text-gray-700">Kwame Asante</div>
                  </div>
                  <div>
                    <div className="text-[9px] text-gray-400 uppercase font-bold mb-1">Approved Amount</div>
                    <div className="text-sm font-bold text-gray-900">{selectedDeal.proposedInvestment}</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="text-[9px] text-gray-400 uppercase font-bold mb-2">Conditions Before Investment</div>
                <ul className="space-y-1">
                  <li className="text-[11px] text-gray-700 flex items-start gap-1.5">
                    <CheckCircle2 size={12} className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Final cap table confirmation</span>
                  </li>
                  <li className="text-[11px] text-gray-700 flex items-start gap-1.5">
                    <CheckCircle2 size={12} className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Legal review and term sheet execution</span>
                  </li>
                  <li className="text-[11px] text-gray-700 flex items-start gap-1.5">
                    <CheckCircle2 size={12} className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Pro-rata rights reserved in documentation</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
