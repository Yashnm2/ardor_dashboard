import React, { useState } from 'react';
import {
  Calendar, Upload, Link as LinkIcon, Search, Filter,
  MoreHorizontal, Edit2, MessageSquare, Plus, X, ExternalLink,
  CheckCircle, Clock, AlertCircle, Video, Mic, File, Eye,
  FileText, Users
} from 'lucide-react';

export type Meeting = {
  id: string;
  date: string;
  meetingType: string;
  relatedStage: string;
  attendees: string;
  summary: string;
  files: string[];
  nextAction: string;
  owner: string;
  status: string;
};

interface MeetingsSectionProps {
  meetings: Meeting[];
  setMeetings: React.Dispatch<React.SetStateAction<Meeting[]>>;
}

export function MeetingsSection({
  meetings,
  setMeetings
}: MeetingsSectionProps) {
  const [meetingSearch, setMeetingSearch] = useState('');
  const [meetingMenuOpen, setMeetingMenuOpen] = useState<string | null>(null);
  const [addMeetingModalOpen, setAddMeetingModalOpen] = useState(false);
  const [meetingDetailDrawer, setMeetingDetailDrawer] = useState<string | null>(null);
  const [commentOpen, setCommentOpen] = useState(false);
  const [comment, setComment] = useState('');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [stageFilter, setStageFilter] = useState('All Stages');
  const [statusFilter, setStatusFilter] = useState('All Statuses');

  const getStatusBadge = (status: string) => {
    const statusMap: { [key: string]: { color: string; icon: any } } = {
      'Scheduled': { color: 'bg-purple-100 text-purple-700', icon: <Calendar size={10} /> },
      'Action Pending': { color: 'bg-amber-100 text-amber-700', icon: <Clock size={10} /> },
      'Completed': { color: 'bg-green-100 text-green-700', icon: <CheckCircle size={10} /> },
      'Cancelled': { color: 'bg-gray-100 text-gray-600', icon: null }
    };

    const config = statusMap[status] || { color: 'bg-gray-100 text-gray-600', icon: null };
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-bold ${config.color}`}>
        {config.icon}
        {status}
      </span>
    );
  };

  const getFileBadges = (files: string[]) => {
    if (!files || files.length === 0) return <span className="text-gray-400 text-[10px]">—</span>;

    const badges = files.map((file, idx) => {
      let icon = <File size={10} />;
      let color = 'bg-gray-100 text-gray-600';

      if (file.toLowerCase().includes('transcript')) {
        icon = <FileText size={10} />;
        color = 'bg-blue-100 text-blue-700';
      } else if (file.toLowerCase().includes('recording')) {
        icon = <Video size={10} />;
        color = 'bg-purple-100 text-purple-700';
      } else if (file.toLowerCase().includes('notes')) {
        icon = <FileText size={10} />;
        color = 'bg-green-100 text-green-700';
      } else if (file.toLowerCase().includes('deck')) {
        icon = <FileText size={10} />;
        color = 'bg-orange-100 text-orange-700';
      }

      return (
        <span key={idx} className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold ${color}`}>
          {icon}
          {file}
        </span>
      );
    });

    return <div className="flex items-center gap-1 flex-wrap">{badges}</div>;
  };

  // Parse date for sorting
  const parseDate = (dateStr: string) => {
    const months: { [key: string]: number } = {
      'Jan': 0, 'Feb': 1, 'Mar': 2, 'Apr': 3, 'May': 4, 'Jun': 5,
      'Jul': 6, 'Aug': 7, 'Sep': 8, 'Oct': 9, 'Nov': 10, 'Dec': 11
    };
    const parts = dateStr.split(' ');
    if (parts.length === 3) {
      const day = parseInt(parts[0]);
      const month = months[parts[1]];
      const year = parseInt(parts[2]);
      return new Date(year, month, day);
    }
    return new Date();
  };

  const filteredMeetings = meetings.filter(meeting => {
    const matchesSearch = meeting.meetingType.toLowerCase().includes(meetingSearch.toLowerCase()) ||
                         meeting.summary.toLowerCase().includes(meetingSearch.toLowerCase()) ||
                         meeting.attendees.toLowerCase().includes(meetingSearch.toLowerCase());
    const matchesType = typeFilter === 'All Types' || meeting.meetingType === typeFilter;
    const matchesStage = stageFilter === 'All Stages' || meeting.relatedStage === stageFilter;
    const matchesStatus = statusFilter === 'All Statuses' || meeting.status === statusFilter;
    return matchesSearch && matchesType && matchesStage && matchesStatus;
  });

  const upcomingMeetings = filteredMeetings
    .filter(m => m.status === 'Scheduled')
    .sort((a, b) => parseDate(a.date).getTime() - parseDate(b.date).getTime());

  const actionPendingMeetings = filteredMeetings
    .filter(m => m.status === 'Action Pending')
    .sort((a, b) => parseDate(b.date).getTime() - parseDate(a.date).getTime());

  const allMeetingHistory = filteredMeetings
    .sort((a, b) => parseDate(b.date).getTime() - parseDate(a.date).getTime());

  const upcomingCount = meetings.filter(m => m.status === 'Scheduled').length;
  const actionPendingCount = meetings.filter(m => m.status === 'Action Pending').length;
  const completedCount = meetings.filter(m => m.status === 'Completed').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-sm font-bold text-gray-900">Meetings</h2>
          <p className="text-[10px] text-gray-500 mt-0.5">Track founder calls, internal reviews and follow-up actions.</p>
          <div className="flex items-center gap-4 mt-3">
            <span className="text-[9px] text-gray-500">
              <span className="font-bold text-purple-600">{upcomingCount}</span> Upcoming
            </span>
            <span className="text-[9px] text-gray-300">•</span>
            <span className="text-[9px] text-gray-500">
              <span className="font-bold text-amber-600">{actionPendingCount}</span> Action Pending
            </span>
            <span className="text-[9px] text-gray-300">•</span>
            <span className="text-[9px] text-gray-500">
              <span className="font-bold text-green-600">{completedCount}</span> Completed
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="text-[10px] font-bold text-gray-400 hover:text-gray-600 flex items-center gap-1">
            <MessageSquare size={12} />
          </button>
        </div>
      </div>

      {/* Action Bar */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAddMeetingModalOpen(true)}
              className="text-[10px] font-bold text-white bg-purple-600 hover:bg-purple-700 px-3 py-1.5 rounded flex items-center gap-1"
            >
              <Plus size={12} /> Add Meeting
            </button>
            <button className="text-[10px] font-bold text-purple-600 hover:text-purple-700 border border-purple-200 hover:border-purple-300 px-3 py-1.5 rounded flex items-center gap-1">
              <Upload size={12} /> Upload / Link Transcript
            </button>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search meetings..."
                value={meetingSearch}
                onChange={(e) => setMeetingSearch(e.target.value)}
                className="text-[10px] pl-8 pr-3 py-1.5 border border-gray-200 rounded w-48 focus:ring-1 focus:ring-purple-500 focus:outline-none"
              />
            </div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="text-[10px] px-2 py-1.5 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none"
            >
              <option>All Types</option>
              <option>Founder Intro Call</option>
              <option>Product Demo</option>
              <option>DD Follow-Up Call</option>
              <option>Internal Review</option>
              <option>IC Meeting</option>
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
              <option>Due Diligence</option>
              <option>IC Review</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-[10px] px-2 py-1.5 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none"
            >
              <option>All Statuses</option>
              <option>Scheduled</option>
              <option>Action Pending</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>
          </div>
        </div>

        {/* Priority Sections */}
        <div className="px-5 py-4 space-y-6">
          {/* Upcoming Meetings */}
          {upcomingMeetings.length > 0 && (
            <div>
              <h3 className="text-[10px] font-bold text-purple-700 uppercase tracking-wide mb-3 flex items-center gap-2">
                <Calendar size={12} />
                Upcoming Meetings ({upcomingMeetings.length})
              </h3>
              <div className="space-y-2">
                {upcomingMeetings.map((meeting) => (
                  <div
                    key={meeting.id}
                    className="bg-purple-50 border border-purple-100 rounded-lg p-3 hover:bg-purple-100 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-bold text-purple-900">{meeting.date}</span>
                          <span className="text-[9px] text-purple-600">•</span>
                          <span className="text-[10px] text-purple-700">{meeting.meetingType}</span>
                          <span className="text-[9px] bg-purple-200 text-purple-800 px-2 py-0.5 rounded font-bold">{meeting.relatedStage}</span>
                        </div>
                        <p className="text-[10px] text-gray-600 mb-1">
                          <Users size={10} className="inline mr-1" />
                          {meeting.attendees}
                        </p>
                        {meeting.nextAction && (
                          <p className="text-[10px] text-purple-700 font-medium">
                            Next Action: {meeting.nextAction} ({meeting.owner})
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => setMeetingDetailDrawer(meeting.id)}
                        className="text-purple-600 hover:text-purple-700 flex-shrink-0"
                      >
                        <Eye size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Pending */}
          {actionPendingMeetings.length > 0 && (
            <div>
              <h3 className="text-[10px] font-bold text-amber-700 uppercase tracking-wide mb-3 flex items-center gap-2">
                <Clock size={12} />
                Action Pending ({actionPendingMeetings.length})
              </h3>
              <div className="space-y-2">
                {actionPendingMeetings.map((meeting) => (
                  <div
                    key={meeting.id}
                    className="bg-amber-50 border border-amber-100 rounded-lg p-3 hover:bg-amber-100 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-bold text-amber-900">{meeting.meetingType}</span>
                          <span className="text-[9px] text-amber-600">•</span>
                          <span className="text-[10px] text-amber-700">{meeting.date}</span>
                        </div>
                        {meeting.nextAction && (
                          <p className="text-[10px] text-amber-800 font-medium mb-2">
                            <strong>Next Action:</strong> {meeting.nextAction}
                          </p>
                        )}
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] text-amber-700">Owner: {meeting.owner}</span>
                          <button className="text-[9px] font-bold text-amber-700 hover:text-amber-800 underline">
                            Create Task
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => setMeetingDetailDrawer(meeting.id)}
                        className="text-amber-600 hover:text-amber-700 flex-shrink-0"
                      >
                        <Eye size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* All Meeting History */}
        <div className="border-t border-gray-100">
          <div className="px-5 py-3 bg-gray-50">
            <h3 className="text-[10px] font-bold text-gray-700 uppercase tracking-wide">All Meeting History</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[10px]">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr className="border-b border-gray-100">
                  <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Date</th>
                  <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Meeting Type</th>
                  <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Related Stage</th>
                  <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Attendees</th>
                  <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Summary</th>
                  <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Files / Transcript</th>
                  <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Next Action</th>
                  <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Owner</th>
                  <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Status</th>
                  <th className="text-right px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody>
                {allMeetingHistory.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="text-center py-12 text-gray-400">
                      <Calendar size={32} className="mx-auto mb-3 opacity-30" />
                      <p className="text-[11px] font-medium">No meetings recorded</p>
                      <button
                        onClick={() => setAddMeetingModalOpen(true)}
                        className="text-[10px] text-purple-600 hover:text-purple-700 font-bold mt-2"
                      >
                        + Add Meeting
                      </button>
                    </td>
                  </tr>
                ) : (
                  allMeetingHistory.map((meeting) => (
                    <tr
                      key={meeting.id}
                      className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-4 py-3 text-gray-600 font-medium">{meeting.date}</td>
                      <td className="px-4 py-3 text-gray-900">{meeting.meetingType}</td>
                      <td className="px-4 py-3 text-gray-600">{meeting.relatedStage}</td>
                      <td className="px-4 py-3 text-gray-600">{meeting.attendees}</td>
                      <td className="px-4 py-3 text-gray-600 max-w-xs truncate">{meeting.summary}</td>
                      <td className="px-4 py-3">{getFileBadges(meeting.files)}</td>
                      <td className="px-4 py-3 text-gray-600 max-w-xs truncate">{meeting.nextAction || '—'}</td>
                      <td className="px-4 py-3 text-gray-600">{meeting.owner}</td>
                      <td className="px-4 py-3">{getStatusBadge(meeting.status)}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setMeetingDetailDrawer(meeting.id)}
                            className="text-gray-400 hover:text-purple-600 transition-colors"
                            title="View Details"
                          >
                            <Eye size={14} />
                          </button>
                          <div className="relative">
                            <button
                              onClick={() => setMeetingMenuOpen(meetingMenuOpen === meeting.id ? null : meeting.id)}
                              className="text-gray-400 hover:text-gray-600 transition-colors"
                            >
                              <MoreHorizontal size={14} />
                            </button>
                            {meetingMenuOpen === meeting.id && (
                              <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                                <button className="w-full text-left px-4 py-2 text-[10px] text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                                  <Eye size={12} /> View Details
                                </button>
                                <button className="w-full text-left px-4 py-2 text-[10px] text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                                  <Edit2 size={12} /> Edit Meeting
                                </button>
                                <button className="w-full text-left px-4 py-2 text-[10px] text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                                  <MessageSquare size={12} /> Add Notes
                                </button>
                                <button className="w-full text-left px-4 py-2 text-[10px] text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                                  <Upload size={12} /> Upload / Link Transcript
                                </button>
                                <button className="w-full text-left px-4 py-2 text-[10px] text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                                  <FileText size={12} /> Attach Document
                                </button>
                                <div className="h-px bg-gray-100 my-1" />
                                <button className="w-full text-left px-4 py-2 text-[10px] text-gray-700 hover:bg-gray-50">Link to DD</button>
                                <button className="w-full text-left px-4 py-2 text-[10px] text-purple-600 hover:bg-purple-50 font-medium">Create Task</button>
                                <div className="h-px bg-gray-100 my-1" />
                                <button className="w-full text-left px-4 py-2 text-[10px] text-green-600 hover:bg-green-50 flex items-center gap-2">
                                  <CheckCircle size={12} /> Mark Completed
                                </button>
                                <button className="w-full text-left px-4 py-2 text-[10px] text-gray-500 hover:bg-gray-50">Cancel Meeting</button>
                                <button className="w-full text-left px-4 py-2 text-[10px] text-red-600 hover:bg-red-50">Delete Meeting</button>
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
      </div>
    </div>
  );
}
