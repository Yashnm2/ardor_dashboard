import React from 'react';
import {
  Plus, FileText, ChevronDown, ChevronRight, Eye, MoreVertical,
  PenLine, MessageCircle, ArrowRight
} from 'lucide-react';

type QuestionStatus =
  | 'Draft'
  | 'Sent'
  | 'Awaiting Response'
  | 'Answer Received'
  | 'Under Review'
  | 'Follow-up Required'
  | 'Issue Found'
  | 'Resolved';

type RedFlagLevel = 'None' | 'Low' | 'Medium' | 'High' | 'IC Blocker';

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

interface QATabContentProps {
  expandedCategories: Record<string, boolean>;
  onToggleCategory: (category: string) => void;
  onAddQuestion: (category: string, subSection?: string) => void;
  onViewQuestion: (question: DDQuestion) => void;
  onToggleQuestionMenu: (questionId: string) => void;
  openQuestionMenuId: string | null;
}

function QuestionStatusBadge({ status }: { status: QuestionStatus }) {
  const colors: Record<QuestionStatus, { bg: string; text: string }> = {
    'Draft': { bg: '#F3F4F6', text: '#6B7280' },
    'Sent': { bg: '#E0E7FF', text: '#4338CA' },
    'Awaiting Response': { bg: '#FEF3C7', text: '#92400E' },
    'Answer Received': { bg: '#D1FAE5', text: '#065F46' },
    'Under Review': { bg: '#F3E8FF', text: '#7030A0' },
    'Follow-up Required': { bg: '#FED7AA', text: '#9A3412' },
    'Issue Found': { bg: '#FEE2E2', text: '#991B1B' },
    'Resolved': { bg: '#D1FAE5', text: '#065F46' },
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

export function QATabContent({
  expandedCategories,
  onToggleCategory,
  onAddQuestion,
  onViewQuestion,
  onToggleQuestionMenu,
  openQuestionMenuId,
}: QATabContentProps) {

  // Mock questions data
  const questionCategories = [
    {
      name: 'A. Legal',
      questions: [
        {
          id: 'q1',
          no: 1,
          questionText: 'Outline your upcoming compliance requirements, including licences and legal entity establishment: timeline for obtaining them and estimated costs.',
          category: 'A. Legal',
          status: 'Answer Received' as QuestionStatus,
          owner: 'Amara Diallo',
          sentDate: '2026-05-21',
          responseDate: '2026-05-25',
          founderResponse: 'We expect to obtain our financial services license within 6 months. Estimated cost is $50,000 including legal fees.',
          redFlag: 'None' as RedFlagLevel,
        },
      ],
    },
    {
      name: 'B. Financials',
      questions: [
        {
          id: 'q2',
          no: 1,
          questionText: 'Provide a breakdown of last 12-month monthly revenue by customers.',
          category: 'B. Financials',
          status: 'Awaiting Response' as QuestionStatus,
          owner: 'Amara Diallo',
          sentDate: '2026-05-21',
          redFlag: 'None' as RedFlagLevel,
        },
        {
          id: 'q3',
          no: 2,
          questionText: 'Provide a breakdown of last 12-month monthly revenue by product lines.',
          category: 'B. Financials',
          status: 'Answer Received' as QuestionStatus,
          owner: 'Amara Diallo',
          sentDate: '2026-05-21',
          responseDate: '2026-05-24',
          redFlag: 'None' as RedFlagLevel,
        },
        {
          id: 'q4',
          no: 3,
          questionText: 'Provide a breakdown of last 12-month monthly revenue by type of contracts, including POCs, annual contracts and long-term contracts.',
          category: 'B. Financials',
          status: 'Answer Received' as QuestionStatus,
          owner: 'Amara Diallo',
          sentDate: '2026-05-21',
          responseDate: '2026-05-24',
          redFlag: 'None' as RedFlagLevel,
        },
        {
          id: 'q5',
          no: 4,
          questionText: 'Provide a breakdown of last 12-month monthly revenue by current customer acquisition channels, including direct sales, partnerships and referrals.',
          category: 'B. Financials',
          status: 'Awaiting Response' as QuestionStatus,
          owner: 'Amara Diallo',
          sentDate: '2026-05-21',
          redFlag: 'None' as RedFlagLevel,
        },
        {
          id: 'q6',
          no: 5,
          questionText: 'Provide the next 3 years\' financial statement projections, including: (i) breakdown of expected revenue by customers; and (ii) breakdown of expected revenue by product lines.',
          category: 'B. Financials',
          status: 'Answer Received' as QuestionStatus,
          owner: 'Amara Diallo',
          sentDate: '2026-05-21',
          responseDate: '2026-05-26',
          redFlag: 'None' as RedFlagLevel,
        },
      ],
    },
    {
      name: 'C. Commercials',
      subSections: [
        {
          name: 'Business Strategy & Business Model',
          questions: [
            {
              id: 'q7',
              no: 1,
              questionText: 'Define the company\'s value propositions and market positioning over the next 3 and 5 years. What macro and micro conditions could support or challenge these assumptions?',
              category: 'C. Commercials',
              subSection: 'Business Strategy & Business Model',
              status: 'Answer Received' as QuestionStatus,
              owner: 'James Okonkwo',
              sentDate: '2026-05-21',
              responseDate: '2026-05-27',
              redFlag: 'None' as RedFlagLevel,
            },
            {
              id: 'q8',
              no: 2,
              questionText: 'Outline key strategic enablers and actions to mitigate disadvantages and downside risks, including relevant timelines and milestones.',
              category: 'C. Commercials',
              subSection: 'Business Strategy & Business Model',
              status: 'Awaiting Response' as QuestionStatus,
              owner: 'James Okonkwo',
              sentDate: '2026-05-21',
              redFlag: 'None' as RedFlagLevel,
            },
            {
              id: 'q9',
              no: 3,
              questionText: 'Provide a detailed diagram of your product and service ecosystem, including key stakeholders such as partners, providers and customers, and clearly illustrate: (i) relationships and roles; (ii) flow of interactions between them; and (iii) flow of revenue.',
              category: 'C. Commercials',
              subSection: 'Business Strategy & Business Model',
              status: 'Answer Received' as QuestionStatus,
              owner: 'James Okonkwo',
              sentDate: '2026-05-21',
              responseDate: '2026-05-28',
              redFlag: 'None' as RedFlagLevel,
            },
            {
              id: 'q10',
              no: 4,
              questionText: 'Provide the pricing model for each product category.',
              category: 'C. Commercials',
              subSection: 'Business Strategy & Business Model',
              status: 'Answer Received' as QuestionStatus,
              owner: 'James Okonkwo',
              sentDate: '2026-05-21',
              responseDate: '2026-05-24',
              redFlag: 'None' as RedFlagLevel,
            },
          ],
        },
        {
          name: 'Product Development',
          questions: [
            {
              id: 'q11',
              no: 1,
              questionText: 'Please share your product roadmap from inception through the next 1, 3 and 5 years, outlining key features and use cases. Distinguish between core products driving competitive advantage and value-added offerings.',
              category: 'C. Commercials',
              subSection: 'Product Development',
              status: 'Answer Received' as QuestionStatus,
              owner: 'James Okonkwo',
              sentDate: '2026-05-21',
              responseDate: '2026-05-26',
              redFlag: 'None' as RedFlagLevel,
            },
            {
              id: 'q12',
              no: 2,
              questionText: 'Provide expected revenue generated by each product or service, and the rationale for those expectations.',
              category: 'C. Commercials',
              subSection: 'Product Development',
              status: 'Awaiting Response' as QuestionStatus,
              owner: 'James Okonkwo',
              sentDate: '2026-05-21',
              redFlag: 'None' as RedFlagLevel,
            },
            {
              id: 'q13',
              no: 3,
              questionText: 'Provide the technical architecture, including system, infrastructure, security and data architecture.',
              category: 'C. Commercials',
              subSection: 'Product Development',
              status: 'Awaiting Response' as QuestionStatus,
              owner: 'James Okonkwo',
              sentDate: '2026-05-21',
              redFlag: 'None' as RedFlagLevel,
            },
          ],
        },
        {
          name: 'Customer Acquisition & Pipeline',
          questions: [
            {
              id: 'q14',
              no: 1,
              questionText: 'Provide the 3-year expansion plan by region, country and industry.',
              category: 'C. Commercials',
              subSection: 'Customer Acquisition & Pipeline',
              status: 'Answer Received' as QuestionStatus,
              owner: 'James Okonkwo',
              sentDate: '2026-05-21',
              responseDate: '2026-05-27',
              redFlag: 'None' as RedFlagLevel,
            },
            {
              id: 'q15',
              no: 2,
              questionText: 'Provide your go-to-market plan, including customer acquisition by channel, such as direct sales, partnerships and referrals, and expected revenue generated by each channel.',
              category: 'C. Commercials',
              subSection: 'Customer Acquisition & Pipeline',
              status: 'Awaiting Response' as QuestionStatus,
              owner: 'James Okonkwo',
              sentDate: '2026-05-21',
              redFlag: 'None' as RedFlagLevel,
            },
            {
              id: 'q16',
              no: 3,
              questionText: 'Provide a list of existing customers generating 80% of revenues, including brief profile, country, scope of services, type of contracts and contract length.',
              category: 'C. Commercials',
              subSection: 'Customer Acquisition & Pipeline',
              status: 'Follow-up Required' as QuestionStatus,
              owner: 'James Okonkwo',
              sentDate: '2026-05-21',
              responseDate: '2026-05-24',
              redFlag: 'None' as RedFlagLevel,
            },
            {
              id: 'q17',
              no: 4,
              questionText: 'Describe the retention rate among key customers and the company\'s plan to improve retention.',
              category: 'C. Commercials',
              subSection: 'Customer Acquisition & Pipeline',
              status: 'Answer Received' as QuestionStatus,
              owner: 'James Okonkwo',
              sentDate: '2026-05-21',
              responseDate: '2026-05-26',
              redFlag: 'None' as RedFlagLevel,
            },
            {
              id: 'q18',
              no: 5,
              questionText: 'Provide a list of pipeline or potential customers and their current status, such as in talk, in discussion, demo or POC.',
              category: 'C. Commercials',
              subSection: 'Customer Acquisition & Pipeline',
              status: 'Awaiting Response' as QuestionStatus,
              owner: 'James Okonkwo',
              sentDate: '2026-05-21',
              redFlag: 'None' as RedFlagLevel,
            },
          ],
        },
        {
          name: 'Traction & Unit Economics',
          questions: [
            {
              id: 'q19',
              no: 1,
              questionText: 'Provide customer or user traction and key metrics.',
              category: 'C. Commercials',
              subSection: 'Traction & Unit Economics',
              status: 'Answer Received' as QuestionStatus,
              owner: 'James Okonkwo',
              sentDate: '2026-05-21',
              responseDate: '2026-05-25',
              redFlag: 'None' as RedFlagLevel,
            },
            {
              id: 'q20',
              no: 2,
              questionText: 'Provide unit economics.',
              category: 'C. Commercials',
              subSection: 'Traction & Unit Economics',
              status: 'Follow-up Required' as QuestionStatus,
              owner: 'James Okonkwo',
              sentDate: '2026-05-21',
              responseDate: '2026-05-24',
              redFlag: 'None' as RedFlagLevel,
            },
          ],
        },
        {
          name: 'Competitive Advantages / Moats',
          questions: [
            {
              id: 'q21',
              no: 1,
              questionText: 'Provide a list of direct competitors, including their pros and cons compared to your company.',
              category: 'C. Commercials',
              subSection: 'Competitive Advantages / Moats',
              status: 'Answer Received' as QuestionStatus,
              owner: 'James Okonkwo',
              sentDate: '2026-05-21',
              responseDate: '2026-05-27',
              redFlag: 'None' as RedFlagLevel,
            },
            {
              id: 'q22',
              no: 2,
              questionText: 'Provide your key defensibility moats and rationale, including technology, data, IP and other relevant advantages.',
              category: 'C. Commercials',
              subSection: 'Competitive Advantages / Moats',
              status: 'Awaiting Response' as QuestionStatus,
              owner: 'James Okonkwo',
              sentDate: '2026-05-21',
              redFlag: 'None' as RedFlagLevel,
            },
          ],
        },
      ],
    },
    {
      name: 'D. Founder and Team Assessment',
      questions: [
        {
          id: 'q23',
          no: 1,
          questionText: 'Explain decision-making dynamics among the founders.',
          category: 'D. Founder and Team Assessment',
          status: 'Awaiting Response' as QuestionStatus,
          owner: 'Fatima Sy',
          sentDate: '2026-05-21',
          redFlag: 'None' as RedFlagLevel,
        },
        {
          id: 'q24',
          no: 2,
          questionText: 'Provide the employment plan for the next 12 months, including FTEs and positions.',
          category: 'D. Founder and Team Assessment',
          status: 'Awaiting Response' as QuestionStatus,
          owner: 'Fatima Sy',
          sentDate: '2026-05-21',
          redFlag: 'None' as RedFlagLevel,
        },
      ],
    },
    {
      name: 'E. Fundraising',
      questions: [
        {
          id: 'q25',
          no: 1,
          questionText: 'Provide details of previous rounds, including amount raised, investors and runway.',
          category: 'E. Fundraising',
          status: 'Answer Received' as QuestionStatus,
          owner: 'Amara Diallo',
          sentDate: '2026-05-21',
          responseDate: '2026-05-24',
          redFlag: 'None' as RedFlagLevel,
        },
        {
          id: 'q26',
          no: 2,
          questionText: 'Provide the current status of this round, including soft commitments, hard commitments and investors.',
          category: 'E. Fundraising',
          status: 'Awaiting Response' as QuestionStatus,
          owner: 'Amara Diallo',
          sentDate: '2026-05-21',
          redFlag: 'None' as RedFlagLevel,
        },
        {
          id: 'q27',
          no: 3,
          questionText: 'Provide the detailed use of funds plan and expected runway for this round.',
          category: 'E. Fundraising',
          status: 'Awaiting Response' as QuestionStatus,
          owner: 'Amara Diallo',
          sentDate: '2026-05-21',
          redFlag: 'None' as RedFlagLevel,
        },
        {
          id: 'q28',
          no: 4,
          questionText: 'Provide the valuation methodology and rationale.',
          category: 'E. Fundraising',
          status: 'Awaiting Response' as QuestionStatus,
          owner: 'Amara Diallo',
          sentDate: '2026-05-21',
          redFlag: 'None' as RedFlagLevel,
        },
      ],
    },
  ];

  const totalQuestions = 28;
  const answered = 15;
  const awaitingResponse = 8;
  const followUpRequired = 3;
  const issuesFound = 1;
  const resolved = 1;

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-800 mb-1">Q&A</h3>
        <p className="text-xs text-gray-500">Track due diligence questions, founder responses, follow-up items and material findings.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 mb-6">
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="text-lg font-bold text-gray-900">{totalQuestions}</div>
          <div className="text-[10px] text-gray-500">Total Questions</div>
        </div>
        <div className="bg-green-50 rounded-lg p-3">
          <div className="text-lg font-bold text-green-700">{answered}</div>
          <div className="text-[10px] text-gray-500">Answered</div>
        </div>
        <div className="bg-yellow-50 rounded-lg p-3">
          <div className="text-lg font-bold text-yellow-700">{awaitingResponse}</div>
          <div className="text-[10px] text-gray-500">Awaiting Response</div>
        </div>
        <div className="bg-orange-50 rounded-lg p-3">
          <div className="text-lg font-bold text-orange-700">{followUpRequired}</div>
          <div className="text-[10px] text-gray-500">Follow-up Required</div>
        </div>
        <div className="bg-red-50 rounded-lg p-3">
          <div className="text-lg font-bold text-red-700">{issuesFound}</div>
          <div className="text-[10px] text-gray-500">Issues Found</div>
        </div>
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-lg font-bold text-blue-700">{resolved}</div>
          <div className="text-[10px] text-gray-500">Resolved</div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onAddQuestion('General')}
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity flex items-center gap-1"
            style={{ background: '#7030A0' }}
          >
            <Plus size={12} />
            Add Question
          </button>
          <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors flex items-center gap-1">
            <FileText size={12} />
            Export Q&A
          </button>
        </div>
        <div className="flex items-center gap-2">
          <select className="px-2 py-1 rounded text-xs border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors">
            <option value="">All Status</option>
            <option value="awaiting">Awaiting Response</option>
            <option value="answered">Answer Received</option>
            <option value="followup">Follow-up Required</option>
            <option value="issue">Issue Found</option>
            <option value="resolved">Resolved</option>
          </select>
          <label className="flex items-center gap-1.5 px-2 py-1 rounded text-xs border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
            <input type="checkbox" className="rounded" />
            <span>Issues Only</span>
          </label>
        </div>
      </div>

      {/* Question Categories */}
      <div className="space-y-3">
        {questionCategories.map(category => {
          const isExpanded = expandedCategories[category.name];
          const hasSubSections = 'subSections' in category;

          // Calculate all questions - either from direct questions or from subsections
          const allQuestions = hasSubSections
            ? (category as any).subSections.flatMap((sub: any) => sub.questions)
            : category.questions || [];

          const answeredCount = allQuestions.filter((q: DDQuestion) => q.status === 'Answer Received' || q.status === 'Resolved').length;
          const awaitingCount = allQuestions.filter((q: DDQuestion) => q.status === 'Awaiting Response').length;
          const followUpCount = allQuestions.filter((q: DDQuestion) => q.status === 'Follow-up Required').length;
          const issueCount = allQuestions.filter((q: DDQuestion) => q.status === 'Issue Found').length;

          return (
            <div key={category.name} className="border border-gray-200 rounded-xl overflow-hidden">
              {/* Category Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors">
                <button
                  onClick={() => onToggleCategory(category.name)}
                  className="flex items-center gap-3 flex-1"
                >
                  {isExpanded ? <ChevronDown size={16} className="text-gray-400" /> : <ChevronRight size={16} className="text-gray-400" />}
                  <span className="text-sm font-semibold text-gray-900">{category.name}</span>
                  <span className="text-xs text-gray-500">
                    {allQuestions.length} Questions | {answeredCount} Answered | {awaitingCount} Awaiting Response
                    {followUpCount > 0 && ` | ${followUpCount} Follow-up Required`}
                    {issueCount > 0 && <span className="text-red-600"> | {issueCount} Issues</span>}
                  </span>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddQuestion(category.name);
                  }}
                  className="px-2 py-1 rounded text-xs font-medium text-purple-700 hover:bg-purple-50 transition-colors flex items-center gap-1"
                >
                  <Plus size={12} />
                  Additional Question
                </button>
              </div>

              {/* Questions or SubSections */}
              {isExpanded && (
                <div>
                  {hasSubSections ? (
                    // Render subsections for C. Commercials
                    <div className="divide-y divide-gray-200">
                      {(category as any).subSections.map((subSection: any) => {
                        const subIsExpanded = expandedCategories[`${category.name}-${subSection.name}`];
                        const subQuestions = subSection.questions || [];
                        const subAnswered = subQuestions.filter((q: DDQuestion) => q.status === 'Answer Received' || q.status === 'Resolved').length;
                        const subAwaiting = subQuestions.filter((q: DDQuestion) => q.status === 'Awaiting Response').length;
                        const subFollowUp = subQuestions.filter((q: DDQuestion) => q.status === 'Follow-up Required').length;

                        return (
                          <div key={subSection.name}>
                            {/* SubSection Header */}
                            <div className="flex items-center justify-between px-4 py-2.5 bg-white hover:bg-gray-50 transition-colors">
                              <button
                                onClick={() => onToggleCategory(`${category.name}-${subSection.name}`)}
                                className="flex items-center gap-2 flex-1"
                              >
                                {subIsExpanded ? <ChevronDown size={14} className="text-gray-400" /> : <ChevronRight size={14} className="text-gray-400" />}
                                <span className="text-xs font-semibold text-gray-800">{subSection.name}</span>
                                <span className="text-[10px] text-gray-500">
                                  {subQuestions.length} Questions | {subAnswered} Answered | {subAwaiting} Awaiting Response
                                  {subFollowUp > 0 && ` | ${subFollowUp} Follow-up Required`}
                                </span>
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onAddQuestion(category.name, subSection.name);
                                }}
                                className="px-2 py-0.5 rounded text-[10px] font-medium text-purple-700 hover:bg-purple-50 transition-colors flex items-center gap-1"
                              >
                                <Plus size={10} />
                                Additional Question
                              </button>
                            </div>

                            {/* SubSection Questions */}
                            {subIsExpanded && (
                              <div className="divide-y divide-gray-100 bg-gray-50">
                                {subQuestions.map((question: DDQuestion) => (
                                  <div key={question.id} className="px-4 py-3 hover:bg-white transition-colors">
                                    <div className="flex items-start gap-3">
                                      <div className="text-xs text-gray-400 flex-shrink-0">Q{question.no}</div>
                                      <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-3 mb-2">
                                          <div className="text-xs text-gray-900 flex-1">{question.questionText}</div>
                                          <div className="flex items-center gap-2 flex-shrink-0">
                                            <QuestionStatusBadge status={question.status} />
                                            <button
                                              onClick={() => onViewQuestion(question)}
                                              className="p-1 hover:bg-gray-200 rounded transition-colors"
                                              title="View details"
                                            >
                                              <Eye size={14} className="text-gray-600" />
                                            </button>
                                            <div className="relative" data-menu-id={question.id}>
                                              <button
                                                onClick={(e) => {
                                                  e.stopPropagation();
                                                  onToggleQuestionMenu(question.id);
                                                }}
                                                className={`p-1 rounded transition-colors ${
                                                  openQuestionMenuId === question.id
                                                    ? 'bg-purple-100 text-purple-700'
                                                    : 'hover:bg-gray-200 text-gray-600'
                                                }`}
                                              >
                                                <MoreVertical size={14} />
                                              </button>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="flex items-center gap-3 text-xs text-gray-500">
                                          <span>{question.owner}</span>
                                          {question.responseDate && (
                                            <>
                                              <span>•</span>
                                              <span>Response: {question.responseDate}</span>
                                            </>
                                          )}
                                          {question.sentDate && !question.responseDate && (
                                            <>
                                              <span>•</span>
                                              <span>Sent: {question.sentDate}</span>
                                            </>
                                          )}
                                        </div>
                                        {question.founderResponse && (
                                          <div className="mt-2 text-xs text-gray-700 bg-green-50 px-3 py-2 rounded-lg border-l-2 border-green-400 relative">
                                            <div className="pr-24">
                                              <strong>Founder Response:</strong> {question.founderResponse.substring(0, 150)}
                                              {question.founderResponse.length > 150 && '...'}
                                            </div>
                                            <div className="absolute bottom-2 right-2 flex items-center gap-1">
                                              <button
                                                className="p-1 rounded hover:bg-green-100 text-gray-500 hover:text-purple-600 transition-colors"
                                                title="Add Note"
                                              >
                                                <PenLine size={14} />
                                              </button>
                                              <button
                                                className="p-1 rounded hover:bg-green-100 text-gray-500 hover:text-purple-600 transition-colors"
                                                title="Add Comment"
                                              >
                                                <MessageCircle size={14} />
                                              </button>
                                              <button
                                                className="p-1 rounded hover:bg-green-100 text-gray-500 hover:text-purple-600 transition-colors"
                                                title="Add Next Action"
                                              >
                                                <ArrowRight size={14} />
                                              </button>
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    // Render direct questions for other categories
                    <div className="divide-y divide-gray-100">
                      {(category.questions || []).map((question: DDQuestion) => (
                        <div key={question.id} className="p-4 hover:bg-gray-50 transition-colors">
                          <div className="flex items-start gap-3">
                            <div className="text-xs text-gray-400 flex-shrink-0">Q{question.no}</div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-3 mb-2">
                                <div className="text-xs text-gray-900 flex-1">{question.questionText}</div>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                  <QuestionStatusBadge status={question.status} />
                                  <button
                                    onClick={() => onViewQuestion(question)}
                                    className="p-1 hover:bg-gray-200 rounded transition-colors"
                                    title="View details"
                                  >
                                    <Eye size={14} className="text-gray-600" />
                                  </button>
                                  <div className="relative" data-menu-id={question.id}>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        onToggleQuestionMenu(question.id);
                                      }}
                                      className={`p-1 rounded transition-colors ${
                                        openQuestionMenuId === question.id
                                          ? 'bg-purple-100 text-purple-700'
                                          : 'hover:bg-gray-200 text-gray-600'
                                      }`}
                                    >
                                      <MoreVertical size={14} />
                                    </button>
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-3 text-xs text-gray-500">
                                <span>{question.owner}</span>
                                {question.responseDate && (
                                  <>
                                    <span>•</span>
                                    <span>Response: {question.responseDate}</span>
                                  </>
                                )}
                                {question.sentDate && !question.responseDate && (
                                  <>
                                    <span>•</span>
                                    <span>Sent: {question.sentDate}</span>
                                  </>
                                )}
                              </div>
                              {question.founderResponse && (
                                <div className="mt-2 text-xs text-gray-700 bg-green-50 px-3 py-2 rounded-lg border-l-2 border-green-400 relative">
                                  <div className="pr-24">
                                    <strong>Founder Response:</strong> {question.founderResponse.substring(0, 150)}
                                    {question.founderResponse.length > 150 && '...'}
                                  </div>
                                  <div className="absolute bottom-2 right-2 flex items-center gap-1">
                                    <button
                                      className="p-1 rounded hover:bg-green-100 text-gray-500 hover:text-purple-600 transition-colors"
                                      title="Add Note"
                                    >
                                      <PenLine size={14} />
                                    </button>
                                    <button
                                      className="p-1 rounded hover:bg-green-100 text-gray-500 hover:text-purple-600 transition-colors"
                                      title="Add Comment"
                                    >
                                      <MessageCircle size={14} />
                                    </button>
                                    <button
                                      className="p-1 rounded hover:bg-green-100 text-gray-500 hover:text-purple-600 transition-colors"
                                      title="Add Next Action"
                                    >
                                      <ArrowRight size={14} />
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
