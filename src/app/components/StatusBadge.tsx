import React from 'react';

interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md';
}

const statusConfig: Record<string, { bg: string; text: string; dot?: string }> = {
  // Stage statuses
  'Sourced': { bg: 'bg-gray-100', text: 'text-gray-600' },
  'Intro Call': { bg: 'bg-blue-50', text: 'text-blue-700' },
  'Pre-Memo': { bg: 'bg-blue-100', text: 'text-blue-800' },
  'Group Call': { bg: 'bg-indigo-100', text: 'text-indigo-800' },
  'Due Diligence': { bg: 'bg-amber-100', text: 'text-amber-800' },
  'IC Review': { bg: 'bg-purple-100', text: 'text-purple-800' },
  'Term Negotiation': { bg: 'bg-orange-100', text: 'text-orange-800' },
  'Committed': { bg: 'bg-emerald-100', text: 'text-emerald-800' },
  'Invested': { bg: 'bg-green-100', text: 'text-green-800' },
  'Watchlist': { bg: 'bg-yellow-100', text: 'text-yellow-800' },
  'Passed': { bg: 'bg-gray-100', text: 'text-gray-500' },
  // Health
  'Green': { bg: 'bg-green-100', text: 'text-green-700' },
  'Yellow': { bg: 'bg-yellow-100', text: 'text-yellow-700' },
  'Red': { bg: 'bg-red-100', text: 'text-red-700' },
  // DD Status
  'On Track': { bg: 'bg-green-100', text: 'text-green-700' },
  'Delayed': { bg: 'bg-yellow-100', text: 'text-yellow-700' },
  'Blocked': { bg: 'bg-red-100', text: 'text-red-700' },
  'Ready for IC': { bg: 'bg-purple-100', text: 'text-purple-800' },
  // Risk
  'Low': { bg: 'bg-green-50', text: 'text-green-700' },
  'Medium': { bg: 'bg-yellow-50', text: 'text-yellow-700' },
  'High': { bg: 'bg-red-50', text: 'text-red-600' },
  'Critical': { bg: 'bg-red-100', text: 'text-red-800' },
  // Conviction
  // 'High' and 'Low' already covered
  // Recommendation
  'Proceed': { bg: 'bg-green-100', text: 'text-green-800' },
  'Watch': { bg: 'bg-yellow-100', text: 'text-yellow-800' },
  'Pass': { bg: 'bg-gray-100', text: 'text-gray-600' },
  // Document statuses
  'Uploaded': { bg: 'bg-blue-50', text: 'text-blue-700' },
  'Pending Review': { bg: 'bg-amber-100', text: 'text-amber-800' },
  'Reviewed': { bg: 'bg-green-100', text: 'text-green-700' },
  'Issue Found': { bg: 'bg-red-100', text: 'text-red-700' },
  'Cleared': { bg: 'bg-emerald-100', text: 'text-emerald-700' },
  'Missing': { bg: 'bg-red-100', text: 'text-red-800' },
  // Task statuses
  'Not started': { bg: 'bg-gray-100', text: 'text-gray-600' },
  'In Progress': { bg: 'bg-blue-100', text: 'text-blue-800' },
  'Waiting on founder': { bg: 'bg-amber-100', text: 'text-amber-800' },
  'Completed': { bg: 'bg-green-100', text: 'text-green-700' },
  // Priority
  // IC statuses
  'Approved': { bg: 'bg-green-100', text: 'text-green-800' },
  'Rejected': { bg: 'bg-red-100', text: 'text-red-800' },
  'More DD Needed': { bg: 'bg-amber-100', text: 'text-amber-800' },
  'Draft': { bg: 'bg-gray-100', text: 'text-gray-600' },
  'In Review': { bg: 'bg-purple-100', text: 'text-purple-800' },
  'Scheduled': { bg: 'bg-blue-100', text: 'text-blue-800' },
  'Active': { bg: 'bg-green-50', text: 'text-green-700' },
  'Portfolio': { bg: 'bg-emerald-100', text: 'text-emerald-800' },
  // Web3
  'Yes': { bg: 'bg-purple-100', text: 'text-purple-800' },
  'No': { bg: 'bg-gray-100', text: 'text-gray-500' },
  'Unclear': { bg: 'bg-amber-50', text: 'text-amber-700' },
};

export function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const config = statusConfig[status] || { bg: 'bg-gray-100', text: 'text-gray-600' };
  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-sm';
  return (
    <span className={`inline-flex items-center rounded-full font-medium ${sizeClass} ${config.bg} ${config.text}`}>
      {status}
    </span>
  );
}

export function RiskBadge({ level }: { level: string }) {
  const colors: Record<string, string> = {
    'Low': 'bg-green-50 text-green-700 border border-green-200',
    'Medium': 'bg-amber-50 text-amber-700 border border-amber-200',
    'High': 'bg-red-50 text-red-700 border border-red-200',
    'Critical': 'bg-red-100 text-red-800 border border-red-300',
  };
  return (
    <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${colors[level] || colors['Medium']}`}>
      {level} Risk
    </span>
  );
}

export function ScoreBadge({ score }: { score: number }) {
  const color = score >= 8.5 ? 'text-green-700 bg-green-50' : score >= 7 ? 'text-amber-700 bg-amber-50' : 'text-red-600 bg-red-50';
  return (
    <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-semibold ${color}`}>
      {score.toFixed(1)}
    </span>
  );
}

export function ConvictionDot({ level }: { level: string }) {
  const colors: Record<string, string> = {
    'High': 'bg-green-500',
    'Medium': 'bg-amber-500',
    'Low': 'bg-gray-400',
  };
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`w-2 h-2 rounded-full ${colors[level] || 'bg-gray-400'}`} />
      <span className="text-xs text-gray-600">{level}</span>
    </span>
  );
}
