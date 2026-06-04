import React, { useState } from 'react';
import {
  Plus, Upload, Send, CheckCircle, Circle, AlertCircle, Clock, FileX, MessageSquare, AlertTriangle, ExternalLink,
  ChevronDown, ChevronRight, Link2, Eye, FileText, MoreVertical, Flag, X, Edit2, StickyNote, History,
  PenLine, MessageCircle, ArrowRight, Bell, UserPlus, FileWarning, BookmarkPlus, Check
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { QATabContent } from './QATabContent';

interface DueDiligenceProps {
  onSelectCompany: (id: string) => void;
}

type DDTab = 'requests' | 'qa' | 'timeline';

type DDStatus = 'On Track' | 'Waiting on Founder' | 'Issues Found' | 'Ready for IC';

type MilestoneStatus = 'Completed' | 'In Progress' | 'Waiting on Founder' | 'Overdue' | 'Upcoming';

interface Milestone {
  id: string;
  name: string;
  date?: string;
  owner: string;
  status: MilestoneStatus;
  note: string;
}

type DocumentStatus =
  | 'Not Requested'
  | 'Requested'
  | 'Available in Data Room'
  | 'Pending'
  | 'Not Applicable';

type ReviewStatus = 'Not Reviewed' | 'Under Review' | 'Reviewed' | 'Issue Found' | 'Cleared';

type RedFlagLevel = 'None' | 'Low' | 'Medium' | 'High' | 'IC Blocker';

type QuestionStatus =
  | 'Draft'
  | 'Sent'
  | 'Awaiting Response'
  | 'Answer Received'
  | 'Under Review'
  | 'Follow-up Required'
  | 'Issue Found'
  | 'Resolved';

type FileSourceType = 'OneDrive' | 'SharePoint' | 'Google Drive' | 'Dropbox' | 'Other Data Room';

type NoteType =
  | 'Internal Review Note'
  | 'Founder Clarification Needed'
  | 'Follow-up Sent'
  | 'Founder Response'
  | 'Issue Identified'
  | 'Resolution Note';

type ActivityType =
  | 'Request created'
  | 'File linked'
  | 'File replaced'
  | 'Status changed'
  | 'Reviewer assigned'
  | 'Note added'
  | 'Follow-up sent'
  | 'Issue flagged'
  | 'Task created'
  | 'Item cleared';

interface DocumentNote {
  id: string;
  type: NoteType;
  content: string;
  author: string;
  date: string;
  time: string;
  isImportant?: boolean;
  linkedTask?: string;
  visibility?: string;
}

interface DocumentActivity {
  id: string;
  type: ActivityType;
  date: string;
  time: string;
  user: string;
  action: string;
  previousValue?: string;
  updatedValue?: string;
}

interface DDQuestion {
  id: string;
  no: number;
  questionText: string;
  category: string;
  subSection?: string;
  status: QuestionStatus;
  owner: string;
  requestedDate?: string;
  sentDate?: string;
  founderResponse?: string;
  responseDate?: string;
  linkedDocument?: string;
  reviewStatus?: string;
  redFlag: RedFlagLevel;
  issueSummary?: string;
  includedInMemo?: boolean;
  isAdditional?: boolean;
  followUpCount?: number;
}

interface QuestionCategory {
  name: string;
  subSections?: QuestionSubSection[];
  questions: DDQuestion[];
}

interface QuestionSubSection {
  name: string;
  questions: DDQuestion[];
}

interface DDDocument {
  id: string;
  no: number;
  name: string;
  category: string;
  status: DocumentStatus;
  linkedFileName?: string;
  linkedFileUrl?: string;
  fileSourceType?: FileSourceType;
  naReason?: string;
  reviewStatus: ReviewStatus;
  reviewer?: string;
  redFlag: RedFlagLevel;
  requestedDate?: string;
  receivedDate?: string;
  lastReviewedDate?: string;
  reviewNotes?: string;
  followUpDueDate?: string;
  followUpOwner?: string;
  isICBlocker?: boolean;
  notes?: DocumentNote[];
  activities?: DocumentActivity[];
  issueSummary?: string;
  issueImpact?: string;
  clarificationRequired?: string;
  relatedTask?: string;
}

interface LinkFileModalData {
  documentId: string;
  documentName: string;
  fileName: string;
  fileUrl: string;
  sourceType: FileSourceType;
  note: string;
  receivedDate: string;
  reviewer: string;
}

interface DocumentCategory {
  name: string;
  documents: DDDocument[];
}

function DDStatusBadge({ status }: { status: DDStatus }) {
  const colors: Record<DDStatus, { bg: string; text: string }> = {
    'On Track': { bg: '#D1FAE5', text: '#065F46' },
    'Waiting on Founder': { bg: '#FEF3C7', text: '#92400E' },
    'Issues Found': { bg: '#FEE2E2', text: '#991B1B' },
    'Ready for IC': { bg: '#E0E7FF', text: '#4338CA' },
  };
  const style = colors[status];
  return (
    <span
      className="px-2 py-0.5 rounded-md text-[10px] font-medium"
      style={{ background: style.bg, color: style.text }}
    >
      {status}
    </span>
  );
}

function MilestoneStatusIcon({ status }: { status: MilestoneStatus }) {
  const config: Record<MilestoneStatus, { icon: React.ReactNode; color: string }> = {
    'Completed': { icon: <CheckCircle size={20} />, color: '#10B981' },
    'In Progress': { icon: <Circle size={20} className="fill-current" />, color: '#7030A0' },
    'Waiting on Founder': { icon: <Clock size={20} />, color: '#F59E0B' },
    'Overdue': { icon: <AlertCircle size={20} />, color: '#EF4444' },
    'Upcoming': { icon: <Circle size={20} />, color: '#D1D5DB' },
  };
  const { icon, color } = config[status];
  return <span style={{ color }}>{icon}</span>;
}

function DocumentStatusBadge({ status }: { status: DocumentStatus }) {
  const colors: Record<DocumentStatus, { bg: string; text: string }> = {
    'Not Requested': { bg: '#F3F4F6', text: '#6B7280' },
    'Requested': { bg: '#DBEAFE', text: '#1E40AF' },
    'Available in Data Room': { bg: '#D1FAE5', text: '#065F46' },
    'Pending': { bg: '#FEF3C7', text: '#92400E' },
    'Not Applicable': { bg: '#F3F4F6', text: '#6B7280' },
  };
  const style = colors[status];
  return (
    <span
      className="px-2 py-0.5 rounded-md text-[10px] font-medium whitespace-nowrap"
      style={{ background: style.bg, color: style.text }}
    >
      {status}
    </span>
  );
}

function FileSourceBadge({ source }: { source: FileSourceType }) {
  const config: Record<FileSourceType, { icon: React.ReactNode; color: string; bg: string }> = {
    'OneDrive': { icon: <Link2 size={10} />, color: '#1E40AF', bg: '#DBEAFE' },
    'SharePoint': { icon: <Link2 size={10} />, color: '#4338CA', bg: '#E0E7FF' },
    'Google Drive': { icon: <Link2 size={10} />, color: '#065F46', bg: '#D1FAE5' },
    'Dropbox': { icon: <Link2 size={10} />, color: '#1E3A8A', bg: '#DBEAFE' },
    'Other Data Room': { icon: <Link2 size={10} />, color: '#7030A0', bg: '#F3E8FF' },
  };
  const { icon, color, bg } = config[source];
  return (
    <span
      className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-medium"
      style={{ background: bg, color }}
    >
      {icon}
      {source}
    </span>
  );
}

function ReviewStatusBadge({ status }: { status: ReviewStatus }) {
  const colors: Record<ReviewStatus, { bg: string; text: string }> = {
    'Not Reviewed': { bg: '#F3F4F6', text: '#6B7280' },
    'Under Review': { bg: '#FEF3C7', text: '#92400E' },
    'Reviewed': { bg: '#D1FAE5', text: '#065F46' },
    'Issue Found': { bg: '#FEE2E2', text: '#991B1B' },
    'Cleared': { bg: '#D1FAE5', text: '#065F46' },
  };
  const style = colors[status];
  return (
    <span
      className="px-2 py-0.5 rounded-md text-[10px] font-medium whitespace-nowrap"
      style={{ background: style.bg, color: style.text }}
    >
      {status}
    </span>
  );
}

function RedFlagBadge({ level }: { level: RedFlagLevel }) {
  if (level === 'None') return <span className="text-xs text-gray-400">—</span>;

  const colors: Record<Exclude<RedFlagLevel, 'None'>, { bg: string; text: string }> = {
    'Low': { bg: '#FEF3C7', text: '#92400E' },
    'Medium': { bg: '#FED7AA', text: '#9A3412' },
    'High': { bg: '#FEE2E2', text: '#991B1B' },
    'IC Blocker': { bg: '#991B1B', text: '#FFFFFF' },
  };
  const style = colors[level as Exclude<RedFlagLevel, 'None'>];
  return (
    <span
      className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium whitespace-nowrap"
      style={{ background: style.bg, color: style.text }}
    >
      <Flag size={10} />
      {level}
    </span>
  );
}

export function DueDiligence({ onSelectCompany }: DueDiligenceProps) {
  const { companies } = useData();
  const [selectedCompany, setSelectedCompany] = useState('c1');
  const [activeTab, setActiveTab] = useState<DDTab>('requests');
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    'A. Legal Due Diligence': true,
    'B. Financial DD': false,
    'C. Commercial DD': false,
    'D. Team Assessment': false,
  });
  const [selectedDocument, setSelectedDocument] = useState<DDDocument | null>(null);
  const [drawerTab, setDrawerTab] = useState<'details' | 'notes' | 'activity'>('details');
  const [isEditMode, setIsEditMode] = useState(false);
  const [showAddNote, setShowAddNote] = useState(false);
  const [linkFileModal, setLinkFileModal] = useState<LinkFileModalData | null>(null);
  const [openMenuDocId, setOpenMenuDocId] = useState<string | null>(null);

  // Quick action composers/modals
  const [inlineNoteDocId, setInlineNoteDocId] = useState<string | null>(null);
  const [inlineCommentDocId, setInlineCommentDocId] = useState<string | null>(null);
  const [nextActionMenuDocId, setNextActionMenuDocId] = useState<string | null>(null);
  const [createTaskModal, setCreateTaskModal] = useState<{ docId: string; docName: string } | null>(null);
  const [founderClarificationModal, setFounderClarificationModal] = useState<{ docId: string; docName: string } | null>(null);
  const [assignReviewModal, setAssignReviewModal] = useState<{ docId: string; docName: string } | null>(null);
  const [setReminderModal, setSetReminderModal] = useState<{ docId: string; docName: string } | null>(null);
  const [flagIssueModal, setFlagIssueModal] = useState<{ docId: string; docName: string } | null>(null);
  const [markMemoModal, setMarkMemoModal] = useState<{ docId: string; docName: string } | null>(null);
  const [markClearedModal, setMarkClearedModal] = useState<{ docId: string; docName: string; hasIssue: boolean } | null>(null);
  const [markNAModal, setMarkNAModal] = useState<{ docId: string; docName: string; category: string; currentStatus: string; isEdit?: boolean; existingReason?: string } | null>(null);
  const [reopenRequirementModal, setReopenRequirementModal] = useState<{ docId: string; docName: string } | null>(null);
  const [showFurtherConfirmation, setShowFurtherConfirmation] = useState(false);

  // Q&A tab states
  const [expandedQACategories, setExpandedQACategories] = useState<Record<string, boolean>>({
    'A. Legal': true,
    'B. Financials': false,
    'C. Commercials': false,
    'D. Founder and Team Assessment': false,
    'E. Fundraising': false,
  });
  const [selectedQuestion, setSelectedQuestion] = useState<DDQuestion | null>(null);
  const [questionDrawerTab, setQuestionDrawerTab] = useState<'details' | 'notes' | 'activity'>('details');
  const [addQuestionModal, setAddQuestionModal] = useState<{ category: string; subSection?: string } | null>(null);
  const [addFollowUpModal, setAddFollowUpModal] = useState<{ questionId: string; questionText: string } | null>(null);
  const [openQuestionMenuId, setOpenQuestionMenuId] = useState<string | null>(null);

  // Q&A Action Modals
  const [addNoteModal, setAddNoteModal] = useState<{ questionId: string; questionText: string } | null>(null);
  const [addCommentModal, setAddCommentModal] = useState<{ questionId: string; questionText: string } | null>(null);
  const [createTaskQAModal, setCreateTaskQAModal] = useState<{ questionId: string; questionText: string } | null>(null);
  const [flagIssueQAModal, setFlagIssueQAModal] = useState<{ questionId: string; questionText: string } | null>(null);
  const [addToMemoModal, setAddToMemoModal] = useState<{ questionId: string; questionText: string; founderResponse?: string } | null>(null);
  const [markResolvedModal, setMarkResolvedModal] = useState<{ questionId: string; questionText: string; hasIssue: boolean } | null>(null);

  const ddCompanies = companies.filter(c =>
    c.stage === 'Due Diligence' || c.stage === 'IC Review' || c.stage === 'Term Negotiation'
  );

  const activeDD = ddCompanies.find(c => c.id === selectedCompany) || ddCompanies[0];

  // Close menus on click outside or Escape key
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (openMenuDocId && !target.closest(`[data-menu-id="${openMenuDocId}"]`)) {
        setOpenMenuDocId(null);
      }
      // Close next action menu if clicking outside
      if (nextActionMenuDocId && !target.closest('.next-action-menu-container')) {
        setNextActionMenuDocId(null);
      }
      // Close question menu if clicking outside
      if (openQuestionMenuId && !target.closest(`[data-menu-id="${openQuestionMenuId}"]`)) {
        setOpenQuestionMenuId(null);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (openMenuDocId) setOpenMenuDocId(null);
        if (nextActionMenuDocId) setNextActionMenuDocId(null);
        if (inlineCommentDocId) setInlineCommentDocId(null);
        if (openQuestionMenuId) setOpenQuestionMenuId(null);
      }
    };

    if (openMenuDocId || nextActionMenuDocId || inlineCommentDocId || openQuestionMenuId) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [openMenuDocId, nextActionMenuDocId, inlineCommentDocId, openQuestionMenuId]);

  // Mock data for enhanced company list
  const getCompanyDDData = (company: any) => ({
    documentsPending: company.missingDocuments || 0,
    openQuestions: company.id === 'c1' ? 3 : company.id === 'c2' ? 0 : 2,
    redFlags: company.id === 'c1' ? 2 : company.id === 'c2' ? 0 : 1,
  });

  // Document categories and checklist
  const documentCategories: DocumentCategory[] = [
    {
      name: 'A. Legal Due Diligence',
      documents: [
        {
          id: 'doc-1',
          no: 1,
          name: 'Company Structure, including percentage ownership of subsidiaries',
          category: 'A. Legal Due Diligence',
          status: 'Available in Data Room',
          linkedFileName: 'Company_Structure_2026.pdf',
          linkedFileUrl: 'https://sharepoint.com/finvault/Company_Structure_2026.pdf',
          fileSourceType: 'SharePoint',
          reviewStatus: 'Reviewed',
          reviewer: 'Amara Diallo',
          redFlag: 'None',
          requestedDate: '2026-05-20',
          receivedDate: '2026-05-22',
          lastReviewedDate: '2026-05-23',
          notes: [
            {
              id: 'note-doc1-1',
              type: 'Internal Review Note',
              content: 'Structure is clean. All subsidiary ownership percentages verified.',
              author: 'Amara Diallo',
              date: '2026-05-23',
              time: '11:20',
            },
          ],
          activities: [
            {
              id: 'act-doc1-1',
              type: 'Request created',
              date: '2026-05-20',
              time: '09:00',
              user: 'Amara Diallo',
              action: 'Requested document',
            },
            {
              id: 'act-doc1-2',
              type: 'File linked',
              date: '2026-05-22',
              time: '10:15',
              user: 'Amara Diallo',
              action: 'Linked SharePoint file: Company_Structure_2026.pdf',
            },
            {
              id: 'act-doc1-3',
              type: 'Status changed',
              date: '2026-05-23',
              time: '11:15',
              user: 'Amara Diallo',
              action: 'Review status changed',
              previousValue: 'Not Reviewed',
              updatedValue: 'Reviewed',
            },
          ],
        },
        {
          id: 'doc-2',
          no: 2,
          name: 'Certificate of Incorporation and business licences',
          category: 'A. Legal Due Diligence',
          status: 'Available in Data Room',
          linkedFileName: 'Incorporation_Certificate.pdf',
          linkedFileUrl: 'https://sharepoint.com/finvault/Incorporation_Certificate.pdf',
          fileSourceType: 'SharePoint',
          reviewStatus: 'Reviewed',
          reviewer: 'Amara Diallo',
          redFlag: 'None',
          requestedDate: '2026-05-20',
          receivedDate: '2026-05-22',
        },
        {
          id: 'doc-3',
          no: 3,
          name: 'Patents and IP Assignment, if any',
          category: 'A. Legal Due Diligence',
          status: 'Not Applicable',
          naReason: 'No registered patents; company confirms all relevant software IP is assigned through employment agreements.',
          reviewStatus: 'Cleared',
          reviewer: 'Amara Diallo',
          redFlag: 'None',
          requestedDate: '2026-05-20',
        },
        {
          id: 'doc-4',
          no: 4,
          name: 'Cap table, including ESOP Pool and diluted ownership',
          category: 'A. Legal Due Diligence',
          status: 'Available in Data Room',
          linkedFileName: 'Cap_Table_v4.xlsx',
          linkedFileUrl: 'https://sharepoint.com/finvault/Cap_Table_v4.xlsx',
          fileSourceType: 'SharePoint',
          reviewStatus: 'Issue Found',
          reviewer: 'Amara Diallo',
          redFlag: 'High',
          requestedDate: '2026-05-20',
          receivedDate: '2026-05-24',
          lastReviewedDate: '2026-05-27',
          reviewNotes: 'Discrepancy found on row 14 - phantom shares. Awaiting founder clarification.',
          isICBlocker: true,
          issueSummary: 'Discrepancy found on row 14 — phantom shares not properly documented',
          issueImpact: 'Cap table accuracy critical for valuation. Requires immediate clarification.',
          clarificationRequired: 'Fully diluted cap table and confirmation of cancelled options needed',
          relatedTask: 'TASK-142',
          followUpDueDate: '2026-06-07',
          followUpOwner: 'Amara Diallo',
          notes: [
            {
              id: 'note-1',
              type: 'Issue Identified',
              content: 'Discrepancy found on row 14 — phantom shares. Awaiting founder clarification.',
              author: 'Amara Diallo',
              date: '2026-05-27',
              time: '14:32',
              isImportant: true,
            },
            {
              id: 'note-2',
              type: 'Follow-up Sent',
              content: 'Requested fully diluted cap table and confirmation of cancelled options.',
              author: 'Amara Diallo',
              date: '2026-05-29',
              time: '10:15',
              linkedTask: 'TASK-142',
            },
            {
              id: 'note-3',
              type: 'Founder Response',
              content: 'Founder confirmed updated cap table will be provided by 7 June.',
              author: 'Amara Diallo',
              date: '2026-05-30',
              time: '16:45',
            },
          ],
          activities: [
            {
              id: 'act-1',
              type: 'Request created',
              date: '2026-05-20',
              time: '09:00',
              user: 'Amara Diallo',
              action: 'Requested document',
            },
            {
              id: 'act-2',
              type: 'File linked',
              date: '2026-05-22',
              time: '11:30',
              user: 'Amara Diallo',
              action: 'Linked SharePoint file: Cap_Table_v4.xlsx',
            },
            {
              id: 'act-3',
              type: 'Status changed',
              date: '2026-05-27',
              time: '14:15',
              user: 'Amara Diallo',
              action: 'Review status changed',
              previousValue: 'Under Review',
              updatedValue: 'Issue Found',
            },
            {
              id: 'act-4',
              type: 'Note added',
              date: '2026-05-27',
              time: '14:32',
              user: 'Amara Diallo',
              action: 'Added note: Phantom shares discrepancy identified',
            },
            {
              id: 'act-5',
              type: 'Issue flagged',
              date: '2026-05-27',
              time: '14:35',
              user: 'Amara Diallo',
              action: 'Red flag level changed',
              previousValue: 'None',
              updatedValue: 'High',
            },
            {
              id: 'act-6',
              type: 'Follow-up sent',
              date: '2026-05-29',
              time: '10:15',
              user: 'Amara Diallo',
              action: 'Follow-up sent to founder',
            },
          ],
        },
        {
          id: 'doc-5',
          no: 5,
          name: 'Previous round and current SAFEs, Convertible Notes, Equity or Loan Agreements, signed',
          category: 'A. Legal Due Diligence',
          status: 'Available in Data Room',
          linkedFileName: 'Investment_Agreements',
          linkedFileUrl: 'https://sharepoint.com/finvault/Investment_Agreements',
          fileSourceType: 'SharePoint',
          reviewStatus: 'Reviewed',
          reviewer: 'Amara Diallo',
          redFlag: 'None',
          requestedDate: '2026-05-20',
          receivedDate: '2026-05-22',
        },
        {
          id: 'doc-6',
          no: 6,
          name: 'Updated pitch deck, if any',
          category: 'A. Legal Due Diligence',
          status: 'Available in Data Room',
          linkedFileName: 'FinVault_Deck_May2026.pdf',
          linkedFileUrl: 'https://drive.google.com/file/d/xyz/FinVault_Deck_May2026.pdf',
          fileSourceType: 'Google Drive',
          reviewStatus: 'Reviewed',
          reviewer: 'Amara Diallo',
          redFlag: 'None',
          requestedDate: '2026-05-20',
          receivedDate: '2026-05-21',
        },
      ],
    },
    {
      name: 'B. Financial DD',
      documents: [
        {
          id: 'doc-7',
          no: 7,
          name: 'Past 6 months monthly bank statements',
          category: 'B. Financial DD',
          status: 'Pending',
          reviewStatus: 'Not Reviewed',
          redFlag: 'Medium',
          requestedDate: '2026-05-23',
          followUpDueDate: '2026-06-05',
          reviewNotes: 'Follow-up sent to founder on May 29',
        },
        {
          id: 'doc-8',
          no: 8,
          name: 'Latest audited financial statements, if available',
          category: 'B. Financial DD',
          status: 'Not Applicable',
          naReason: 'No audited financials available. Company is pre-Series A stage.',
          reviewStatus: 'Cleared',
          reviewer: 'Amara Diallo',
          redFlag: 'None',
          requestedDate: '2026-05-20',
        },
        {
          id: 'doc-9',
          no: 9,
          name: 'Last 12-month monthly financial statements',
          category: 'B. Financial DD',
          status: 'Available in Data Room',
          linkedFileName: 'Monthly_Financials_2025-2026.xlsx',
          linkedFileUrl: 'https://onedrive.com/finvault/Monthly_Financials_2025-2026.xlsx',
          fileSourceType: 'OneDrive',
          reviewStatus: 'Reviewed',
          reviewer: 'Amara Diallo',
          redFlag: 'None',
          requestedDate: '2026-05-20',
          receivedDate: '2026-05-22',
        },
      ],
    },
    {
      name: 'C. Commercial DD',
      documents: [
        {
          id: 'doc-10',
          no: 10,
          name: 'Top 5–10 client contracts, MOUs or POCs, signed',
          category: 'C. Commercial DD',
          status: 'Available in Data Room',
          linkedFileName: 'Client_Contracts',
          linkedFileUrl: 'https://sharepoint.com/finvault/Client_Contracts',
          fileSourceType: 'SharePoint',
          reviewStatus: 'Reviewed',
          reviewer: 'Amara Diallo',
          redFlag: 'None',
          requestedDate: '2026-05-20',
          receivedDate: '2026-05-22',
        },
        {
          id: 'doc-11',
          no: 11,
          name: 'Top 5 provider contracts, signed',
          category: 'C. Commercial DD',
          status: 'Available in Data Room',
          linkedFileName: 'Provider_Contracts.pdf',
          linkedFileUrl: 'https://sharepoint.com/finvault/Provider_Contracts.pdf',
          fileSourceType: 'SharePoint',
          reviewStatus: 'Reviewed',
          reviewer: 'Amara Diallo',
          redFlag: 'None',
          requestedDate: '2026-05-20',
          receivedDate: '2026-05-22',
        },
      ],
    },
    {
      name: 'D. Team Assessment',
      documents: [
        {
          id: 'doc-12',
          no: 12,
          name: 'Latest organizational chart, including key functions, departments, reporting lines and roles',
          category: 'D. Team Assessment',
          status: 'Available in Data Room',
          linkedFileName: 'Org_Chart_May2026.pdf',
          linkedFileUrl: 'https://drive.google.com/file/d/abc/Org_Chart_May2026.pdf',
          fileSourceType: 'Google Drive',
          reviewStatus: 'Reviewed',
          reviewer: 'Amara Diallo',
          redFlag: 'None',
          requestedDate: '2026-05-20',
          receivedDate: '2026-05-21',
        },
        {
          id: 'doc-13',
          no: 13,
          name: 'Employment agreements for founders and key management personnel',
          category: 'D. Team Assessment',
          status: 'Pending',
          reviewStatus: 'Not Reviewed',
          redFlag: 'Medium',
          requestedDate: '2026-05-23',
          followUpDueDate: '2026-06-05',
          reviewNotes: 'Awaiting 3 employment contracts. Follow-up sent May 29.',
        },
        {
          id: 'doc-14',
          no: 14,
          name: 'Latest month payroll record breakdown by employee and proof of payment',
          category: 'D. Team Assessment',
          status: 'Available in Data Room',
          linkedFileName: 'Payroll_April2026.xlsx',
          linkedFileUrl: 'https://onedrive.com/finvault/Payroll_April2026.xlsx',
          fileSourceType: 'OneDrive',
          reviewStatus: 'Under Review',
          reviewer: 'Amara Diallo',
          redFlag: 'None',
          requestedDate: '2026-05-20',
          receivedDate: '2026-05-27',
        },
      ],
    },
  ];

  const toggleCategory = (categoryName: string) => {
    setExpandedCategories(prev => ({ ...prev, [categoryName]: !prev[categoryName] }));
  };

  // Calculate summary statistics
  const allDocuments = documentCategories.flatMap(cat => cat.documents);
  const totalRequired = allDocuments.length;
  const availableInDataRoom = allDocuments.filter(d => d.status === 'Available in Data Room').length;
  const pending = allDocuments.filter(d => d.status === 'Pending').length;
  const notApplicable = allDocuments.filter(d => d.status === 'Not Applicable').length;
  const reviewed = allDocuments.filter(d => d.reviewStatus === 'Reviewed' || d.reviewStatus === 'Cleared').length;
  const issuesFound = allDocuments.filter(d => d.reviewStatus === 'Issue Found').length;

  const getCategoryStats = (category: DocumentCategory) => {
    const docs = category.documents;
    return {
      total: docs.length,
      available: docs.filter(d => d.status === 'Available in Data Room').length,
      pending: docs.filter(d => d.status === 'Pending').length,
      na: docs.filter(d => d.status === 'Not Applicable').length,
      reviewed: docs.filter(d => d.reviewStatus === 'Reviewed' || d.reviewStatus === 'Cleared').length,
      issues: docs.filter(d => d.reviewStatus === 'Issue Found').length,
    };
  };

  const openLinkFileModal = (doc: DDDocument) => {
    setLinkFileModal({
      documentId: doc.id,
      documentName: doc.name,
      fileName: doc.linkedFileName || '',
      fileUrl: doc.linkedFileUrl || '',
      sourceType: doc.fileSourceType || 'SharePoint',
      note: '',
      receivedDate: doc.receivedDate || new Date().toISOString().split('T')[0],
      reviewer: doc.reviewer || activeDD?.dealOwner || 'Amara Diallo',
    });
  };

  const saveLinkFile = () => {
    // In real implementation, this would save to backend
    setLinkFileModal(null);
  };

  // Timeline data for selected company
  const milestones: Milestone[] = activeDD?.id === 'c1' ? [
    {
      id: 'm1',
      name: 'DD Announced to Founder',
      date: '20 May 2026',
      owner: 'Amara Diallo',
      status: 'Completed',
      note: 'Founder informed of DD process and document requirements.',
    },
    {
      id: 'm2',
      name: 'Data Room Requested',
      date: '20 May 2026',
      owner: 'Amara Diallo',
      status: 'Completed',
      note: 'Initial request for data room access sent.',
    },
    {
      id: 'm3',
      name: 'Data Room Received',
      date: '22 May 2026',
      owner: 'Amara Diallo',
      status: 'Completed',
      note: 'Founder shared initial data room files.',
    },
    {
      id: 'm4',
      name: 'Initial Requests & Questions Sent',
      date: '23 May 2026',
      owner: 'Amara Diallo',
      status: 'Completed',
      note: 'First DD checklist and questionnaire sent to founder.',
    },
    {
      id: 'm5',
      name: 'Documents / Responses Received',
      date: '27 May 2026',
      owner: 'Amara Diallo',
      status: 'Completed',
      note: 'Initial founder responses and supporting documents received.',
    },
    {
      id: 'm6',
      name: 'Follow-up Request Sent',
      date: '29 May 2026',
      owner: 'Amara Diallo',
      status: 'Waiting on Founder',
      note: 'Requested missing customer contracts and clarification on cap table.',
    },
    {
      id: 'm7',
      name: 'Follow-up Response Received',
      owner: 'Amara Diallo',
      status: 'Upcoming',
      note: '',
    },
    {
      id: 'm8',
      name: 'DD Review Completed',
      owner: 'Amara Diallo',
      status: 'Upcoming',
      note: '',
    },
    {
      id: 'm9',
      name: 'Ready for IC',
      owner: 'Amara Diallo',
      status: 'Upcoming',
      note: '',
    },
    {
      id: 'm10',
      name: 'Started Drafting IC Memo',
      owner: 'Amara Diallo',
      status: 'Upcoming',
      note: '',
    },
  ] : [
    {
      id: 'm1',
      name: 'DD Announced to Founder',
      date: '15 Apr 2026',
      owner: 'James Okonkwo',
      status: 'Completed',
      note: 'DD process initiated with founder.',
    },
    {
      id: 'm2',
      name: 'Data Room Requested',
      date: '15 Apr 2026',
      owner: 'James Okonkwo',
      status: 'Completed',
      note: 'Data room access requested.',
    },
    {
      id: 'm3',
      name: 'Data Room Received',
      date: '16 Apr 2026',
      owner: 'James Okonkwo',
      status: 'Completed',
      note: 'Comprehensive data room provided by founder.',
    },
    {
      id: 'm4',
      name: 'Initial Requests & Questions Sent',
      date: '18 Apr 2026',
      owner: 'James Okonkwo',
      status: 'Completed',
      note: 'Detailed DD checklist sent.',
    },
    {
      id: 'm5',
      name: 'Documents / Responses Received',
      date: '25 Apr 2026',
      owner: 'James Okonkwo',
      status: 'Completed',
      note: 'All documents and responses received.',
    },
    {
      id: 'm6',
      name: 'Follow-up Request Sent',
      date: '28 Apr 2026',
      owner: 'James Okonkwo',
      status: 'Completed',
      note: 'Minor clarifications requested.',
    },
    {
      id: 'm7',
      name: 'Follow-up Response Received',
      date: '01 May 2026',
      owner: 'James Okonkwo',
      status: 'Completed',
      note: 'All clarifications provided.',
    },
    {
      id: 'm8',
      name: 'DD Review Completed',
      date: '10 May 2026',
      owner: 'James Okonkwo',
      status: 'Completed',
      note: 'Full DD review completed with no material issues.',
    },
    {
      id: 'm9',
      name: 'Ready for IC',
      date: '12 May 2026',
      owner: 'James Okonkwo',
      status: 'Completed',
      note: 'DD cleared and ready for IC presentation.',
    },
    {
      id: 'm10',
      name: 'Started Drafting IC Memo',
      date: '15 May 2026',
      owner: 'James Okonkwo',
      status: 'In Progress',
      note: 'IC memo drafting in progress.',
    },
  ];

  const getDDStartDate = () => activeDD?.ddStartDate || '01 May 2026';
  const getDaysInDD = () => {
    const start = new Date(activeDD?.ddStartDate || '2026-05-01');
    const now = new Date('2026-06-01');
    return Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  };
  const getCurrentStep = () => {
    const inProgress = milestones.find(m => m.status === 'In Progress' || m.status === 'Waiting on Founder');
    return inProgress?.name || 'Follow-up Response Received';
  };
  const getLastFounderResponse = () => activeDD?.id === 'c1' ? '27 May 2026' : '01 May 2026';

  return (
    <div className="flex flex-col h-full overflow-auto" style={{ background: '#F8F9FB', fontFamily: 'Inter, sans-serif' }}>

      {/* Active DD Companies Section */}
      <div className="p-4 md:p-6">
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-gray-800">Active Due Diligence</h3>
          <p className="text-xs text-gray-500 mt-0.5">Select a company to view DD workspace</p>
        </div>

        {/* DD Company Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {ddCompanies.map(co => {
            const ddData = getCompanyDDData(co);
            const ddStatus: DDStatus = (co.ddStatus as DDStatus) || 'On Track';
            const isSelected = selectedCompany === co.id;

            return (
              <div
                key={co.id}
                className={`bg-white rounded-xl p-4 shadow-sm border transition-all ${
                  isSelected
                    ? 'border-purple-300 ring-2 ring-purple-100'
                    : 'border-gray-100 hover:border-purple-200'
                }`}
              >
                {/* Company Header */}
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                    style={{ background: co.logoColor }}
                  >
                    {co.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-gray-900 mb-0.5">{co.name}</div>
                    <div className="text-xs text-gray-500">{co.ddOwner || co.dealOwner}</div>
                  </div>
                </div>

                {/* DD Progress */}
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-500">DD Progress</span>
                    <span className="text-xs font-semibold text-gray-700">{co.ddProgress || 0}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${co.ddProgress || 0}%`,
                        background: co.ddProgress === 100 ? '#005128' : '#7030A0',
                      }}
                    />
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-3 gap-3 mb-3 pb-3 border-b border-gray-100">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-0.5">
                      <FileX size={12} className="text-gray-400" />
                      <span className="text-sm font-bold text-gray-900">{ddData.documentsPending}</span>
                    </div>
                    <div className="text-[10px] text-gray-500">Docs Pending</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-0.5">
                      <MessageSquare size={12} className="text-gray-400" />
                      <span className="text-sm font-bold text-gray-900">{ddData.openQuestions}</span>
                    </div>
                    <div className="text-[10px] text-gray-500">Questions</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-0.5">
                      <AlertTriangle size={12} className="text-red-500" />
                      <span className="text-sm font-bold text-red-600">{ddData.redFlags}</span>
                    </div>
                    <div className="text-[10px] text-gray-500">Red Flags</div>
                  </div>
                </div>

                {/* Status and IC Date */}
                <div className="flex items-center justify-between mb-3">
                  <DDStatusBadge status={ddStatus} />
                  <span className="text-xs text-gray-500">IC: {co.targetICDate || 'TBD'}</span>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => { setSelectedCompany(co.id); }}
                    className={`flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                      isSelected
                        ? 'text-white'
                        : 'text-gray-700 border border-gray-200 hover:bg-gray-50'
                    }`}
                    style={isSelected ? { background: '#7030A0' } : {}}
                  >
                    {isSelected ? 'DD Workspace Active' : 'Open DD Workspace'}
                  </button>
                  <button
                    onClick={() => onSelectCompany(co.id)}
                    className="px-3 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center gap-1"
                    title="Open Company Report"
                  >
                    <ExternalLink size={12} />
                    Report
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Company DD Workspace */}
      {activeDD && (
        <div className="px-4 md:px-6 pb-4 md:pb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Company Header */}
            <div className="px-5 py-4 border-b border-gray-100 bg-gray-50">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ background: activeDD.logoColor }}
                >
                  {activeDD.initials}
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-gray-900">{activeDD.name}</h3>
                  <p className="text-xs text-gray-500">DD Workspace — {activeDD.ddOwner || activeDD.dealOwner}</p>
                </div>
                <DDStatusBadge status={(activeDD.ddStatus as DDStatus) || 'On Track'} />
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="border-b border-gray-100 px-5 pt-3">
              <div className="flex gap-1">
                {[
                  { key: 'requests' as DDTab, label: 'Requests & Documents' },
                  { key: 'qa' as DDTab, label: 'Q&A' },
                  { key: 'timeline' as DDTab, label: 'Timeline' },
                ].map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-4 py-2.5 text-xs font-medium transition-colors border-b-2 ${
                      activeTab === tab.key
                        ? 'border-purple-600 text-purple-700'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-5">
              {activeTab === 'requests' && (
                <div>
                  {/* Header and Summary */}
                  <div className="mb-6">
                    <div className="mb-4">
                      <h3 className="text-sm font-semibold text-gray-800 mb-1">Requests & Documents</h3>
                      <p className="text-xs text-gray-500">Track required DD documents and link files from the founder's data room.</p>
                    </div>

                    {/* Document Progress Summary */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 mb-4">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="text-lg font-bold text-gray-900">{totalRequired}</div>
                        <div className="text-[10px] text-gray-500">Total Required</div>
                      </div>
                      <div className="bg-green-50 rounded-lg p-3">
                        <div className="text-lg font-bold text-green-700">{availableInDataRoom}</div>
                        <div className="text-[10px] text-gray-500">Available in Data Room</div>
                      </div>
                      <div className="bg-yellow-50 rounded-lg p-3">
                        <div className="text-lg font-bold text-yellow-700">{pending}</div>
                        <div className="text-[10px] text-gray-500">Pending</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="text-lg font-bold text-gray-600">{notApplicable}</div>
                        <div className="text-[10px] text-gray-500">N/A</div>
                      </div>
                      <div className="bg-blue-50 rounded-lg p-3">
                        <div className="text-lg font-bold text-blue-700">{reviewed}</div>
                        <div className="text-[10px] text-gray-500">Reviewed</div>
                      </div>
                      <div className="bg-red-50 rounded-lg p-3">
                        <div className="text-lg font-bold text-red-700">{issuesFound}</div>
                        <div className="text-[10px] text-gray-500">Issues Found</div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2">
                      <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity flex items-center gap-1"
                        style={{ background: '#7030A0' }}>
                        <Plus size={12} /> Add Request
                      </button>
                      <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center gap-1">
                        <Link2 size={12} /> Link Existing File
                      </button>
                      <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center gap-1">
                        <Send size={12} /> Send Follow-up
                      </button>
                      <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center gap-1">
                        <FileText size={12} /> Export Checklist
                      </button>
                    </div>
                  </div>

                  {/* Document Categories */}
                  <div className="space-y-3">
                    {documentCategories.map(category => {
                      const stats = getCategoryStats(category);
                      const isExpanded = expandedCategories[category.name];

                      return (
                        <div key={category.name} className="border border-gray-200 rounded-xl overflow-hidden">
                          {/* Category Header */}
                          <button
                            onClick={() => toggleCategory(category.name)}
                            className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              {isExpanded ? <ChevronDown size={16} className="text-gray-400" /> : <ChevronRight size={16} className="text-gray-400" />}
                              <span className="text-sm font-semibold text-gray-900">{category.name}</span>
                              <span className="text-xs text-gray-500">
                                {stats.total} Items | {stats.available} Available | {stats.pending} Pending | {stats.na} N/A | {stats.reviewed} Reviewed
                                {stats.issues > 0 && <span className="text-red-600"> | {stats.issues} Issues</span>}
                              </span>
                            </div>
                          </button>

                          {/* Category Documents */}
                          {isExpanded && (
                            <div className="divide-y divide-gray-100">
                              {category.documents.map(doc => (
                                <div key={doc.id} className="p-4 hover:bg-gray-50 transition-colors">
                                  {/* Desktop View */}
                                  <div className="hidden lg:grid grid-cols-12 gap-3 items-start">
                                    <div className="col-span-1 text-xs text-gray-400">{doc.no}</div>
                                    <div className="col-span-3 text-xs text-gray-900">{doc.name}</div>
                                    <div className="col-span-2">
                                      <DocumentStatusBadge status={doc.status} />
                                    </div>
                                    <div className="col-span-2">
                                      {doc.linkedFileName ? (
                                        <div className="text-xs">
                                          <div className="flex items-center gap-1 mb-0.5">
                                            <FileSourceBadge source={doc.fileSourceType!} />
                                          </div>
                                          <div className="text-gray-600 truncate">{doc.linkedFileName}</div>
                                        </div>
                                      ) : doc.status === 'Pending' ? (
                                        <span className="text-xs text-yellow-600">Pending</span>
                                      ) : doc.status === 'Not Applicable' ? (
                                        <span className="text-xs text-gray-500">N/A</span>
                                      ) : (
                                        <span className="text-xs text-gray-400">—</span>
                                      )}
                                    </div>
                                    <div className="col-span-2">
                                      <ReviewStatusBadge status={doc.reviewStatus} />
                                      {doc.reviewer && <div className="text-[10px] text-gray-400 mt-0.5">{doc.reviewer}</div>}
                                    </div>
                                    <div className="col-span-1">
                                      <RedFlagBadge level={doc.redFlag} />
                                    </div>
                                    <div className="col-span-1 flex items-center gap-1 relative">
                                      {doc.linkedFileName ? (
                                        <button
                                          onClick={() => window.open(doc.linkedFileUrl, '_blank')}
                                          className="p-1 hover:bg-gray-200 rounded transition-colors"
                                          title="Open file"
                                        >
                                          <Eye size={14} className="text-gray-600" />
                                        </button>
                                      ) : (
                                        <button
                                          onClick={() => openLinkFileModal(doc)}
                                          className="p-1 hover:bg-gray-200 rounded transition-colors"
                                          title="Link file"
                                        >
                                          <Link2 size={14} className="text-gray-600" />
                                        </button>
                                      )}
                                      <div className="relative" data-menu-id={doc.id}>
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setOpenMenuDocId(openMenuDocId === doc.id ? null : doc.id);
                                          }}
                                          className={`p-1 rounded transition-colors ${
                                            openMenuDocId === doc.id
                                              ? 'bg-purple-100 text-purple-700'
                                              : 'hover:bg-gray-200 text-gray-600'
                                          }`}
                                          title="More actions"
                                        >
                                          <MoreVertical size={14} />
                                        </button>
                                        {openMenuDocId === doc.id && (
                                          <div className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50 w-48">
                                            <button
                                              onClick={() => {
                                                setSelectedDocument(doc);
                                                setDrawerTab('details');
                                                setIsEditMode(false);
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <Eye size={12} />
                                              View Details
                                            </button>
                                            <button
                                              onClick={() => {
                                                setSelectedDocument(doc);
                                                setIsEditMode(true);
                                                setDrawerTab('details');
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <Edit2 size={12} />
                                              Edit Item
                                            </button>
                                            <button
                                              onClick={() => {
                                                openLinkFileModal(doc);
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <Link2 size={12} />
                                              {doc.linkedFileName ? 'Replace Link' : 'Link Existing File'}
                                            </button>
                                            <button
                                              onClick={() => {
                                                setSelectedDocument(doc);
                                                setDrawerTab('notes');
                                                setShowAddNote(true);
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <StickyNote size={12} />
                                              Add Note
                                            </button>
                                            <button
                                              onClick={() => {
                                                setFounderClarificationModal({ docId: doc.id, docName: doc.name });
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <Plus size={12} />
                                              Add Follow-up
                                            </button>
                                            <button
                                              onClick={() => {
                                                setCreateTaskModal({ docId: doc.id, docName: doc.name });
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <Plus size={12} />
                                              Create Task
                                            </button>
                                            <button
                                              onClick={() => {
                                                setFlagIssueModal({ docId: doc.id, docName: doc.name });
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <Flag size={12} />
                                              Flag Issue
                                            </button>
                                            <button
                                              onClick={() => {
                                                setMarkClearedModal({
                                                  docId: doc.id,
                                                  docName: doc.name,
                                                  hasIssue: doc.reviewStatus === 'Issue Found'
                                                });
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <CheckCircle size={12} />
                                              Mark Cleared
                                            </button>
                                            <button
                                              onClick={() => {
                                                setMarkNAModal({
                                                  docId: doc.id,
                                                  docName: doc.name,
                                                  category: doc.category,
                                                  currentStatus: doc.status,
                                                  isEdit: doc.status === 'Not Applicable',
                                                  existingReason: doc.naReason
                                                });
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <FileX size={12} />
                                              {doc.status === 'Not Applicable' ? 'Edit N/A Reason' : 'Mark N/A'}
                                            </button>
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  </div>

                                  {/* Mobile View */}
                                  <div className="lg:hidden">
                                    <div className="flex items-start justify-between mb-2">
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                          <span className="text-xs text-gray-400">#{doc.no}</span>
                                          <span className="text-xs font-medium text-gray-900">{doc.name}</span>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-2">
                                          <DocumentStatusBadge status={doc.status} />
                                          <ReviewStatusBadge status={doc.reviewStatus} />
                                          <RedFlagBadge level={doc.redFlag} />
                                        </div>
                                      </div>
                                      <div className="relative" data-menu-id={doc.id}>
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setOpenMenuDocId(openMenuDocId === doc.id ? null : doc.id);
                                          }}
                                          className={`p-1 rounded transition-colors flex-shrink-0 ${
                                            openMenuDocId === doc.id
                                              ? 'bg-purple-100 text-purple-700'
                                              : 'hover:bg-gray-200 text-gray-600'
                                          }`}
                                        >
                                          <MoreVertical size={14} />
                                        </button>
                                        {openMenuDocId === doc.id && (
                                          <div className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50 w-48">
                                            <button
                                              onClick={() => {
                                                setSelectedDocument(doc);
                                                setDrawerTab('details');
                                                setIsEditMode(false);
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <Eye size={12} />
                                              View Details
                                            </button>
                                            <button
                                              onClick={() => {
                                                setSelectedDocument(doc);
                                                setIsEditMode(true);
                                                setDrawerTab('details');
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <Edit2 size={12} />
                                              Edit Item
                                            </button>
                                            <button
                                              onClick={() => {
                                                openLinkFileModal(doc);
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <Link2 size={12} />
                                              {doc.linkedFileName ? 'Replace Link' : 'Link Existing File'}
                                            </button>
                                            <button
                                              onClick={() => {
                                                setSelectedDocument(doc);
                                                setDrawerTab('notes');
                                                setShowAddNote(true);
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <StickyNote size={12} />
                                              Add Note
                                            </button>
                                            <button
                                              onClick={() => {
                                                setFounderClarificationModal({ docId: doc.id, docName: doc.name });
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <Plus size={12} />
                                              Add Follow-up
                                            </button>
                                            <button
                                              onClick={() => {
                                                setCreateTaskModal({ docId: doc.id, docName: doc.name });
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <Plus size={12} />
                                              Create Task
                                            </button>
                                            <button
                                              onClick={() => {
                                                setFlagIssueModal({ docId: doc.id, docName: doc.name });
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <Flag size={12} />
                                              Flag Issue
                                            </button>
                                            <button
                                              onClick={() => {
                                                setMarkClearedModal({
                                                  docId: doc.id,
                                                  docName: doc.name,
                                                  hasIssue: doc.reviewStatus === 'Issue Found'
                                                });
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <CheckCircle size={12} />
                                              Mark Cleared
                                            </button>
                                            <button
                                              onClick={() => {
                                                setMarkNAModal({
                                                  docId: doc.id,
                                                  docName: doc.name,
                                                  category: doc.category,
                                                  currentStatus: doc.status,
                                                  isEdit: doc.status === 'Not Applicable',
                                                  existingReason: doc.naReason
                                                });
                                                setOpenMenuDocId(null);
                                              }}
                                              className="w-full px-3 py-1.5 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                            >
                                              <FileX size={12} />
                                              {doc.status === 'Not Applicable' ? 'Edit N/A Reason' : 'Mark N/A'}
                                            </button>
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                    {doc.linkedFileName && (
                                      <div className="text-xs text-gray-600 flex items-center gap-1 mt-1">
                                        <FileSourceBadge source={doc.fileSourceType!} />
                                        <span className="truncate">{doc.linkedFileName}</span>
                                      </div>
                                    )}
                                  </div>

                                  {/* Notes indicator and preview */}
                                  {doc.notes && doc.notes.length > 0 && !doc.notes.some(n => n.isImportant) && (
                                    <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
                                      <StickyNote size={12} className="text-gray-400" />
                                      <span>{doc.notes.length} Note{doc.notes.length > 1 ? 's' : ''}</span>
                                    </div>
                                  )}
                                  {doc.notes && doc.notes.some(n => n.isImportant) && (
                                    <div className="mt-2 text-xs text-gray-700 bg-yellow-50 px-3 py-2 rounded-lg border-l-2 border-yellow-400 relative">
                                      <div className="flex items-center gap-1 mb-0.5">
                                        <AlertTriangle size={12} className="text-yellow-600" />
                                        <strong>Latest Note:</strong>
                                      </div>
                                      <div className="pr-24">{doc.notes.find(n => n.isImportant)?.content}</div>
                                      {/* Quick Actions */}
                                      <div className="absolute bottom-2 right-2 flex items-center gap-1">
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setInlineNoteDocId(doc.id);
                                            setSelectedDocument(doc);
                                            setDrawerTab('notes');
                                            setShowAddNote(true);
                                          }}
                                          className="p-1 rounded hover:bg-yellow-100 text-gray-500 hover:text-purple-600 transition-colors"
                                          title="Add Note"
                                        >
                                          <PenLine size={14} />
                                        </button>
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setInlineCommentDocId(doc.id);
                                          }}
                                          className="p-1 rounded hover:bg-yellow-100 text-gray-500 hover:text-purple-600 transition-colors"
                                          title="Add Comment"
                                        >
                                          <MessageCircle size={14} />
                                        </button>
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setNextActionMenuDocId(doc.id);
                                          }}
                                          className="p-1 rounded hover:bg-yellow-100 text-gray-500 hover:text-purple-600 transition-colors"
                                          title="Add Next Action"
                                        >
                                          <ArrowRight size={14} />
                                        </button>
                                      </div>
                                    </div>
                                  )}
                                  {doc.status === 'Not Applicable' && doc.naReason && (
                                    <div className="mt-2 text-xs text-gray-700 bg-gray-50 px-3 py-2 rounded-lg relative border-l-2 border-gray-300">
                                      <div className="pr-32 mb-3">
                                        <strong>N/A Reason:</strong> {doc.naReason}
                                      </div>
                                      {/* N/A Metadata */}
                                      <div className="text-[10px] text-gray-500 pr-32 mb-2">
                                        Basis: Founder Confirmation | Reviewed by: {doc.reviewer || 'Amara Diallo'} | {doc.requestedDate || '2026-05-20'}
                                      </div>
                                      {/* Quick Actions */}
                                      <div className="absolute bottom-2 right-2 flex items-center gap-1">
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setInlineNoteDocId(doc.id);
                                            setSelectedDocument(doc);
                                            setDrawerTab('notes');
                                            setShowAddNote(true);
                                          }}
                                          className="p-1 rounded hover:bg-gray-200 text-gray-400 hover:text-purple-600 transition-colors"
                                          title="Add Note"
                                        >
                                          <PenLine size={14} />
                                        </button>
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setInlineCommentDocId(doc.id);
                                          }}
                                          className="p-1 rounded hover:bg-gray-200 text-gray-400 hover:text-purple-600 transition-colors"
                                          title="Add Comment"
                                        >
                                          <MessageCircle size={14} />
                                        </button>
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setNextActionMenuDocId(doc.id);
                                          }}
                                          className="p-1 rounded hover:bg-gray-200 text-gray-400 hover:text-purple-600 transition-colors"
                                          title="Add Next Action"
                                        >
                                          <ArrowRight size={14} />
                                        </button>
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setMarkNAModal({
                                              docId: doc.id,
                                              docName: doc.name,
                                              category: doc.category,
                                              currentStatus: doc.status,
                                              isEdit: true,
                                              existingReason: doc.naReason
                                            });
                                          }}
                                          className="p-1 rounded hover:bg-gray-200 text-gray-400 hover:text-purple-600 transition-colors"
                                          title="Edit N/A Reason"
                                        >
                                          <Edit2 size={14} />
                                        </button>
                                      </div>
                                    </div>
                                  )}

                                  {/* Inline Comment Composer */}
                                  {inlineCommentDocId === doc.id && (
                                    <div className="mt-2 bg-white border border-gray-200 rounded-lg p-3">
                                      <div className="text-xs font-semibold text-gray-700 mb-2">Add Comment</div>
                                      <textarea
                                        placeholder="Add a comment... Use @mention to notify teammates"
                                        rows={2}
                                        className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                                      />
                                      <div className="flex gap-2 mt-2">
                                        <button
                                          onClick={() => setInlineCommentDocId(null)}
                                          className="flex-1 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
                                        >
                                          Cancel
                                        </button>
                                        <button
                                          onClick={() => setInlineCommentDocId(null)}
                                          className="flex-1 px-3 py-1.5 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                                          style={{ background: '#7030A0' }}
                                        >
                                          Post Comment
                                        </button>
                                      </div>
                                    </div>
                                  )}

                                  {/* Next Action Menu */}
                                  {nextActionMenuDocId === doc.id && (
                                    <div className="mt-2 relative next-action-menu-container">
                                      <div
                                        className="absolute left-0 top-0 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50 w-64"
                                        onClick={(e) => e.stopPropagation()}
                                      >
                                        <button
                                          onClick={() => {
                                            setCreateTaskModal({ docId: doc.id, docName: doc.name });
                                            setNextActionMenuDocId(null);
                                          }}
                                          className="w-full px-3 py-2 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                        >
                                          <CheckCircle size={14} />
                                          Create Follow-up Task
                                        </button>
                                        <button
                                          onClick={() => {
                                            setFounderClarificationModal({ docId: doc.id, docName: doc.name });
                                            setNextActionMenuDocId(null);
                                          }}
                                          className="w-full px-3 py-2 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                        >
                                          <MessageSquare size={14} />
                                          Request Founder Clarification
                                        </button>
                                        <button
                                          onClick={() => {
                                            setAssignReviewModal({ docId: doc.id, docName: doc.name });
                                            setNextActionMenuDocId(null);
                                          }}
                                          className="w-full px-3 py-2 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                        >
                                          <UserPlus size={14} />
                                          Assign Review to Team Member
                                        </button>
                                        <button
                                          onClick={() => {
                                            setSetReminderModal({ docId: doc.id, docName: doc.name });
                                            setNextActionMenuDocId(null);
                                          }}
                                          className="w-full px-3 py-2 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                        >
                                          <Bell size={14} />
                                          Set Reminder
                                        </button>
                                        <button
                                          onClick={() => {
                                            setFlagIssueModal({ docId: doc.id, docName: doc.name });
                                            setNextActionMenuDocId(null);
                                          }}
                                          className="w-full px-3 py-2 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                        >
                                          <Flag size={14} />
                                          Flag / Escalate as Issue
                                        </button>
                                        <button
                                          onClick={() => {
                                            setMarkMemoModal({ docId: doc.id, docName: doc.name });
                                            setNextActionMenuDocId(null);
                                          }}
                                          className="w-full px-3 py-2 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                        >
                                          <BookmarkPlus size={14} />
                                          Mark for Investment Memo
                                        </button>
                                        {doc.status === 'Not Applicable' && (
                                          <button
                                            onClick={() => {
                                              setReopenRequirementModal({ docId: doc.id, docName: doc.name });
                                              setNextActionMenuDocId(null);
                                            }}
                                            className="w-full px-3 py-2 text-xs text-left text-gray-700 hover:bg-gray-50 flex items-center gap-2 border-t border-gray-100"
                                          >
                                            <AlertCircle size={14} />
                                            Reopen Requirement
                                          </button>
                                        )}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'qa' && (
                <div className="max-w-6xl">
                  <QATabContent
                    expandedCategories={expandedQACategories}
                    onToggleCategory={(category) => {
                      setExpandedQACategories(prev => ({ ...prev, [category]: !prev[category] }));
                    }}
                    onAddQuestion={(category, subSection) => {
                      setAddQuestionModal({ category, subSection });
                    }}
                    onViewQuestion={(question) => {
                      setSelectedQuestion(question);
                      setQuestionDrawerTab('details');
                    }}
                    onToggleQuestionMenu={(questionId) => {
                      setOpenQuestionMenuId(openQuestionMenuId === questionId ? null : questionId);
                    }}
                    openQuestionMenuId={openQuestionMenuId}
                  />
                </div>
              )}

              {activeTab === 'timeline' && (
                <div className="max-w-4xl">
                  {/* DD Summary Card */}
                  <div className="bg-purple-50 border border-purple-100 rounded-xl p-4 mb-6">
                    <h3 className="text-sm font-semibold text-gray-800 mb-3">DD Summary</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div>
                        <div className="text-[10px] text-gray-500 mb-0.5">DD Start Date</div>
                        <div className="text-xs font-semibold text-gray-900">{getDDStartDate()}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-500 mb-0.5">Days in DD</div>
                        <div className="text-xs font-semibold text-gray-900">{getDaysInDD()} days</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-500 mb-0.5">Current DD Step</div>
                        <div className="text-xs font-semibold text-gray-900 truncate">{getCurrentStep()}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-500 mb-0.5">Last Founder Response</div>
                        <div className="text-xs font-semibold text-gray-900">{getLastFounderResponse()}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-500 mb-0.5">Target IC Date</div>
                        <div className="text-xs font-semibold text-gray-900">{activeDD?.targetICDate || 'TBD'}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-500 mb-0.5">Current Status</div>
                        <DDStatusBadge status={(activeDD?.ddStatus as DDStatus) || 'On Track'} />
                      </div>
                    </div>
                  </div>

                  {/* Timeline Actions */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                      style={{ background: '#7030A0' }}>
                      + Add Milestone
                    </button>
                    <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                      Add Follow-up
                    </button>
                    <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                      Attach Document
                    </button>
                    <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                      Link Q&A Item
                    </button>
                    <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                      Create Task
                    </button>
                    <button className="px-3 py-1.5 rounded-lg text-xs font-medium hover:opacity-90 transition-opacity text-white"
                      style={{ background: '#005128' }}>
                      Start Drafting IC Memo
                    </button>
                  </div>

                  {/* Timeline */}
                  <div className="space-y-4">
                    {milestones.map((milestone, index) => (
                      <div key={milestone.id} className="flex gap-4">
                        {/* Left: Icon and Line */}
                        <div className="flex flex-col items-center">
                          <div className="flex-shrink-0">
                            <MilestoneStatusIcon status={milestone.status} />
                          </div>
                          {index < milestones.length - 1 && (
                            <div
                              className="w-0.5 flex-1 my-1"
                              style={{
                                background: milestone.status === 'Completed' ? '#10B981' : '#E5E7EB',
                                minHeight: '32px',
                              }}
                            />
                          )}
                        </div>

                        {/* Right: Content */}
                        <div className="flex-1 pb-6">
                          <div className="flex items-start justify-between mb-1">
                            <h4 className="text-sm font-semibold text-gray-900">{milestone.name}</h4>
                            {milestone.date && (
                              <span className="text-xs text-gray-500 ml-4 flex-shrink-0">{milestone.date}</span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs text-gray-500">Owner: {milestone.owner}</span>
                          </div>
                          {milestone.note && (
                            <p className="text-xs text-gray-600 mb-2">{milestone.note}</p>
                          )}
                          {milestone.status === 'Waiting on Founder' && (
                            <div className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-yellow-50 text-yellow-700 text-xs font-medium">
                              <Clock size={12} />
                              Waiting on founder response
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Document Detail Drawer */}
      {selectedDocument && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => {
            setSelectedDocument(null);
            setIsEditMode(false);
            setDrawerTab('details');
            setShowAddNote(false);
          }} />
          <div className="absolute right-0 top-0 bottom-0 w-full md:w-[520px] bg-white shadow-2xl flex flex-col">
            {/* Drawer Header */}
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 pr-4">
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">{selectedDocument.name}</h3>
                  <p className="text-xs text-gray-500">{selectedDocument.category}</p>
                </div>
                <button
                  onClick={() => {
                    setSelectedDocument(null);
                    setIsEditMode(false);
                    setDrawerTab('details');
                    setShowAddNote(false);
                  }}
                  className="p-1 hover:bg-gray-100 rounded transition-colors flex-shrink-0"
                >
                  <X size={18} className="text-gray-500" />
                </button>
              </div>

              {/* Status Badges */}
              <div className="flex flex-wrap gap-2 mb-3">
                <DocumentStatusBadge status={selectedDocument.status} />
                <ReviewStatusBadge status={selectedDocument.reviewStatus} />
                <RedFlagBadge level={selectedDocument.redFlag} />
                {selectedDocument.isICBlocker && (
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium bg-red-600 text-white">
                    <AlertTriangle size={10} />
                    IC Blocker
                  </span>
                )}
              </div>

              {/* Tab Navigation */}
              {!isEditMode && (
                <div className="flex gap-1 border-b border-gray-100 -mb-px">
                  {[
                    { key: 'details' as const, label: 'Details', icon: <FileText size={12} /> },
                    { key: 'notes' as const, label: 'Notes & Follow-ups', icon: <StickyNote size={12} /> },
                    { key: 'activity' as const, label: 'Activity Log', icon: <History size={12} /> },
                  ].map(tab => (
                    <button
                      key={tab.key}
                      onClick={() => setDrawerTab(tab.key)}
                      className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium transition-colors border-b-2 ${
                        drawerTab === tab.key
                          ? 'border-purple-600 text-purple-700'
                          : 'border-transparent text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {tab.icon}
                      {tab.label}
                    </button>
                  ))}
                </div>
              )}
              {isEditMode && (
                <div className="flex items-center gap-2 text-xs font-medium text-purple-700">
                  <Edit2 size={12} />
                  Edit Item
                </div>
              )}
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-auto p-6">
              {/* Details Tab */}
              {!isEditMode && drawerTab === 'details' && (
                <div className="space-y-4">
                  {/* Document Information */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-2">Document Information</div>
                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Required document:</span>
                        <span className="text-gray-900 font-medium text-right max-w-[280px]">{selectedDocument.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Category:</span>
                        <span className="text-gray-900">{selectedDocument.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Document status:</span>
                        <DocumentStatusBadge status={selectedDocument.status} />
                      </div>
                      {selectedDocument.linkedFileName && (
                        <>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Linked file name:</span>
                            <span className="text-gray-900">{selectedDocument.linkedFileName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Source type:</span>
                            <FileSourceBadge source={selectedDocument.fileSourceType!} />
                          </div>
                          <div className="col-span-2 pt-2">
                            <div className="text-[10px] text-gray-400 mb-1">External file link:</div>
                            <div className="text-xs text-gray-600 bg-gray-50 px-2 py-1.5 rounded font-mono break-all">
                              {selectedDocument.linkedFileUrl}
                            </div>
                          </div>
                          <div className="pt-2">
                            <button
                              onClick={() => window.open(selectedDocument.linkedFileUrl, '_blank')}
                              className="w-full px-3 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                            >
                              <ExternalLink size={14} />
                              Open Linked File
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Review Information */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-2">Review Information</div>
                    <div className="space-y-1.5 text-xs">
                      {selectedDocument.reviewer && (
                        <div className="flex justify-between">
                          <span className="text-gray-500">Reviewer:</span>
                          <span className="text-gray-900">{selectedDocument.reviewer}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-gray-500">Review status:</span>
                        <ReviewStatusBadge status={selectedDocument.reviewStatus} />
                      </div>
                      {selectedDocument.requestedDate && (
                        <div className="flex justify-between">
                          <span className="text-gray-500">Requested date:</span>
                          <span className="text-gray-900">{selectedDocument.requestedDate}</span>
                        </div>
                      )}
                      {selectedDocument.receivedDate && (
                        <div className="flex justify-between">
                          <span className="text-gray-500">Received / linked date:</span>
                          <span className="text-gray-900">{selectedDocument.receivedDate}</span>
                        </div>
                      )}
                      {selectedDocument.lastReviewedDate && (
                        <div className="flex justify-between">
                          <span className="text-gray-500">Last reviewed date:</span>
                          <span className="text-gray-900">{selectedDocument.lastReviewedDate}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-gray-500">Red flag level:</span>
                        <RedFlagBadge level={selectedDocument.redFlag} />
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">IC Blocker:</span>
                        <span className="text-gray-900">{selectedDocument.isICBlocker ? 'Yes' : 'No'}</span>
                      </div>
                    </div>
                  </div>

                  {/* N/A Information */}
                  {selectedDocument.status === 'Not Applicable' && selectedDocument.naReason && (
                    <div>
                      <div className="text-xs font-semibold text-gray-700 mb-2">N/A Information</div>
                      <div className="text-xs text-gray-700 bg-gray-50 px-3 py-2 rounded-lg">
                        <strong>N/A Reason:</strong> {selectedDocument.naReason}
                      </div>
                    </div>
                  )}

                  {/* Issue Information */}
                  {selectedDocument.reviewStatus === 'Issue Found' && (
                    <div>
                      <div className="text-xs font-semibold text-gray-700 mb-2">Issue Information</div>
                      <div className="space-y-2 text-xs">
                        {selectedDocument.issueSummary && (
                          <div>
                            <div className="text-gray-500 mb-0.5">Issue summary:</div>
                            <div className="text-gray-900 bg-red-50 px-3 py-2 rounded-lg">{selectedDocument.issueSummary}</div>
                          </div>
                        )}
                        {selectedDocument.issueImpact && (
                          <div>
                            <div className="text-gray-500 mb-0.5">Impact:</div>
                            <div className="text-gray-900 bg-red-50 px-3 py-2 rounded-lg">{selectedDocument.issueImpact}</div>
                          </div>
                        )}
                        {selectedDocument.clarificationRequired && (
                          <div>
                            <div className="text-gray-500 mb-0.5">Required clarification:</div>
                            <div className="text-gray-900 bg-yellow-50 px-3 py-2 rounded-lg">{selectedDocument.clarificationRequired}</div>
                          </div>
                        )}
                        {selectedDocument.relatedTask && (
                          <div>
                            <div className="text-gray-500 mb-0.5">Related task:</div>
                            <div className="text-gray-900 bg-blue-50 px-3 py-2 rounded-lg font-mono">{selectedDocument.relatedTask}</div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Notes & Follow-ups Tab */}
              {!isEditMode && drawerTab === 'notes' && (
                <div className="space-y-4">
                  {/* Add Note/Follow-up Buttons */}
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setShowAddNote(!showAddNote)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity flex items-center gap-1"
                      style={{ background: '#7030A0' }}
                    >
                      <PenLine size={12} />
                      Add Note
                    </button>
                    <button
                      onClick={() => setInlineCommentDocId(selectedDocument.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center gap-1"
                    >
                      <MessageCircle size={12} />
                      Add Comment
                    </button>
                    <button
                      onClick={() => setFounderClarificationModal({ docId: selectedDocument.id, docName: selectedDocument.name })}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center gap-1"
                    >
                      <Plus size={12} />
                      Add Follow-up
                    </button>
                    <button
                      onClick={() => setCreateTaskModal({ docId: selectedDocument.id, docName: selectedDocument.name })}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center gap-1"
                    >
                      <CheckCircle size={12} />
                      Create Task
                    </button>
                  </div>

                  {/* Add Note Form */}
                  {showAddNote && (
                    <div className="bg-gray-50 rounded-lg p-4 space-y-3 border border-gray-200">
                      <div className="text-xs font-semibold text-gray-700">Add New Note</div>
                      <div>
                        <label className="block text-[10px] font-medium text-gray-600 mb-1">Note Type</label>
                        <select className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                          <option>Internal Review Note</option>
                          <option>Founder Clarification Needed</option>
                          <option>Follow-up Sent</option>
                          <option>Founder Response</option>
                          <option>Issue Identified</option>
                          <option>Resolution Note</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-gray-600 mb-1">Note Content</label>
                        <textarea
                          className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                          rows={3}
                          placeholder="Enter your note..."
                        />
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input type="checkbox" className="rounded" />
                          <span className="text-gray-600">Mark as important</span>
                        </label>
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input type="checkbox" className="rounded" />
                          <span className="text-gray-600">Link to task</span>
                        </label>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setShowAddNote(false)}
                          className="flex-1 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => setShowAddNote(false)}
                          className="flex-1 px-3 py-1.5 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                          style={{ background: '#7030A0' }}
                        >
                          Save Note
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Notes List */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-2">Notes</div>
                    {selectedDocument.notes && selectedDocument.notes.length > 0 ? (
                      <div className="space-y-3">
                        {selectedDocument.notes.map(note => (
                          <div
                            key={note.id}
                            className={`rounded-lg p-3 border ${
                              note.isImportant
                                ? 'bg-yellow-50 border-yellow-200'
                                : 'bg-white border-gray-200'
                            }`}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <span
                                  className="px-2 py-0.5 rounded text-[10px] font-medium"
                                  style={{
                                    background: note.type === 'Issue Identified' ? '#FEE2E2' :
                                              note.type === 'Follow-up Sent' ? '#DBEAFE' :
                                              note.type === 'Founder Response' ? '#D1FAE5' :
                                              '#F3F4F6',
                                    color: note.type === 'Issue Identified' ? '#991B1B' :
                                           note.type === 'Follow-up Sent' ? '#1E40AF' :
                                           note.type === 'Founder Response' ? '#065F46' :
                                           '#6B7280',
                                  }}
                                >
                                  {note.type}
                                </span>
                                {note.isImportant && (
                                  <AlertTriangle size={12} className="text-yellow-600" />
                                )}
                              </div>
                              <div className="flex gap-1">
                                <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                                  <Edit2 size={12} className="text-gray-400" />
                                </button>
                                <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                                  <X size={12} className="text-gray-400" />
                                </button>
                              </div>
                            </div>
                            <div className="text-xs text-gray-900 mb-2">{note.content}</div>
                            <div className="flex items-center justify-between text-[10px] text-gray-500">
                              <div className="flex items-center gap-2">
                                <span>{note.author}</span>
                                <span>•</span>
                                <span>{note.date} at {note.time}</span>
                              </div>
                              {note.linkedTask && (
                                <span className="text-purple-600 font-medium">{note.linkedTask}</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-xs text-gray-400">
                        No notes yet. Click "Add Note" to get started.
                      </div>
                    )}
                  </div>

                  {/* Comments Section */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-2">Team Comments</div>
                    {/* Inline Comment Composer in Drawer */}
                    {inlineCommentDocId === selectedDocument.id && (
                      <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-3">
                        <div className="text-xs font-medium text-gray-700 mb-2">Add Comment</div>
                        <textarea
                          placeholder="Add a comment... Use @mention to notify teammates"
                          rows={2}
                          className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none mb-2"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={() => setInlineCommentDocId(null)}
                            className="flex-1 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => setInlineCommentDocId(null)}
                            className="flex-1 px-3 py-1.5 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                            style={{ background: '#7030A0' }}
                          >
                            Post Comment
                          </button>
                        </div>
                      </div>
                    )}
                    {/* Example comments */}
                    <div className="space-y-2">
                      <div className="bg-white border border-gray-200 rounded-lg p-3">
                        <div className="text-xs text-gray-900 mb-1">Please verify this with legal counsel before proceeding.</div>
                        <div className="text-[10px] text-gray-500">James Okonkwo • 2026-05-28 at 14:20</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Activity Log Tab */}
              {!isEditMode && drawerTab === 'activity' && (
                <div className="space-y-3">
                  {selectedDocument.activities && selectedDocument.activities.length > 0 ? (
                    selectedDocument.activities.map((activity, idx) => (
                      <div key={activity.id} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div
                            className="w-2 h-2 rounded-full mt-1.5"
                            style={{
                              background: activity.type === 'Request created' ? '#7030A0' :
                                         activity.type === 'Issue flagged' ? '#EF4444' :
                                         activity.type === 'Item cleared' ? '#10B981' :
                                         '#9CA3AF',
                            }}
                          />
                          {idx < selectedDocument.activities!.length - 1 && (
                            <div className="w-px flex-1 bg-gray-200 my-1" style={{ minHeight: '20px' }} />
                          )}
                        </div>
                        <div className="flex-1 pb-2">
                          <div className="text-xs text-gray-900 font-medium mb-0.5">{activity.action}</div>
                          <div className="text-[10px] text-gray-500">
                            {activity.date} at {activity.time} — {activity.user}
                          </div>
                          {activity.previousValue && activity.updatedValue && (
                            <div className="text-[10px] text-gray-600 mt-1">
                              <span className="text-red-600">{activity.previousValue}</span>
                              {' → '}
                              <span className="text-green-600">{activity.updatedValue}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-xs text-gray-400">
                      No activity recorded yet.
                    </div>
                  )}
                </div>
              )}

              {/* Edit Mode */}
              {isEditMode && (
                <div className="space-y-4">
                  {/* A. Requirement Information */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-2">A. Requirement Information</div>
                    <div className="space-y-2">
                      <div>
                        <label className="block text-[10px] font-medium text-gray-600 mb-1">Required document name</label>
                        <input
                          type="text"
                          defaultValue={selectedDocument.name}
                          className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-gray-600 mb-1">DD category</label>
                        <select
                          defaultValue={selectedDocument.category}
                          className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                        >
                          <option>A. Legal Due Diligence</option>
                          <option>B. Financial DD</option>
                          <option>C. Commercial DD</option>
                          <option>D. Team Assessment</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-gray-600 mb-1">Item number</label>
                        <input
                          type="number"
                          defaultValue={selectedDocument.no}
                          className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                        />
                      </div>
                    </div>
                  </div>

                  {/* B. Document Availability */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-2">B. Document Availability</div>
                    <div className="space-y-2">
                      <div>
                        <label className="block text-[10px] font-medium text-gray-600 mb-1">Document status</label>
                        <select
                          defaultValue={selectedDocument.status}
                          className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                        >
                          <option>Not Requested</option>
                          <option>Requested</option>
                          <option>Available in Data Room</option>
                          <option>Pending</option>
                          <option>Not Applicable</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-gray-600 mb-1">Source type</label>
                        <select
                          defaultValue={selectedDocument.fileSourceType || 'SharePoint'}
                          className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                        >
                          <option>SharePoint</option>
                          <option>OneDrive</option>
                          <option>Google Drive</option>
                          <option>Dropbox</option>
                          <option>Other Data Room</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-gray-600 mb-1">Linked file name</label>
                        <input
                          type="text"
                          defaultValue={selectedDocument.linkedFileName || ''}
                          placeholder="e.g., Cap_Table_v4.xlsx"
                          className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-gray-600 mb-1">Paste external file link</label>
                        <input
                          type="text"
                          defaultValue={selectedDocument.linkedFileUrl || ''}
                          placeholder="https://..."
                          className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 font-mono"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-medium text-gray-600 mb-1">Requested date</label>
                          <input
                            type="date"
                            defaultValue={selectedDocument.requestedDate || ''}
                            className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-medium text-gray-600 mb-1">Received / linked date</label>
                          <input
                            type="date"
                            defaultValue={selectedDocument.receivedDate || ''}
                            className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                          />
                        </div>
                      </div>
                      {selectedDocument.status === 'Not Applicable' && (
                        <div>
                          <label className="block text-[10px] font-medium text-gray-600 mb-1">N/A reason</label>
                          <textarea
                            defaultValue={selectedDocument.naReason || ''}
                            rows={2}
                            className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* C. Review Status */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-2">C. Review Status</div>
                    <div className="space-y-2">
                      <div>
                        <label className="block text-[10px] font-medium text-gray-600 mb-1">Reviewer</label>
                        <select
                          defaultValue={selectedDocument.reviewer || ''}
                          className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                        >
                          <option value="">Select reviewer</option>
                          <option>Amara Diallo</option>
                          <option>James Okonkwo</option>
                          <option>Fatima Sy</option>
                          <option>Kwame Asante</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-gray-600 mb-1">Review status</label>
                        <select
                          defaultValue={selectedDocument.reviewStatus}
                          className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                        >
                          <option>Not Reviewed</option>
                          <option>Under Review</option>
                          <option>Reviewed</option>
                          <option>Issue Found</option>
                          <option>Cleared</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-gray-600 mb-1">Review note</label>
                        <textarea
                          defaultValue={selectedDocument.reviewNotes || ''}
                          rows={2}
                          className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-gray-600 mb-1">Last reviewed date</label>
                        <input
                          type="date"
                          defaultValue={selectedDocument.lastReviewedDate || ''}
                          className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                        />
                      </div>
                    </div>
                  </div>

                  {/* D. Risk / Issue Flagging */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-2">D. Risk / Issue Flagging</div>
                    <div className="space-y-2">
                      <div>
                        <label className="block text-[10px] font-medium text-gray-600 mb-1">Red flag level</label>
                        <select
                          defaultValue={selectedDocument.redFlag}
                          className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                        >
                          <option>None</option>
                          <option>Low</option>
                          <option>Medium</option>
                          <option>High</option>
                          <option>IC Blocker</option>
                        </select>
                      </div>
                      {selectedDocument.reviewStatus === 'Issue Found' && (
                        <>
                          <div>
                            <label className="block text-[10px] font-medium text-gray-600 mb-1">Issue summary</label>
                            <textarea
                              defaultValue={selectedDocument.issueSummary || ''}
                              rows={2}
                              className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-medium text-gray-600 mb-1">Impact</label>
                            <textarea
                              defaultValue={selectedDocument.issueImpact || ''}
                              rows={2}
                              className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-medium text-gray-600 mb-1">Clarification required</label>
                            <textarea
                              defaultValue={selectedDocument.clarificationRequired || ''}
                              rows={2}
                              className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                            />
                          </div>
                        </>
                      )}
                      <div>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            defaultChecked={selectedDocument.isICBlocker}
                            className="rounded"
                          />
                          <span className="text-xs text-gray-700">Mark as IC Blocker</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* E. Follow-up and Task */}
                  <div>
                    <div className="text-xs font-semibold text-gray-700 mb-2">E. Follow-up and Task</div>
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-medium text-gray-600 mb-1">Follow-up due date</label>
                          <input
                            type="date"
                            defaultValue={selectedDocument.followUpDueDate || ''}
                            className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-medium text-gray-600 mb-1">Follow-up owner</label>
                          <select
                            defaultValue={selectedDocument.followUpOwner || ''}
                            className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                          >
                            <option value="">Select owner</option>
                            <option>Amara Diallo</option>
                            <option>James Okonkwo</option>
                            <option>Fatima Sy</option>
                            <option>Kwame Asante</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="rounded" />
                          <span className="text-xs text-gray-700">Create linked task</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Drawer Actions */}
            <div className="px-6 py-4 border-t border-gray-200 space-y-2">
              {!isEditMode ? (
                <>
                  <button
                    onClick={() => setIsEditMode(true)}
                    className="w-full px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                    style={{ background: '#7030A0' }}
                  >
                    <Edit2 size={14} />
                    Edit Item
                  </button>
                  <button
                    onClick={() => {
                      openLinkFileModal(selectedDocument);
                      setSelectedDocument(null);
                    }}
                    className="w-full px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <Link2 size={14} />
                    {selectedDocument.linkedFileName ? 'Replace Link' : 'Link Existing File'}
                  </button>
                  {selectedDocument.linkedFileName && (
                    <button
                      onClick={() => window.open(selectedDocument.linkedFileUrl, '_blank')}
                      className="w-full px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                    >
                      <ExternalLink size={14} />
                      Open Linked File
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setDrawerTab('notes');
                      setShowAddNote(true);
                    }}
                    className="w-full px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <StickyNote size={14} />
                    Add Note
                  </button>
                  <button
                    onClick={() => setCreateTaskModal({ docId: selectedDocument.id, docName: selectedDocument.name })}
                    className="w-full px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <Plus size={14} />
                    Create Follow-up Task
                  </button>
                  <button
                    onClick={() => setFlagIssueModal({ docId: selectedDocument.id, docName: selectedDocument.name })}
                    className="w-full px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <Flag size={14} />
                    Flag Issue
                  </button>
                  <button
                    onClick={() => setMarkMemoModal({ docId: selectedDocument.id, docName: selectedDocument.name })}
                    className="w-full px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                    style={{ background: '#005128' }}
                  >
                    <BookmarkPlus size={14} />
                    Add to Investment Memo
                  </button>
                  <button
                    onClick={() => setMarkClearedModal({
                      docId: selectedDocument.id,
                      docName: selectedDocument.name,
                      hasIssue: selectedDocument.reviewStatus === 'Issue Found'
                    })}
                    className="w-full px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={14} />
                    Mark Cleared
                  </button>
                  {selectedDocument.status !== 'Not Applicable' ? (
                    <button
                      onClick={() => setMarkNAModal({
                        docId: selectedDocument.id,
                        docName: selectedDocument.name,
                        category: selectedDocument.category,
                        currentStatus: selectedDocument.status,
                        isEdit: false
                      })}
                      className="w-full px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                    >
                      <FileX size={14} />
                      Mark N/A
                    </button>
                  ) : (
                    <button
                      onClick={() => setReopenRequirementModal({
                        docId: selectedDocument.id,
                        docName: selectedDocument.name
                      })}
                      className="w-full px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                      style={{ background: '#F59E0B' }}
                    >
                      <AlertCircle size={14} />
                      Reopen Requirement
                    </button>
                  )}
                </>
              ) : (
                <>
                  <button
                    onClick={() => setIsEditMode(false)}
                    className="w-full px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                    style={{ background: '#7030A0' }}
                  >
                    <CheckCircle size={14} />
                    Save Changes
                  </button>
                  <button
                    onClick={() => setIsEditMode(false)}
                    className="w-full px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <X size={14} />
                    Cancel
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Create Task Modal */}
      {createTaskModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setCreateTaskModal(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-auto">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between sticky top-0 bg-white z-10">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Create Follow-up Task</h3>
                <p className="text-xs text-gray-500">{createTaskModal.docName}</p>
              </div>
              <button onClick={() => setCreateTaskModal(null)} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Task Title</label>
                <input type="text" placeholder="E.g., Verify IP assignment agreements" className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Task Type</label>
                <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                  <option>Request missing document</option>
                  <option>Request updated document</option>
                  <option>Request founder clarification</option>
                  <option>Internal review follow-up</option>
                  <option>Legal review</option>
                  <option>Financial review</option>
                  <option>IC preparation item</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Owner</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Amara Diallo</option>
                    <option>James Okonkwo</option>
                    <option>Fatima Sy</option>
                    <option>Kwame Asante</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Due Date</label>
                  <input type="date" className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Priority</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Urgent</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Status</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Not Started</option>
                    <option>In Progress</option>
                    <option>Waiting on Founder</option>
                    <option>Waiting on Partner</option>
                    <option>Blocked</option>
                    <option>Completed</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Task Description / Notes</label>
                <textarea rows={3} placeholder="Describe what needs to be done..." className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none" />
              </div>
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-xs text-gray-700">Set reminder notification</span>
                </label>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button onClick={() => setCreateTaskModal(null)} className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={() => setCreateTaskModal(null)} className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity" style={{ background: '#7030A0' }}>Create Task</button>
            </div>
          </div>
        </div>
      )}

      {/* Founder Clarification Modal */}
      {founderClarificationModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setFounderClarificationModal(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Request Founder Clarification</h3>
                <p className="text-xs text-gray-500">{founderClarificationModal.docName}</p>
              </div>
              <button onClick={() => setFounderClarificationModal(null)} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Request Subject</label>
                <input type="text" placeholder="E.g., Cap table phantom shares clarification" className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Question / Clarification Requested</label>
                <textarea rows={4} placeholder="Please provide the latest fully diluted cap table and confirm..." className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Requested From</label>
                  <input type="text" defaultValue="Founder" className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Owner</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Amara Diallo</option>
                    <option>James Okonkwo</option>
                    <option>Fatima Sy</option>
                    <option>Kwame Asante</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Due Date</label>
                <input type="date" className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20" />
              </div>
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-xs text-gray-700">Create follow-up task</span>
                </label>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button onClick={() => setFounderClarificationModal(null)} className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={() => setFounderClarificationModal(null)} className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity" style={{ background: '#7030A0' }}>Save Request</button>
            </div>
          </div>
        </div>
      )}

      {/* Assign Review Modal */}
      {assignReviewModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setAssignReviewModal(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Assign Review to Team Member</h3>
                <p className="text-xs text-gray-500">{assignReviewModal.docName}</p>
              </div>
              <button onClick={() => setAssignReviewModal(null)} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Assigned Reviewer</label>
                <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                  <option>Amara Diallo</option>
                  <option>James Okonkwo</option>
                  <option>Fatima Sy</option>
                  <option>Kwame Asante</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Review Scope / Instruction</label>
                <textarea rows={3} placeholder="E.g., Please verify all IP assignment clauses..." className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Due Date</label>
                  <input type="date" className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Priority</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Urgent</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-xs text-gray-700">Notify assignee</span>
                </label>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button onClick={() => setAssignReviewModal(null)} className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={() => setAssignReviewModal(null)} className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity" style={{ background: '#7030A0' }}>Assign Review</button>
            </div>
          </div>
        </div>
      )}

      {/* Set Reminder Modal */}
      {setReminderModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setSetReminderModal(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Set Reminder</h3>
                <p className="text-xs text-gray-500">{setReminderModal.docName}</p>
              </div>
              <button onClick={() => setSetReminderModal(null)} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Reminder Date</label>
                  <input type="date" className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Reminder Time</label>
                  <input type="time" className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Reminder Reason</label>
                <input type="text" placeholder="E.g., Follow up on founder response" className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20" />
              </div>
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-xs text-gray-700">Notify owner</span>
                </label>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button onClick={() => setSetReminderModal(null)} className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={() => setSetReminderModal(null)} className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity" style={{ background: '#7030A0' }}>Set Reminder</button>
            </div>
          </div>
        </div>
      )}

      {/* Flag Issue Modal */}
      {flagIssueModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setFlagIssueModal(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-auto">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between sticky top-0 bg-white z-10">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Flag / Escalate as Issue</h3>
                <p className="text-xs text-gray-500">{flagIssueModal.docName}</p>
              </div>
              <button onClick={() => setFlagIssueModal(null)} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Issue Title</label>
                <input type="text" placeholder="E.g., Cap table discrepancy - phantom shares" className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Issue Summary</label>
                <textarea rows={2} placeholder="Describe the issue identified..." className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Risk Category</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Legal</option>
                    <option>Financial</option>
                    <option>Commercial</option>
                    <option>Team</option>
                    <option>Product / Technology</option>
                    <option>Compliance / Regulatory</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Severity</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>IC Blocker</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Impact</label>
                <textarea rows={2} placeholder="Describe the potential impact..." className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Founder Clarification Required</label>
                <textarea rows={2} placeholder="What clarification is needed from the founder?" className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Recommended Next Action</label>
                <input type="text" placeholder="E.g., Request updated cap table" className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Owner</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Amara Diallo</option>
                    <option>James Okonkwo</option>
                    <option>Fatima Sy</option>
                    <option>Kwame Asante</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Follow-up Due Date</label>
                  <input type="date" className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-xs text-gray-700">Create linked task</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-xs text-gray-700">Include in Investment Memo</span>
                </label>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button onClick={() => setFlagIssueModal(null)} className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={() => setFlagIssueModal(null)} className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity" style={{ background: '#EF4444' }}>Save Issue</button>
            </div>
          </div>
        </div>
      )}

      {/* Mark for Investment Memo Modal */}
      {markMemoModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setMarkMemoModal(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Mark for Investment Memo</h3>
                <p className="text-xs text-gray-500">{markMemoModal.docName}</p>
              </div>
              <button onClick={() => setMarkMemoModal(null)} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Finding Summary</label>
                <textarea rows={3} placeholder="Summarize the finding for the investment memo..." className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Finding Type</label>
                <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                  <option>Key Finding</option>
                  <option>Risk</option>
                  <option>Condition Before Investment</option>
                  <option>Supporting Evidence</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Destination in Memo</label>
                <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                  <option>DD Findings</option>
                  <option>Key Risks & Mitigations</option>
                  <option>Conditions Before Investment</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-xs text-gray-700">Include linked document reference</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-xs text-gray-700">Include latest note</span>
                </label>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button onClick={() => setMarkMemoModal(null)} className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={() => setMarkMemoModal(null)} className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity" style={{ background: '#005128' }}>Add to Investment Memo</button>
            </div>
          </div>
        </div>
      )}

      {/* Mark Cleared Modal */}
      {markClearedModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setMarkClearedModal(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Mark Item Cleared</h3>
                <p className="text-xs text-gray-500">{markClearedModal.docName}</p>
              </div>
              <button onClick={() => setMarkClearedModal(null)} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              {markClearedModal.hasIssue && (
                <>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-xs text-yellow-800">
                    <strong>Note:</strong> This item has a flagged issue. Please provide a resolution note before clearing.
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Resolution Note <span className="text-red-500">*</span></label>
                    <textarea rows={3} placeholder="Describe how the issue was resolved..." className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none" required />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Supporting File / Founder Response</label>
                    <input type="text" placeholder="Link to resolution document or response" className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20" />
                  </div>
                </>
              )}
              {!markClearedModal.hasIssue && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-xs text-green-800">
                  Are you sure you want to mark this item as cleared?
                </div>
              )}
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-xs text-gray-700">Close related follow-up tasks</span>
                </label>
                {markClearedModal.hasIssue && (
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <span className="text-xs text-gray-700">Update Investment Memo finding as Resolved</span>
                  </label>
                )}
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button onClick={() => setMarkClearedModal(null)} className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={() => setMarkClearedModal(null)} className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity" style={{ background: '#10B981' }}>Confirm Cleared</button>
            </div>
          </div>
        </div>
      )}

      {/* Mark N/A Modal */}
      {markNAModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => {
            setMarkNAModal(null);
            setShowFurtherConfirmation(false);
          }} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-auto">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between sticky top-0 bg-white z-10">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  {markNAModal.isEdit ? 'Edit N/A Reason' : 'Mark Document as Not Applicable'}
                </h3>
                <div className="text-xs text-gray-500 space-y-0.5">
                  <div><strong>Document:</strong> {markNAModal.docName}</div>
                  <div><strong>Category:</strong> {markNAModal.category}</div>
                  <div><strong>Current Status:</strong> {markNAModal.currentStatus}</div>
                </div>
              </div>
              <button onClick={() => {
                setMarkNAModal(null);
                setShowFurtherConfirmation(false);
              }} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-4">
              {/* A. N/A Reason - Mandatory */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Reason this document is not applicable <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  defaultValue={markNAModal.existingReason || ''}
                  placeholder="Explain why this document is not required or does not exist for this company."
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                  required
                />
              </div>

              {/* B. Basis for N/A Assessment - Mandatory */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Basis for N/A Assessment <span className="text-red-500">*</span>
                </label>
                <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20" required>
                  <option value="">Select basis...</option>
                  <option>Founder confirmation</option>
                  <option>Document review</option>
                  <option>Legal review</option>
                  <option>Investment team assessment</option>
                  <option>Not relevant to business model</option>
                  <option>Not available because company is pre-revenue / early stage</option>
                  <option>Other</option>
                </select>
              </div>

              {/* C. Supporting Evidence - Optional */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">Supporting Evidence (Optional)</label>
                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder="Link supporting document"
                    className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                  />
                  <input
                    type="text"
                    placeholder="Link meeting note or founder response"
                    className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                  />
                  <textarea
                    rows={2}
                    placeholder="Add internal note..."
                    className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                  />
                </div>
              </div>

              {/* D. Reviewer Information */}
              <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                <div className="text-xs font-semibold text-gray-700">Reviewer Information</div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-medium text-gray-600 mb-1">Reviewed by</label>
                    <input
                      type="text"
                      defaultValue="Amara Diallo"
                      className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-medium text-gray-600 mb-1">Review date</label>
                    <input
                      type="date"
                      defaultValue={new Date().toISOString().split('T')[0]}
                      className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-medium text-gray-600 mb-1">Confidence level</label>
                  <select className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
              </div>

              {/* E. Additional Follow-up */}
              <div className="space-y-3">
                <div className="text-xs font-semibold text-gray-700">Additional Follow-up</div>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="rounded"
                      checked={showFurtherConfirmation}
                      onChange={(e) => setShowFurtherConfirmation(e.target.checked)}
                    />
                    <span className="text-xs text-gray-700">Further confirmation required</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <span className="text-xs text-gray-700">Create follow-up task</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <span className="text-xs text-gray-700">Add this note to Investment Memo if material</span>
                  </label>
                </div>

                {/* Conditional fields if further confirmation required */}
                {showFurtherConfirmation && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 space-y-2 mt-2">
                    <div>
                      <label className="block text-[10px] font-medium text-gray-700 mb-1">Clarification required</label>
                      <textarea
                        rows={2}
                        placeholder="What clarification is needed?"
                        className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-medium text-gray-700 mb-1">Owner</label>
                        <select className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                          <option>Amara Diallo</option>
                          <option>James Okonkwo</option>
                          <option>Fatima Sy</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-gray-700 mb-1">Due date</label>
                        <input type="date" className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-medium text-gray-700 mb-1">Task priority</label>
                      <select className="w-full px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                        <option>Urgent</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3 sticky bottom-0 bg-white">
              <button
                onClick={() => {
                  setMarkNAModal(null);
                  setShowFurtherConfirmation(false);
                }}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setMarkNAModal(null);
                  setShowFurtherConfirmation(false);
                }}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                style={{ background: '#6B7280' }}
              >
                Confirm N/A
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reopen Requirement Modal */}
      {reopenRequirementModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setReopenRequirementModal(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Reopen Document Requirement</h3>
                <p className="text-xs text-gray-500">{reopenRequirementModal.docName}</p>
              </div>
              <button onClick={() => setReopenRequirementModal(null)} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-xs text-yellow-800">
                <strong>Note:</strong> This will remove the N/A status and reactivate this requirement. The previous N/A reason will be preserved in the Activity Log.
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Reason for reopening <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="Explain why this requirement needs to be reopened..."
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">New status</label>
                <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                  <option>Requested</option>
                  <option>Pending</option>
                  <option>Available in Data Room</option>
                </select>
              </div>
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-xs text-gray-700">Create follow-up task</span>
                </label>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => setReopenRequirementModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setReopenRequirementModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                style={{ background: '#F59E0B' }}
              >
                Reopen Requirement
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Question Modal */}
      {addQuestionModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setAddQuestionModal(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-auto">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between sticky top-0 bg-white z-10">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Add Additional Question</h3>
                <p className="text-xs text-gray-500">{addQuestionModal.category}{addQuestionModal.subSection && ` > ${addQuestionModal.subSection}`}</p>
              </div>
              <button onClick={() => setAddQuestionModal(null)} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Category</label>
                <input
                  type="text"
                  value={addQuestionModal.category}
                  readOnly
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg bg-gray-50"
                />
              </div>
              {addQuestionModal.subSection && (
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Sub-section</label>
                  <input
                    type="text"
                    value={addQuestionModal.subSection}
                    readOnly
                    className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg bg-gray-50"
                  />
                </div>
              )}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Question Text <span className="text-red-500">*</span></label>
                <textarea
                  rows={4}
                  placeholder="Enter your question..."
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Reason for Adding Question (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="Why is this question needed?"
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Owner</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Amara Diallo</option>
                    <option>James Okonkwo</option>
                    <option>Fatima Sy</option>
                    <option>Kwame Asante</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Priority</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Internal Note (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="Add context or notes for your team..."
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => setAddQuestionModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setAddQuestionModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                style={{ background: '#7030A0' }}
              >
                Save Question
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Follow-up Question Modal */}
      {addFollowUpModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setAddFollowUpModal(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Add Follow-up Question</h3>
                <p className="text-xs text-gray-500">Original question #{addFollowUpModal.questionId}</p>
              </div>
              <button onClick={() => setAddFollowUpModal(null)} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Original Question</label>
                <div className="text-xs text-gray-700 bg-gray-50 px-3 py-2 rounded-lg">
                  {addFollowUpModal.questionText}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Follow-up Question <span className="text-red-500">*</span></label>
                <textarea
                  rows={3}
                  placeholder="Enter your follow-up question..."
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Reason for Follow-up</label>
                <textarea
                  rows={2}
                  placeholder="Why is this follow-up needed?"
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Owner</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Amara Diallo</option>
                    <option>James Okonkwo</option>
                    <option>Fatima Sy</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Due Date</label>
                  <input type="date" className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20" />
                </div>
              </div>
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-xs text-gray-700">Create task</span>
                </label>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => setAddFollowUpModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setAddFollowUpModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                style={{ background: '#7030A0' }}
              >
                Save Follow-up
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Link File Modal */}
      {linkFileModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setLinkFileModal(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Link Existing File</h3>
                <p className="text-xs text-gray-500">Connect this document to an existing file in your data room</p>
              </div>
              <button
                onClick={() => setLinkFileModal(null)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X size={18} className="text-gray-500" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="px-6 py-4 space-y-4">
              {/* Required Document */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Required Document</label>
                <input
                  type="text"
                  value={linkFileModal.documentName}
                  readOnly
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg bg-gray-50 text-gray-600"
                />
              </div>

              {/* File Name */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">File Name</label>
                <input
                  type="text"
                  value={linkFileModal.fileName}
                  onChange={(e) => setLinkFileModal({ ...linkFileModal, fileName: e.target.value })}
                  placeholder="e.g., Cap_Table_v4.xlsx"
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400"
                />
              </div>

              {/* File URL/Link */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Paste OneDrive / SharePoint / Data Room Link
                </label>
                <input
                  type="text"
                  value={linkFileModal.fileUrl}
                  onChange={(e) => setLinkFileModal({ ...linkFileModal, fileUrl: e.target.value })}
                  placeholder="https://sharepoint.com/..."
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 font-mono"
                />
              </div>

              {/* Source Type */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Source Type</label>
                <select
                  value={linkFileModal.sourceType}
                  onChange={(e) => setLinkFileModal({ ...linkFileModal, sourceType: e.target.value as FileSourceType })}
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400"
                >
                  <option value="OneDrive">OneDrive</option>
                  <option value="SharePoint">SharePoint</option>
                  <option value="Google Drive">Google Drive</option>
                  <option value="Dropbox">Dropbox</option>
                  <option value="Other Data Room">Other Data Room</option>
                </select>
              </div>

              {/* Received Date */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Received Date</label>
                <input
                  type="date"
                  value={linkFileModal.receivedDate}
                  onChange={(e) => setLinkFileModal({ ...linkFileModal, receivedDate: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400"
                />
              </div>

              {/* Reviewer */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Reviewer</label>
                <select
                  value={linkFileModal.reviewer}
                  onChange={(e) => setLinkFileModal({ ...linkFileModal, reviewer: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400"
                >
                  <option value="Amara Diallo">Amara Diallo</option>
                  <option value="James Okonkwo">James Okonkwo</option>
                  <option value="Fatima Sy">Fatima Sy</option>
                  <option value="Kwame Asante">Kwame Asante</option>
                </select>
              </div>

              {/* Optional Note */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Optional Note</label>
                <textarea
                  value={linkFileModal.note}
                  onChange={(e) => setLinkFileModal({ ...linkFileModal, note: e.target.value })}
                  placeholder="Add any notes about this document..."
                  rows={3}
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 resize-none"
                />
              </div>
            </div>

            {/* Modal Actions */}
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => setLinkFileModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={saveLinkFile}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                style={{ background: '#7030A0' }}
              >
                Save Link
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Question Details Drawer */}
      {selectedQuestion && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setSelectedQuestion(null)}
          />
          {/* Drawer */}
          <div className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl bg-white shadow-2xl flex flex-col">
          {/* Drawer Header */}
          <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between flex-shrink-0">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-sm font-semibold text-gray-900">Q{selectedQuestion.no}</h3>
                <span className="text-xs text-gray-500">
                  {selectedQuestion.category}{selectedQuestion.subSection && ` > ${selectedQuestion.subSection}`}
                </span>
                {selectedQuestion.status === 'Issue Found' && (
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-red-100 text-red-700">
                    {selectedQuestion.redFlag !== 'None' ? selectedQuestion.redFlag : 'Issue Found'}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="px-2 py-0.5 rounded-md text-[10px] font-medium"
                  style={{
                    background: selectedQuestion.status === 'Resolved' ? '#D1FAE5' :
                               selectedQuestion.status === 'Issue Found' ? '#FEE2E2' :
                               selectedQuestion.status === 'Follow-up Required' ? '#FED7AA' :
                               selectedQuestion.status === 'Answer Received' ? '#D1FAE5' :
                               selectedQuestion.status === 'Awaiting Response' ? '#FEF3C7' : '#F3F4F6',
                    color: selectedQuestion.status === 'Resolved' ? '#065F46' :
                           selectedQuestion.status === 'Issue Found' ? '#991B1B' :
                           selectedQuestion.status === 'Follow-up Required' ? '#9A3412' :
                           selectedQuestion.status === 'Answer Received' ? '#065F46' :
                           selectedQuestion.status === 'Awaiting Response' ? '#92400E' : '#6B7280',
                  }}
                >
                  {selectedQuestion.status}
                </span>
              </div>
            </div>
            <button
              onClick={() => setSelectedQuestion(null)}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
            >
              <X size={18} className="text-gray-500" />
            </button>
          </div>

          {/* Drawer Tabs */}
          <div className="border-b border-gray-200 px-6 flex gap-6 flex-shrink-0">
            <button
              onClick={() => setQuestionDrawerTab('details')}
              className={`py-3 text-xs font-medium border-b-2 transition-colors ${
                questionDrawerTab === 'details'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Details
            </button>
            <button
              onClick={() => setQuestionDrawerTab('notes')}
              className={`py-3 text-xs font-medium border-b-2 transition-colors ${
                questionDrawerTab === 'notes'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Notes & Actions
            </button>
            <button
              onClick={() => setQuestionDrawerTab('activity')}
              className={`py-3 text-xs font-medium border-b-2 transition-colors ${
                questionDrawerTab === 'activity'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Activity Log
            </button>
          </div>

          {/* Drawer Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {questionDrawerTab === 'details' && (
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-semibold text-gray-700 mb-2">Question</h4>
                  <p className="text-xs text-gray-900">{selectedQuestion.questionText}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-xs font-semibold text-gray-700 mb-1">Category</h4>
                    <p className="text-xs text-gray-600">{selectedQuestion.category}</p>
                  </div>
                  {selectedQuestion.subSection && (
                    <div>
                      <h4 className="text-xs font-semibold text-gray-700 mb-1">Sub-section</h4>
                      <p className="text-xs text-gray-600">{selectedQuestion.subSection}</p>
                    </div>
                  )}
                  <div>
                    <h4 className="text-xs font-semibold text-gray-700 mb-1">Owner</h4>
                    <p className="text-xs text-gray-600">{selectedQuestion.owner}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-700 mb-1">Sent Date</h4>
                    <p className="text-xs text-gray-600">{selectedQuestion.sentDate || 'Not sent yet'}</p>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <h4 className="text-xs font-semibold text-gray-700 mb-2">Founder Response</h4>
                  {selectedQuestion.founderResponse ? (
                    <>
                      <p className="text-xs text-gray-900 mb-2">{selectedQuestion.founderResponse}</p>
                      <p className="text-xs text-gray-500">Response Date: {selectedQuestion.responseDate}</p>
                    </>
                  ) : (
                    <p className="text-xs text-gray-500 italic">No founder response recorded yet.</p>
                  )}
                </div>

                {selectedQuestion.linkedDocument && (
                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="text-xs font-semibold text-gray-700 mb-2">Supporting Evidence</h4>
                    <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                      <FileText size={14} className="text-gray-600" />
                      <span className="text-xs text-gray-700">{selectedQuestion.linkedDocument}</span>
                      <ExternalLink size={12} className="text-gray-400 ml-auto" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {questionDrawerTab === 'notes' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs font-semibold text-gray-700">Internal Notes & Actions</h4>
                  <button
                    onClick={() => {
                      setAddNoteModal({ questionId: selectedQuestion.id, questionText: selectedQuestion.questionText });
                      setQuestionDrawerTab('notes');
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                    style={{ background: '#7030A0' }}
                  >
                    Add Note
                  </button>
                </div>
                <p className="text-xs text-gray-500 italic">No notes or actions yet for this question.</p>
              </div>
            )}

            {questionDrawerTab === 'activity' && (
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-gray-700 mb-4">Activity Log</h4>
                <div className="space-y-2">
                  <div className="flex gap-3 text-xs">
                    <div className="flex-shrink-0 w-16 text-gray-500">{selectedQuestion.sentDate}</div>
                    <div className="flex-1">
                      <p className="text-gray-900"><strong>{selectedQuestion.owner}</strong> added question</p>
                      <p className="text-gray-500">Status: Draft</p>
                    </div>
                  </div>
                  {selectedQuestion.responseDate && (
                    <div className="flex gap-3 text-xs">
                      <div className="flex-shrink-0 w-16 text-gray-500">{selectedQuestion.responseDate}</div>
                      <div className="flex-1">
                        <p className="text-gray-900">Founder response received</p>
                        <p className="text-gray-500">Status: Answer Received</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Drawer Actions */}
          <div className="px-6 py-4 border-t border-gray-200 flex-shrink-0">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setAddNoteModal({ questionId: selectedQuestion.id, questionText: selectedQuestion.questionText })}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center gap-1"
              >
                <StickyNote size={12} />
                Add Note
              </button>
              <button
                onClick={() => setAddCommentModal({ questionId: selectedQuestion.id, questionText: selectedQuestion.questionText })}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center gap-1"
              >
                <MessageSquare size={12} />
                Add Comment
              </button>
              <button
                onClick={() => setCreateTaskQAModal({ questionId: selectedQuestion.id, questionText: selectedQuestion.questionText })}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center gap-1"
              >
                <CheckCircle size={12} />
                Create Task
              </button>
              <button
                onClick={() => setFlagIssueQAModal({ questionId: selectedQuestion.id, questionText: selectedQuestion.questionText })}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center gap-1"
              >
                <Flag size={12} />
                Flag Issue
              </button>
              <button
                onClick={() => setAddToMemoModal({ questionId: selectedQuestion.id, questionText: selectedQuestion.questionText, founderResponse: selectedQuestion.founderResponse })}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center gap-1"
              >
                <BookmarkPlus size={12} />
                Add to Memo
              </button>
              <button
                onClick={() => setMarkResolvedModal({ questionId: selectedQuestion.id, questionText: selectedQuestion.questionText, hasIssue: selectedQuestion.status === 'Issue Found' })}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity flex items-center gap-1"
                style={{ background: '#10B981' }}
              >
                <Check size={12} />
                Mark Resolved
              </button>
            </div>
          </div>
        </div>
        </>
      )}

      {/* Add Note Modal */}
      {addNoteModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setAddNoteModal(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-900">Add Note</h3>
                <p className="text-xs text-gray-500 mt-0.5">Add an internal note for this question</p>
              </div>
              <button onClick={() => setAddNoteModal(null)} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Note Type</label>
                <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                  <option>Internal Review Note</option>
                  <option>Clarification Needed</option>
                  <option>Founder Response Observation</option>
                  <option>Issue Identified</option>
                  <option>Resolution Note</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Note Content <span className="text-red-500">*</span></label>
                <textarea
                  rows={4}
                  placeholder="Add your note..."
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded" />
                <span className="text-xs text-gray-700">Mark as Important</span>
              </label>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => setAddNoteModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setAddNoteModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                style={{ background: '#7030A0' }}
              >
                Save Note
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Comment Modal */}
      {addCommentModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setAddCommentModal(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-900">Add Comment</h3>
                <p className="text-xs text-gray-500 mt-0.5">Add a team comment on this question</p>
              </div>
              <button onClick={() => setAddCommentModal(null)} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Comment <span className="text-red-500">*</span></label>
                <textarea
                  rows={3}
                  placeholder="Add your comment..."
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">@Mention Teammate (Optional)</label>
                <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                  <option value="">Select teammate...</option>
                  <option>Amara Diallo</option>
                  <option>James Okonkwo</option>
                  <option>Fatima Sy</option>
                  <option>Kwame Asante</option>
                </select>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => setAddCommentModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setAddCommentModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                style={{ background: '#7030A0' }}
              >
                Post Comment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Task Modal (Q&A) */}
      {createTaskQAModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setCreateTaskQAModal(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-900">Create Task</h3>
                <p className="text-xs text-gray-500 mt-0.5">Create a task linked to this question</p>
              </div>
              <button onClick={() => setCreateTaskQAModal(null)} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Task Title <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  placeholder="e.g., Confirm licensing cost assumptions..."
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Owner</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Amara Diallo</option>
                    <option>James Okonkwo</option>
                    <option>Fatima Sy</option>
                    <option>Kwame Asante</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Due Date</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Priority</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Status</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Not Started</option>
                    <option>In Progress</option>
                    <option>Waiting on Founder</option>
                    <option>Waiting on Partner</option>
                    <option>Blocked</option>
                    <option>Completed</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Notes (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="Add task notes..."
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => setCreateTaskQAModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setCreateTaskQAModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                style={{ background: '#7030A0' }}
              >
                Create Task
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Flag Issue Modal (Q&A) */}
      {flagIssueQAModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setFlagIssueQAModal(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-auto">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between sticky top-0 bg-white z-10">
              <div>
                <h3 className="text-sm font-semibold text-gray-900">Flag Issue</h3>
                <p className="text-xs text-gray-500 mt-0.5">Flag a material concern or issue</p>
              </div>
              <button onClick={() => setFlagIssueQAModal(null)} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Issue Summary <span className="text-red-500">*</span></label>
                <textarea
                  rows={2}
                  placeholder="Brief summary of the issue..."
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Risk Category</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Legal</option>
                    <option>Financial</option>
                    <option>Operational</option>
                    <option>Technical</option>
                    <option>Market</option>
                    <option>Team</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Severity</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>IC Blocker</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Impact</label>
                <textarea
                  rows={2}
                  placeholder="Describe the potential impact..."
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Recommended Next Action</label>
                <textarea
                  rows={2}
                  placeholder="What should we do next..."
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                />
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-xs text-gray-700">Include in Investment Memo</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-xs text-gray-700">Create linked task</span>
                </label>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => setFlagIssueQAModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setFlagIssueQAModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                style={{ background: '#DC2626' }}
              >
                Save Issue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add to Investment Memo Modal */}
      {addToMemoModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setAddToMemoModal(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-900">Add to Investment Memo</h3>
                <p className="text-xs text-gray-500 mt-0.5">Add this finding to the investment memo</p>
              </div>
              <button onClick={() => setAddToMemoModal(null)} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Finding Summary <span className="text-red-500">*</span></label>
                <textarea
                  rows={3}
                  placeholder="Summarize the key finding..."
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Finding Type</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Supporting Evidence</option>
                    <option>DD Finding</option>
                    <option>Risk</option>
                    <option>Condition Before Investment</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Destination</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>DD Findings</option>
                    <option>Key Risks & Mitigations</option>
                    <option>Conditions Before Investment</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" defaultChecked={!!addToMemoModal.founderResponse} />
                  <span className="text-xs text-gray-700">Include founder response</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-xs text-gray-700">Include linked document</span>
                </label>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => setAddToMemoModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setAddToMemoModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                style={{ background: '#7030A0' }}
              >
                Add to Memo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mark Resolved Modal */}
      {markResolvedModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setMarkResolvedModal(null)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-900">Mark Resolved</h3>
                <p className="text-xs text-gray-500 mt-0.5">Mark this question as resolved</p>
              </div>
              <button onClick={() => setMarkResolvedModal(null)} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              {markResolvedModal.hasIssue && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <p className="text-xs text-yellow-800">This question has an issue flagged. Please provide a resolution note.</p>
                </div>
              )}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Resolution Note {markResolvedModal.hasIssue && <span className="text-red-500">*</span>}
                </label>
                <textarea
                  rows={3}
                  placeholder="Explain how this was resolved..."
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                />
              </div>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-xs text-gray-700">Close linked tasks</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-xs text-gray-700">Update Investment Memo finding as resolved</span>
                </label>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => setMarkResolvedModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setMarkResolvedModal(null)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                style={{ background: '#10B981' }}
              >
                Confirm Resolved
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Three-dot Question Menu Portal */}
      {openQuestionMenuId && (() => {
        const menuElement = document.querySelector(`[data-menu-id="${openQuestionMenuId}"]`);
        if (!menuElement) return null;
        const rect = menuElement.getBoundingClientRect();

        return (
          <div
            className="fixed z-40"
            style={{
              top: `${rect.bottom + 4}px`,
              left: `${rect.left - 140}px`,
            }}
            data-menu-id={openQuestionMenuId}
          >
            <div className="bg-white rounded-lg shadow-xl border border-gray-200 py-1 w-44">
              <button
                onClick={() => {
                  setAddNoteModal({ questionId: openQuestionMenuId, questionText: 'Question text' });
                  setOpenQuestionMenuId(null);
                }}
                className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <StickyNote size={14} />
                Add Note
              </button>
              <button
                onClick={() => {
                  setAddCommentModal({ questionId: openQuestionMenuId, questionText: 'Question text' });
                  setOpenQuestionMenuId(null);
                }}
                className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <MessageSquare size={14} />
                Add Comment
              </button>
              <button
                onClick={() => {
                  setCreateTaskQAModal({ questionId: openQuestionMenuId, questionText: 'Question text' });
                  setOpenQuestionMenuId(null);
                }}
                className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <CheckCircle size={14} />
                Create Task
              </button>
              <button
                onClick={() => {
                  setFlagIssueQAModal({ questionId: openQuestionMenuId, questionText: 'Question text' });
                  setOpenQuestionMenuId(null);
                }}
                className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <Flag size={14} />
                Flag Issue
              </button>
              <button
                onClick={() => {
                  setAddToMemoModal({ questionId: openQuestionMenuId, questionText: 'Question text' });
                  setOpenQuestionMenuId(null);
                }}
                className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <BookmarkPlus size={14} />
                Add to Investment Memo
              </button>
              <div className="border-t border-gray-100 my-1" />
              <button
                onClick={() => {
                  setMarkResolvedModal({ questionId: openQuestionMenuId, questionText: 'Question text', hasIssue: false });
                  setOpenQuestionMenuId(null);
                }}
                className="w-full px-3 py-2 text-left text-xs text-green-700 hover:bg-green-50 transition-colors flex items-center gap-2"
              >
                <Check size={14} />
                Mark Resolved
              </button>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
