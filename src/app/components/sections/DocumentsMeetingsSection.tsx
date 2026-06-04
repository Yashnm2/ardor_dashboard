import React, { useState } from 'react';
import {
  FileText, Calendar, Upload, Link as LinkIcon, Search, Filter,
  MoreHorizontal, Edit2, MessageSquare, Plus, X, ExternalLink,
  CheckCircle, Clock, AlertCircle, FileCheck, Video, Mic, File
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

interface DocumentsMeetingsSectionProps {
  documents: Document[];
  setDocuments: React.Dispatch<React.SetStateAction<Document[]>>;
  meetings: Meeting[];
  setMeetings: React.Dispatch<React.SetStateAction<Meeting[]>>;
}

export function DocumentsMeetingsSection({
  documents,
  setDocuments,
  meetings,
  setMeetings
}: DocumentsMeetingsSectionProps) {
  const [docSearch, setDocSearch] = useState('');
  const [meetingSearch, setMeetingSearch] = useState('');
  const [docMenuOpen, setDocMenuOpen] = useState<string | null>(null);
  const [meetingMenuOpen, setMeetingMenuOpen] = useState<string | null>(null);
  const [addDocModalOpen, setAddDocModalOpen] = useState(false);
  const [addMeetingModalOpen, setAddMeetingModalOpen] = useState(false);
  const [docDetailDrawer, setDocDetailDrawer] = useState<string | null>(null);
  const [meetingDetailDrawer, setMeetingDetailDrawer] = useState<string | null>(null);
  const [commentOpen, setCommentOpen] = useState<'documents' | 'meetings' | null>(null);
  const [comment, setComment] = useState('');

  const getStatusBadge = (status: string) => {
    const statusMap: { [key: string]: { color: string; icon: any } } = {
      'Reviewed': { color: 'bg-green-100 text-green-700', icon: <CheckCircle size={10} /> },
      'In Review': { color: 'bg-purple-100 text-purple-700', icon: <Clock size={10} /> },
      'Issue Found': { color: 'bg-red-100 text-red-700', icon: <AlertCircle size={10} /> },
      'Not Reviewed': { color: 'bg-gray-100 text-gray-600', icon: null },
      'Pending Review': { color: 'bg-gray-100 text-gray-600', icon: <Clock size={10} /> },
      'Completed': { color: 'bg-green-100 text-green-700', icon: <CheckCircle size={10} /> },
      'Action Pending': { color: 'bg-orange-100 text-orange-700', icon: <Clock size={10} /> },
      'Scheduled': { color: 'bg-blue-100 text-blue-700', icon: <Calendar size={10} /> },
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

  const getFileSourceBadge = (source: string) => {
    const colorMap: { [key: string]: string } = {
      'OneDrive': 'bg-blue-50 text-blue-700 border-blue-200',
      'SharePoint': 'bg-blue-50 text-blue-700 border-blue-200',
      'Google Drive': 'bg-green-50 text-green-700 border-green-200',
      'Uploaded File': 'bg-purple-50 text-purple-700 border-purple-200',
      'External Link': 'bg-gray-50 text-gray-700 border-gray-200'
    };

    return (
      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[9px] font-medium border ${colorMap[source] || 'bg-gray-50 text-gray-700 border-gray-200'}`}>
        {source}
      </span>
    );
  };

  const getRelatedItemBadge = (item: string) => {
    if (item === '—' || !item) return <span className="text-[10px] text-gray-400">—</span>;
    if (item === 'Linked to DD') {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-medium bg-purple-50 text-purple-700 border border-purple-200 cursor-pointer hover:bg-purple-100">
          Linked to DD
        </span>
      );
    }
    return <span className="text-[10px] text-gray-700">{item}</span>;
  };

  const getFileBadges = (files: string[]) => {
    const badgeMap: { [key: string]: { icon: any; color: string } } = {
      'Transcript': { icon: <FileText size={10} />, color: 'bg-blue-50 text-blue-700' },
      'Recording': { icon: <Video size={10} />, color: 'bg-purple-50 text-purple-700' },
      'Notes': { icon: <File size={10} />, color: 'bg-gray-100 text-gray-700' },
      'Deck': { icon: <FileCheck size={10} />, color: 'bg-green-50 text-green-700' }
    };

    return files.map((file, idx) => {
      const config = badgeMap[file] || { icon: <File size={10} />, color: 'bg-gray-100 text-gray-700' };
      return (
        <span key={idx} className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-medium ${config.color}`}>
          {config.icon}
          {file}
        </span>
      );
    });
  };

  const reviewedCount = documents.filter(d => d.reviewStatus === 'Reviewed').length;
  const pendingReviewCount = documents.filter(d => d.reviewStatus === 'Pending Review' || d.reviewStatus === 'In Review').length;
  const linkedDDCount = documents.filter(d => d.relatedItem === 'Linked to DD').length;

  const upcomingMeetingsCount = meetings.filter(m => m.status === 'Scheduled').length;
  const actionsPendingCount = meetings.filter(m => m.status === 'Action Pending').length;

  return (
    <div className="space-y-4 md:space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <section>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-6 bg-[#7030A0] rounded-full" />
          <h2 className="text-lg md:text-xl font-black text-gray-900 tracking-tight">Documents & Meetings</h2>
        </div>

        {/* DOCUMENTS CARD */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden mb-4">
          <div className="px-5 py-3 border-b border-gray-100">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-xs font-bold text-gray-900 flex items-center gap-2">
                  <FileText size={14} className="text-purple-600" />
                  Documents
                </h3>
                <p className="text-[10px] text-gray-500 mt-0.5">Store and access company files, data room links and supporting materials.</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setAddDocModalOpen(true)}
                  className="px-3 py-1.5 text-[10px] font-bold text-purple-600 border border-purple-200 rounded-lg hover:bg-purple-50 transition-colors flex items-center gap-1"
                >
                  <Plus size={12} />
                  Add Document
                </button>
                <button
                  onClick={() => setAddDocModalOpen(true)}
                  className="px-3 py-1.5 text-[10px] font-bold text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-1"
                >
                  <LinkIcon size={12} />
                  Link File
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3 text-[10px]">
              <span className="text-gray-600"><strong>{documents.length}</strong> Files</span>
              <span className="text-gray-300">•</span>
              <span className="text-orange-600"><strong>{pendingReviewCount}</strong> Pending Review</span>
              <span className="text-gray-300">•</span>
              <span className="text-purple-600"><strong>{linkedDDCount}</strong> Linked to DD</span>
            </div>
          </div>

          <div className="px-5 py-3 border-b border-gray-100 bg-gray-50/50 flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={12} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={docSearch}
                onChange={(e) => setDocSearch(e.target.value)}
                placeholder="Search documents..."
                className="w-full pl-7 pr-3 py-1.5 text-[10px] border border-gray-300 rounded-lg focus:ring-1 focus:ring-purple-600 focus:outline-none"
              />
            </div>
            <select className="text-[10px] border border-gray-300 rounded-lg px-2 py-1.5">
              <option>All Categories</option>
              <option>Pitch Deck</option>
              <option>Financials</option>
              <option>Cap Table</option>
              <option>Legal / Corporate</option>
            </select>
            <select className="text-[10px] border border-gray-300 rounded-lg px-2 py-1.5">
              <option>All Stages</option>
              <option>Initial Assessment</option>
              <option>Due Diligence</option>
              <option>Closing</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] border-collapse">
              <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                <tr>
                  <th className="sticky left-0 bg-gray-50 z-10 px-3 py-2.5 text-left font-bold text-gray-700 border-r border-gray-200 min-w-[220px]">Document Name</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[120px]">Category</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[110px]">File Source</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[130px]">Related Stage</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[100px]">Added Date</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[120px]">Review Status</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[130px]">Owner / Reviewer</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[110px]">Related Item</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[180px]">Notes</th>
                  <th className="sticky right-0 bg-gray-50 z-10 px-3 py-2.5 text-left font-bold text-gray-700 border-l border-gray-200 min-w-[60px]">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {documents
                  .filter(doc =>
                    docSearch === '' ||
                    doc.name.toLowerCase().includes(docSearch.toLowerCase()) ||
                    doc.category.toLowerCase().includes(docSearch.toLowerCase())
                  )
                  .map((doc) => (
                  <tr key={doc.id} className="border-b border-gray-100 hover:bg-purple-50/30 transition-colors">
                    <td className="sticky left-0 bg-white z-10 px-3 py-2.5 font-medium text-gray-900 border-r border-gray-200">
                      <div className="flex items-center gap-2">
                        <FileText size={12} className="text-gray-400 flex-shrink-0" />
                        <span className="truncate">{doc.name}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-gray-700">{doc.category}</td>
                    <td className="px-3 py-2.5">{getFileSourceBadge(doc.fileSource)}</td>
                    <td className="px-3 py-2.5 text-gray-700">{doc.relatedStage}</td>
                    <td className="px-3 py-2.5 text-gray-700">{doc.addedDate}</td>
                    <td className="px-3 py-2.5">{getStatusBadge(doc.reviewStatus)}</td>
                    <td className="px-3 py-2.5 text-gray-700">
                      {doc.reviewer || <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span>}
                    </td>
                    <td className="px-3 py-2.5">{getRelatedItemBadge(doc.relatedItem)}</td>
                    <td className="px-3 py-2.5 text-gray-700">
                      <div className="line-clamp-2 max-w-[180px]">
                        {doc.notes || <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span>}
                      </div>
                    </td>
                    <td className="sticky right-0 bg-white z-10 px-3 py-2.5 border-l border-gray-200">
                      <div className="relative">
                        <button
                          onClick={() => setDocMenuOpen(docMenuOpen === doc.id ? null : doc.id)}
                          className="p-1 hover:bg-gray-100 rounded transition-colors"
                        >
                          <MoreHorizontal size={14} className="text-gray-500" />
                        </button>
                        {docMenuOpen === doc.id && (
                          <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg z-20 min-w-[140px] py-1">
                            <button className="w-full px-3 py-1.5 text-left text-[10px] hover:bg-gray-50 flex items-center gap-2">
                              <ExternalLink size={11} />
                              Open File
                            </button>
                            <button
                              onClick={() => {
                                setDocDetailDrawer(doc.id);
                                setDocMenuOpen(null);
                              }}
                              className="w-full px-3 py-1.5 text-left text-[10px] hover:bg-gray-50 flex items-center gap-2"
                            >
                              <FileText size={11} />
                              View Details
                            </button>
                            <button className="w-full px-3 py-1.5 text-left text-[10px] hover:bg-gray-50 flex items-center gap-2">
                              <Edit2 size={11} />
                              Edit Document
                            </button>
                            <div className="border-t border-gray-100 my-1"></div>
                            <button className="w-full px-3 py-1.5 text-left text-[10px] text-red-600 hover:bg-red-50 flex items-center gap-2">
                              <X size={11} />
                              Delete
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

          <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
            <div className="text-[10px] text-gray-400">
              {documents.filter(doc =>
                docSearch === '' ||
                doc.name.toLowerCase().includes(docSearch.toLowerCase())
              ).length} of {documents.length} documents shown
            </div>
            <div className="flex items-center gap-2">
              <button className="p-1 hover:bg-gray-100 rounded">
                <Edit2 size={14} className="text-gray-400" />
              </button>
              <button
                onClick={() => setCommentOpen('documents')}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <MessageSquare size={14} className="text-gray-400" />
              </button>
            </div>
          </div>
        </div>

        {/* MEETINGS CARD */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-xs font-bold text-gray-900 flex items-center gap-2">
                  <Calendar size={14} className="text-purple-600" />
                  Meetings
                </h3>
                <p className="text-[10px] text-gray-500 mt-0.5">Track founder calls, internal reviews, IC discussions and follow-up actions.</p>
              </div>
              <button
                onClick={() => setAddMeetingModalOpen(true)}
                className="px-3 py-1.5 text-[10px] font-bold text-purple-600 border border-purple-200 rounded-lg hover:bg-purple-50 transition-colors flex items-center gap-1"
              >
                <Plus size={12} />
                Add Meeting
              </button>
            </div>
            <div className="flex items-center gap-3 text-[10px]">
              <span className="text-gray-600"><strong>{meetings.length}</strong> Meetings</span>
              <span className="text-gray-300">•</span>
              <span className="text-blue-600"><strong>{upcomingMeetingsCount}</strong> Upcoming</span>
              <span className="text-gray-300">•</span>
              <span className="text-orange-600"><strong>{actionsPendingCount}</strong> Actions Pending</span>
            </div>
          </div>

          <div className="px-5 py-3 border-b border-gray-100 bg-gray-50/50 flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={12} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={meetingSearch}
                onChange={(e) => setMeetingSearch(e.target.value)}
                placeholder="Search meetings..."
                className="w-full pl-7 pr-3 py-1.5 text-[10px] border border-gray-300 rounded-lg focus:ring-1 focus:ring-purple-600 focus:outline-none"
              />
            </div>
            <select className="text-[10px] border border-gray-300 rounded-lg px-2 py-1.5">
              <option>All Types</option>
              <option>Founder Intro Call</option>
              <option>Product Demo</option>
              <option>DD Follow-Up Call</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[10px] border-collapse">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[100px]">Date</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[150px]">Meeting Type</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[120px]">Related Stage</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[160px]">Attendees</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[240px]">Meeting Summary</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[140px]">Files / Transcript</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[180px]">Next Action</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[120px]">Owner</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[120px]">Status</th>
                  <th className="px-3 py-2.5 text-left font-bold text-gray-700 min-w-[60px]">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {meetings
                  .filter(meeting =>
                    meetingSearch === '' ||
                    meeting.meetingType.toLowerCase().includes(meetingSearch.toLowerCase()) ||
                    meeting.summary.toLowerCase().includes(meetingSearch.toLowerCase())
                  )
                  .sort((a, b) => {
                    if (a.status === 'Scheduled' && b.status !== 'Scheduled') return -1;
                    if (a.status !== 'Scheduled' && b.status === 'Scheduled') return 1;
                    return new Date(b.date).getTime() - new Date(a.date).getTime();
                  })
                  .map((meeting) => (
                  <tr key={meeting.id} className={`border-b border-gray-100 hover:bg-purple-50/30 transition-colors ${meeting.status === 'Scheduled' ? 'bg-blue-50/30' : ''}`}>
                    <td className="px-3 py-2.5 text-gray-700">{meeting.date}</td>
                    <td className="px-3 py-2.5 font-medium text-gray-900">{meeting.meetingType}</td>
                    <td className="px-3 py-2.5 text-gray-700">{meeting.relatedStage}</td>
                    <td className="px-3 py-2.5 text-gray-700">{meeting.attendees}</td>
                    <td className="px-3 py-2.5 text-gray-700">
                      <div className="line-clamp-2">{meeting.summary}</div>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex flex-wrap gap-1">
                        {getFileBadges(meeting.files)}
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-gray-700">
                      <div className="line-clamp-2">{meeting.nextAction}</div>
                    </td>
                    <td className="px-3 py-2.5 text-gray-700">{meeting.owner}</td>
                    <td className="px-3 py-2.5">{getStatusBadge(meeting.status)}</td>
                    <td className="px-3 py-2.5">
                      <div className="relative">
                        <button
                          onClick={() => setMeetingMenuOpen(meetingMenuOpen === meeting.id ? null : meeting.id)}
                          className="p-1 hover:bg-gray-100 rounded transition-colors"
                        >
                          <MoreHorizontal size={14} className="text-gray-500" />
                        </button>
                        {meetingMenuOpen === meeting.id && (
                          <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg z-20 min-w-[150px] py-1">
                            <button
                              onClick={() => {
                                setMeetingDetailDrawer(meeting.id);
                                setMeetingMenuOpen(null);
                              }}
                              className="w-full px-3 py-1.5 text-left text-[10px] hover:bg-gray-50 flex items-center gap-2"
                            >
                              <Calendar size={11} />
                              View Details
                            </button>
                            <button className="w-full px-3 py-1.5 text-left text-[10px] hover:bg-gray-50 flex items-center gap-2">
                              <Edit2 size={11} />
                              Edit Meeting
                            </button>
                            <button className="w-full px-3 py-1.5 text-left text-[10px] hover:bg-gray-50 flex items-center gap-2">
                              <Upload size={11} />
                              Upload Transcript
                            </button>
                            <button className="w-full px-3 py-1.5 text-left text-[10px] hover:bg-gray-50 flex items-center gap-2">
                              <CheckCircle size={11} />
                              Mark Completed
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

          <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
            <div className="text-[10px] text-gray-400">
              {meetings.filter(m =>
                meetingSearch === '' ||
                m.meetingType.toLowerCase().includes(meetingSearch.toLowerCase())
              ).length} of {meetings.length} meetings shown
            </div>
            <div className="flex items-center gap-2">
              <button className="p-1 hover:bg-gray-100 rounded">
                <Edit2 size={14} className="text-gray-400" />
              </button>
              <button
                onClick={() => setCommentOpen('meetings')}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <MessageSquare size={14} className="text-gray-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Comment sections would go here when commentOpen is not null */}
      </section>
    </div>
  );
}
