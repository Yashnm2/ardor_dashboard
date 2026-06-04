import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft, Globe, MapPin, Calendar, User, ExternalLink,
  MessageSquare, Upload, CheckSquare, FileText, ArrowRight,
  Star, Flag, ClipboardList, TrendingUp, Shield, Users, Briefcase,
  DollarSign, BarChart3, ChevronLeft, ChevronRight, Maximize2,
  Pencil, MessageCircle, Link as LinkIcon, Download, Search,
  Filter, MoreHorizontal, Plus, CheckCircle2, AlertCircle, Clock,
  PieChart, Rocket, Target, Zap, ShieldCheck, ThumbsUp, ThumbsDown,
  Minus, FileUp, Edit2, Mail, Phone, X
} from 'lucide-react';
import { type Founder, type Company } from './mockData';
import { useData } from '../context/DataContext';
import { StatusBadge, RiskBadge, ScoreBadge } from './StatusBadge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MarketContentEditor } from './MarketContentEditor';
import { MarketCommentBox } from './MarketCommentBox';
import { TractionSection } from './sections/TractionSection';
import { CompetitiveLandscapeSection, type CompetitorRow } from './sections/CompetitiveLandscapeSection';
import { FundingSection, type RoundTerm, type CapTableRow, type UseOfFundsRow, type FundingHistoryRow } from './sections/FundingSection';
import { ExitOpportunitiesSection } from './sections/ExitOpportunitiesSection';
import { DocumentsSection, type Document } from './sections/DocumentsSection';
import { MeetingsSection, type Meeting } from './sections/MeetingsSection';
import { MemoSection } from './sections/MemoSection';
import { RecommendationNextStepsSection, type Condition, type Task } from './sections/RecommendationNextStepsSection';

interface CompanyDetailProps {
  companyId: string;
  onBack: () => void;
}

const SECTIONS = [
  { id: 'summary', label: 'Company Summary', icon: <FileText size={14} /> },
  { id: 'team', label: 'Management Team', icon: <Users size={14} /> },
  { id: 'product', label: 'Product / Tech Solution', icon: <Zap size={14} /> },
  { id: 'market', label: 'Market', icon: <Globe size={14} /> },
  { id: 'business-model', label: 'Business Model', icon: <Briefcase size={14} /> },
  { id: 'traction', label: 'Traction & Milestones', icon: <TrendingUp size={14} /> },
  { id: 'gtm', label: 'Go To Market', icon: <Rocket size={14} /> },
  { id: 'competition', label: 'Competitive Landscape', icon: <Target size={14} /> },
  { id: 'funding', label: 'Investment Needs and Funding', icon: <DollarSign size={14} /> },
  { id: 'exit', label: 'Exit Opportunities', icon: <ExternalLink size={14} /> },
  { id: 'news', label: 'News', icon: <Flag size={14} /> },
  { id: 'documents', label: 'Documents', icon: <FileText size={14} /> },
  { id: 'meetings', label: 'Meetings', icon: <Calendar size={14} /> },
  { id: 'memo', label: 'Investment Memo', icon: <ShieldCheck size={14} /> },
  { id: 'next-steps', label: 'Recommendation & Next Steps', icon: <CheckCircle2 size={14} /> },
];

// --- Reusable Components ---

function SectionCard({
  title,
  subtitle,
  children,
  source = "6igma Analysis",
  date = "May 2026",
  isEditable = true,
  className = ""
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  source?: string;
  date?: string;
  isEditable?: boolean;
  className?: string;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [isCommenting, setIsCommenting] = useState(false);
  const [editTab, setEditTab] = useState<'write' | 'preview'>('write');
  const [comment, setComment] = useState("");

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md ${className}`}>
      <div className="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
        <div>
          <h3 className="text-xs font-bold text-gray-900">{title}</h3>
          {subtitle && <span className="text-[9px] uppercase tracking-wider text-purple-600 font-semibold">{subtitle}</span>}
        </div>
      </div>

      <div className="px-5 py-4">
        {isEditing ? (
          <div className="space-y-3">
            <div className="flex gap-4 border-b border-gray-100">
              <button
                onClick={() => setEditTab('write')}
                className={`pb-2 text-[10px] font-medium transition-colors ${editTab === 'write' ? 'border-b-2 border-purple-600 text-purple-600' : 'text-gray-400'}`}
              >
                Write
              </button>
              <button
                onClick={() => setEditTab('preview')}
                className={`pb-2 text-[10px] font-medium transition-colors ${editTab === 'preview' ? 'border-b-2 border-purple-600 text-purple-600' : 'text-gray-400'}`}
              >
                Preview
              </button>
            </div>
            {editTab === 'write' ? (
              <textarea
                className="w-full h-28 p-3 text-[11px] border border-gray-200 rounded-lg focus:ring-1 focus:ring-purple-500 focus:outline-none"
                placeholder="Type your insights here..."
                defaultValue={typeof children === 'string' ? children : ""}
              />
            ) : (
              <div className="min-h-[7rem] text-[11px] text-gray-600 leading-relaxed">
                {typeof children === 'string' ? children : "Preview not available for structured data."}
              </div>
            )}
            <div className="flex justify-end gap-2">
              <button onClick={() => setIsEditing(false)} className="px-3 py-1.5 text-[10px] text-gray-500 hover:bg-gray-50 rounded-lg">Cancel</button>
              <button onClick={() => setIsEditing(false)} className="px-3 py-1.5 text-[10px] text-white rounded-lg" style={{ background: '#7030A0' }}>Save Changes</button>
            </div>
          </div>
        ) : (
          <div className="text-[11px] text-gray-600 leading-relaxed">
            {children}
          </div>
        )}

        {isCommenting && (
          <div className="mt-3 pt-3 border-t border-gray-50 space-y-2 animate-in fade-in slide-in-from-top-2">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full p-3 text-[11px] border border-gray-200 rounded-lg focus:ring-1 focus:ring-purple-500 focus:outline-none"
              placeholder="Type your comment here..."
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setIsCommenting(false)} className="px-3 py-1.5 text-[10px] text-gray-500 hover:bg-gray-50 rounded-lg">Cancel</button>
              <button onClick={() => setIsCommenting(false)} className="px-3 py-1.5 text-[10px] text-white rounded-lg" style={{ background: '#7030A0' }}>Post Comment</button>
            </div>
          </div>
        )}
      </div>

      <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[9px] text-gray-400">
          <span className="bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded font-medium">{source}</span>
          <span>•</span>
          <span>{date}</span>
        </div>
        <div className="flex items-center gap-3">
          {isEditable && (
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center gap-1 text-[9px] font-semibold text-gray-500 hover:text-purple-600 transition-colors"
            >
              <Pencil size={11} /> Edit
            </button>
          )}
          <button
            onClick={() => setIsCommenting(!isCommenting)}
            className="flex items-center gap-1 text-[9px] font-semibold text-gray-500 hover:text-purple-600 transition-colors"
          >
            <MessageCircle size={11} /> Comment
          </button>
        </div>
      </div>
    </div>
  );
}

function DataRow({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
      <span className="text-[10px] text-gray-500">{label}</span>
      <span className={`text-[10px] font-medium ${highlight ? 'text-purple-600' : 'text-gray-900'}`}>{value}</span>
    </div>
  );
}

function LifecycleTimeline() {
  const steps = [
    { label: 'Sourced', status: 'completed' },
    { label: 'Intro Call', status: 'completed' },
    { label: 'Pre-Memo', status: 'completed' },
    { label: 'Group Call', status: 'completed' },
    { label: 'DD Started', status: 'current' },
    { label: 'DD Completed', status: 'pending' },
    { label: 'IC Review', status: 'pending' },
    { label: 'IC Decision', status: 'pending' },
    { label: 'Invested', status: 'pending' },
  ];

  const row1 = steps.slice(0, 5);
  const row2 = steps.slice(5);

  const renderSteps = (stepList: typeof steps, startIdx: number) => (
    <div className="flex items-center justify-center">
      {stepList.map((step, idx) => {
        const globalIdx = startIdx + idx;
        return (
          <React.Fragment key={step.label}>
            <div className="flex flex-col items-center gap-1.5">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center border-2 transition-all ${
                step.status === 'completed' ? 'bg-green-50 border-green-500 text-green-500' :
                step.status === 'current' ? 'bg-purple-50 border-purple-500 text-purple-500 ring-2 ring-purple-100' :
                'bg-white border-gray-200 text-gray-300'
              }`}>
                {step.status === 'completed' ? <CheckCircle2 size={10} /> : <span className="text-[9px] font-bold">{globalIdx + 1}</span>}
              </div>
              <span className={`text-[9px] font-medium whitespace-nowrap ${step.status === 'current' ? 'text-purple-600' : 'text-gray-500'}`}>{step.label}</span>
            </div>
            {idx < stepList.length - 1 && (
              <div className={`h-[1.5px] w-6 mx-0.5 mb-4 ${step.status === 'completed' ? 'bg-green-500' : 'bg-gray-100'}`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );

  return (
    <div className="py-3 space-y-3">
      {renderSteps(row1, 0)}
      {renderSteps(row2, 5)}
    </div>
  );
}

function FounderCard({ founder }: { founder: Founder }) {
  return (
    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 flex gap-4 transition-all hover:bg-white hover:border-purple-200 hover:shadow-sm">
      <div className="w-16 h-16 rounded-xl overflow-hidden bg-purple-100 flex-shrink-0">
        <ImageWithFallback
          src={`https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop`}
          alt={founder.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h4 className="text-xs font-bold text-gray-900">{founder.name}</h4>
          <a href="#" className="text-gray-400 hover:text-[#0077B5] transition-colors"><ExternalLink size={12} /></a>
        </div>
        <p className="text-[10px] text-purple-600 font-medium mb-2">{founder.role}</p>
        <p className="text-[10px] text-gray-500 leading-relaxed mb-3 line-clamp-3">{founder.background}</p>
        <div className="flex gap-2 flex-wrap">
          <span className="text-[9px] bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-medium">Technical Depth</span>
          <span className="text-[9px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">Prior Exit</span>
        </div>
      </div>
    </div>
  );
}

function ScoreRow({ label, score, insight }: { label: string; score: number; insight?: string }) {
  const pct = (score / 10) * 100;
  const color = score >= 8.5 ? '#005128' : score >= 7 ? '#F59E0B' : '#EF4444';
  return (
    <div className="py-3 border-b border-gray-50 last:border-0">
      <div className="flex items-center gap-4">
        <span className="text-[11px] text-gray-600 font-medium w-28 md:w-32">{label}</span>
        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${pct}%`, background: color }} />
        </div>
        <div className="w-12 text-right">
          <span className="text-xs font-bold" style={{ color }}>{score.toFixed(1)}</span>
        </div>
      </div>
      {insight && (
        <p className="text-[10px] text-gray-500 mt-2 ml-0 md:ml-[9rem] italic leading-relaxed">{insight}</p>
      )}
    </div>
  );
}

function ToDoCard() {
  const [tasks, setTasks] = useState([
    { text: 'Clarify revenue split and unit economics', owner: 'Sarah', due: 'Jun 5', priority: 'high', done: false },
    { text: 'Request missing customer contracts', owner: 'Mike', due: 'Jun 7', priority: 'medium', done: false },
    { text: 'Review CAC / LTV by customer segment', owner: 'Emma', due: 'Jun 10', priority: 'medium', done: true },
    { text: 'Confirm regulatory requirements', owner: 'David', due: 'Jun 12', priority: 'low', done: false },
  ]);

  const handleToggleTask = (index: number) => {
    setTasks(prev => prev.map((task, i) =>
      i === index ? { ...task, done: !task.done } : task
    ));
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
        <div>
          <h3 className="text-xs font-bold text-gray-900">To-Dos</h3>
          <span className="text-[9px] text-gray-500">{tasks.filter(t => !t.done).length} active</span>
        </div>
        <button className="text-[10px] font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1">
          <Plus size={10} /> Add To-Do
        </button>
      </div>
      <div className="px-5 py-4 space-y-3">
        {tasks.map((task, i) => (
          <div key={i} className="flex items-start gap-2">
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => handleToggleTask(i)}
              className="mt-0.5 cursor-pointer"
            />
            <div className="flex-1 min-w-0">
              <p className={`text-[10px] ${task.done ? 'line-through text-gray-400' : 'text-gray-700'}`}>{task.text}</p>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className="text-[9px] text-gray-400">{task.owner}</span>
                <span className="text-[9px] text-gray-300">•</span>
                <span className="text-[9px] text-gray-400">{task.due}</span>
                {task.priority === 'high' && !task.done && (
                  <span className="text-[8px] bg-red-50 text-red-600 px-1.5 py-0.5 rounded font-medium">High</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NotesCard() {
  const notes = [
    { text: 'Strong technical founder with deep domain expertise', author: 'Sarah L.', date: 'May 28', source: 'Meeting Note' },
    { text: 'Concerns about customer concentration risk', author: 'Mike T.', date: 'May 29', source: '6igma Analysis' },
    { text: 'Impressive product demo and roadmap clarity', author: 'Emma K.', date: 'May 30', source: 'Meeting Note' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
        <div>
          <h3 className="text-xs font-bold text-gray-900">Notes</h3>
          <span className="text-[9px] text-gray-500">{notes.length} notes</span>
        </div>
        <button className="text-[10px] font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1">
          <Plus size={10} /> Add Note
        </button>
      </div>
      <div className="px-5 py-4 space-y-3">
        {notes.map((note, i) => (
          <div key={i} className="border-b border-gray-50 last:border-0 pb-3 last:pb-0">
            <p className="text-[10px] text-gray-700 mb-1.5">{note.text}</p>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[9px] text-gray-500">{note.author}</span>
              <span className="text-[9px] text-gray-300">•</span>
              <span className="text-[9px] text-gray-400">{note.date}</span>
              <span className="text-[8px] bg-purple-50 text-purple-600 px-1.5 py-0.5 rounded font-medium">{note.source}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VotesCard() {
  const votes = [
    { voter: 'Sarah L.', vote: 'yes', comment: 'Strong team and market fit', date: 'May 30' },
    { voter: 'Mike T.', vote: 'maybe', comment: 'Need more traction data', date: 'May 29' },
    { voter: 'Emma K.', vote: 'yes', comment: 'Compelling opportunity', date: 'May 30' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-5 py-3 border-b border-gray-50">
        <h3 className="text-xs font-bold text-gray-900">Votes</h3>
        <span className="text-[9px] text-gray-500">Preliminary team sentiment</span>
      </div>
      <div className="px-5 py-4">
        <div className="flex gap-2 mb-4">
          <button className="flex-1 py-2 px-3 rounded-lg border border-red-200 bg-red-50 text-red-700 text-[10px] font-bold hover:bg-red-100 transition-colors">
            No
          </button>
          <button className="flex-1 py-2 px-3 rounded-lg border border-yellow-200 bg-yellow-50 text-yellow-700 text-[10px] font-bold hover:bg-yellow-100 transition-colors">
            Maybe
          </button>
          <button className="flex-1 py-2 px-3 rounded-lg border border-green-200 bg-green-50 text-green-700 text-[10px] font-bold hover:bg-green-100 transition-colors">
            Yes
          </button>
        </div>
        <div className="space-y-3">
          {votes.map((v, i) => (
            <div key={i} className="border-b border-gray-50 last:border-0 pb-3 last:pb-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="text-[10px] font-bold text-gray-900">{v.voter}</span>
                <span className={`text-[8px] px-1.5 py-0.5 rounded font-bold ${
                  v.vote === 'yes' ? 'bg-green-100 text-green-700' :
                  v.vote === 'maybe' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>{v.vote.toUpperCase()}</span>
                <span className="text-[9px] text-gray-400 ml-auto">{v.date}</span>
              </div>
              <p className="text-[10px] text-gray-600 italic">"{v.comment}"</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PitchDeckCard() {
  const [hasFile, setHasFile] = useState(true);

  if (!hasFile) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-50">
          <h3 className="text-xs font-bold text-gray-900">Pitch Deck</h3>
        </div>
        <div className="px-5 py-8 text-center">
          <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center mx-auto mb-3">
            <FileUp size={20} className="text-purple-600" />
          </div>
          <p className="text-[10px] text-gray-500 mb-4">No pitch deck attached</p>
          <button className="text-[10px] font-bold text-purple-600 hover:text-purple-700">Attach File</button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-5 py-3 border-b border-gray-50">
        <h3 className="text-xs font-bold text-gray-900">Pitch Deck</h3>
      </div>
      <div className="px-5 py-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
            <FileText size={18} className="text-red-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-bold text-gray-900 truncate">FinVault_Pitch_Deck_2026.pdf</p>
            <div className="flex items-center gap-2 mt-0.5 flex-wrap">
              <span className="text-[9px] text-gray-400">PDF</span>
              <span className="text-[9px] text-gray-300">•</span>
              <span className="text-[9px] text-gray-400">2.4 MB</span>
              <span className="text-[9px] text-gray-300">•</span>
              <span className="text-[9px] text-gray-400">May 25, 2026</span>
              <span className="text-[8px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded font-medium">Reviewed</span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          <button className="flex-1 sm:flex-initial py-1.5 px-3 text-[10px] font-bold text-purple-600 border border-purple-200 rounded-lg hover:bg-purple-50 transition-colors">
            Open
          </button>
          <button className="flex-1 sm:flex-initial py-1.5 px-3 text-[10px] font-bold text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            Replace
          </button>
          <button className="py-1.5 px-3 text-[10px] font-bold text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Download size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Main Component ---

export function CompanyDetail({ companyId, onBack }: CompanyDetailProps) {
  const { companies } = useData();
  const [activeSection, setActiveSection] = useState('summary');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Management Team states
  const [founderDrawerOpen, setFounderDrawerOpen] = useState(false);
  const [selectedFounder, setSelectedFounder] = useState<'fabio' | 'margherita' | null>(null);
  const [addNoteModalOpen, setAddNoteModalOpen] = useState(false);
  const [noteTypeFilter, setNoteTypeFilter] = useState<'all' | 'observation' | 'concern' | 'next-action'>('all');
  const [noteMenuOpen, setNoteMenuOpen] = useState<number | null>(null);

  // Product section states
  const [productDrawerOpen, setProductDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<'essential' | 'monolith' | 'zenith' | null>(null);

  // Market section states
  type MarketCardType = 'segment' | 'industry' | 'tam-sam-som' | 'value-chain' | 'trends' | null;
  const [editingMarketCard, setEditingMarketCard] = useState<MarketCardType>(null);
  const [marketEditTab, setMarketEditTab] = useState<'write' | 'preview'>('write');
  const [marketEditContent, setMarketEditContent] = useState('');
  const [marketCommentOpen, setMarketCommentOpen] = useState<MarketCardType>(null);
  const [marketCommentText, setMarketCommentText] = useState('');

  // Business Model section states
  type BusinessModelCardType = 'overview' | 'pricing' | 'partners' | 'customers' | null;
  const [editingBusinessCard, setEditingBusinessCard] = useState<BusinessModelCardType>(null);
  const [businessEditContent, setBusinessEditContent] = useState('');
  const [businessCommentOpen, setBusinessCommentOpen] = useState<BusinessModelCardType>(null);
  const [businessNoteMenuOpen, setBusinessNoteMenuOpen] = useState<number | null>(null);

  type GTMCardType = 'overview' | 'acquisition' | 'partnerships' | 'strategy' | null;
  const [editingGTMCard, setEditingGTMCard] = useState<GTMCardType>(null);
  const [gtmEditContent, setGTMEditContent] = useState('');
  const [gtmCommentOpen, setGTMCommentOpen] = useState<GTMCardType>(null);

  type TractionCardType = 'metrics' | 'trends' | 'milestones' | 'performance' | null;
  const [editingTractionCard, setEditingTractionCard] = useState<TractionCardType>(null);
  const [tractionCommentOpen, setTractionCommentOpen] = useState<TractionCardType>(null);
  const [trendSummaryStatus, setTrendSummaryStatus] = useState<'draft' | 'approved'>('draft');
  const [financialSummaryStatus, setFinancialSummaryStatus] = useState<'draft' | 'approved'>('draft');
  const [milestonesEditContent, setMilestonesEditContent] = useState('');

  // Competitive Landscape section states
  const [competitors, setCompetitors] = useState<CompetitorRow[]>([
    {
      id: 'comp-1',
      companyName: 'Sleepify',
      companyType: 'Current Company',
      hq: 'Los Angeles, CA',
      website: 'sleepify.com',
      solution: 'Premium DTC mattress platform',
      productOfferings: 'Mattresses, pillows, bedding accessories',
      marketServed: 'US urban consumers',
      businessModel: 'Direct-to-consumer e-commerce + showrooms',
      foundedYear: '2019',
      fundingStatus: 'Series A',
      totalFunding: '$12M',
      keyDifferentiation: 'Premium materials, 120-day trial, physical showrooms',
      source: 'Company Data',
      lastUpdated: '01 Jun 2026',
      notes: 'Current investment target',
      isCurrent: true
    },
    {
      id: 'comp-2',
      companyName: 'DreamRest',
      companyType: 'Direct Competitor',
      hq: 'San Francisco, CA',
      website: 'dreamrest.com',
      solution: 'Online mattress retailer',
      productOfferings: 'Mattresses, bed frames, sleep accessories',
      marketServed: 'US nationwide',
      businessModel: 'Direct-to-consumer e-commerce',
      foundedYear: '2017',
      fundingStatus: 'Series B',
      totalFunding: '$45M',
      keyDifferentiation: 'Lower price point, aggressive online marketing',
      source: 'Market Research',
      lastUpdated: '15 May 2026',
      notes: ''
    },
    {
      id: 'comp-3',
      companyName: 'Casper',
      companyType: 'Market Leader',
      hq: 'New York, NY',
      website: 'casper.com',
      solution: 'Sleep products platform',
      productOfferings: 'Mattresses, pillows, furniture, sleep tech',
      marketServed: 'US & Canada',
      businessModel: 'DTC + retail partnerships',
      foundedYear: '2014',
      fundingStatus: 'Public (IPO 2020)',
      totalFunding: '$340M+',
      keyDifferentiation: 'Brand recognition, retail presence, product breadth',
      source: 'Public filings',
      lastUpdated: '20 May 2026',
      notes: 'Acquired by Durational Capital in 2021'
    },
    {
      id: 'comp-4',
      companyName: 'Purple',
      companyType: 'Direct Competitor',
      hq: 'Lehi, UT',
      website: 'purple.com',
      solution: 'Mattress & sleep products',
      productOfferings: 'Mattresses, pillows, cushions, bases',
      marketServed: 'US nationwide',
      businessModel: 'DTC + retail',
      foundedYear: '2015',
      fundingStatus: 'Public (NASDAQ: PRPL)',
      totalFunding: '$170M',
      keyDifferentiation: 'Proprietary Hyper-Elastic Polymer material',
      source: 'Public filings',
      lastUpdated: '18 May 2026',
      notes: 'Strong focus on material innovation'
    },
    {
      id: 'comp-5',
      companyName: 'Helix Sleep',
      companyType: 'Direct Competitor',
      hq: 'New York, NY',
      website: 'helixsleep.com',
      solution: 'Personalized mattress platform',
      productOfferings: 'Customized mattresses, pillows, bedding',
      marketServed: 'US nationwide',
      businessModel: 'Direct-to-consumer e-commerce',
      foundedYear: '2015',
      fundingStatus: 'Private',
      totalFunding: '$22M',
      keyDifferentiation: 'Personalization quiz, customized mattresses',
      source: 'Market Research',
      lastUpdated: '10 May 2026',
      notes: 'Focus on customization and couples'
    }
  ]);

  const [competitorSearch, setCompetitorSearch] = useState('');
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [pasteModalOpen, setPasteModalOpen] = useState(false);
  const [columnModalOpen, setColumnModalOpen] = useState(false);
  const [editingCell, setEditingCell] = useState<{ rowId: string; field: string } | null>(null);
  const [rowMenuOpen, setRowMenuOpen] = useState<string | null>(null);
  const [rowDetailDrawer, setRowDetailDrawer] = useState<string | null>(null);

  // Funding section states
  type FundingCardType = 'offering' | 'captable' | 'useoffunds' | 'history' | null;
  const [editingFundingCard, setEditingFundingCard] = useState<FundingCardType>(null);
  const [fundingEditContent, setFundingEditContent] = useState('');
  const [fundingCommentOpen, setFundingCommentOpen] = useState<FundingCardType>(null);
  const [capTableView, setCapTableView] = useState<'current' | 'proforma'>('current');
  const [fundingImportModalOpen, setFundingImportModalOpen] = useState(false);
  const [fundingPasteModalOpen, setFundingPasteModalOpen] = useState(false);

  const [roundTerms, setRoundTerms] = useState<RoundTerm[]>([
    { id: 'rt-1', term: 'Round Size / Amount Being Raised', currentInfo: 'US$2.0M', statusNote: 'Demo Data' },
    { id: 'rt-2', term: 'Target Close', currentInfo: '', statusNote: 'To Confirm' },
    { id: 'rt-3', term: 'Instrument', currentInfo: 'SAFE', statusNote: 'Demo Data' },
    { id: 'rt-4', term: 'Valuation Cap', currentInfo: 'US$10.0M', statusNote: 'Demo Data' },
    { id: 'rt-5', term: 'Discount', currentInfo: '20%', statusNote: 'Demo Data' },
    { id: 'rt-6', term: 'Lead / Key Co-investors', currentInfo: '', statusNote: 'To Confirm' },
    { id: 'rt-7', term: 'Committed Investors', currentInfo: '', statusNote: 'To Confirm' },
    { id: 'rt-8', term: 'Total Committed Amount', currentInfo: '', statusNote: 'To Confirm' },
    { id: 'rt-9', term: 'Remaining Room for 6igma', currentInfo: '', statusNote: 'Priority Information', isHighlighted: true }
  ]);

  const [capTableRows, setCapTableRows] = useState<CapTableRow[]>([
    { id: 'ct-1', shareholderName: 'Founders', shareholderType: 'Founder', shares: '', ownershipPct: '72.0%', securityType: 'Ordinary Shares', notes: 'Demo Data' },
    { id: 'ct-2', shareholderName: 'Employee Option Pool', shareholderType: 'ESOP', shares: '', ownershipPct: '10.0%', securityType: 'Options', notes: 'Demo Data' },
    { id: 'ct-3', shareholderName: 'Existing Investors', shareholderType: 'Investor', shares: '', ownershipPct: '18.0%', securityType: 'Preferred / SAFE Converted', notes: 'Individual breakdown missing' }
  ]);

  const [useOfFundsRows, setUseOfFundsRows] = useState<UseOfFundsRow[]>([
    { id: 'uof-1', category: 'Product / Technology', amount: '', percentage: '35%', purpose: 'Core product development', status: 'Demo Data' },
    { id: 'uof-2', category: 'Sales & Marketing', amount: '', percentage: '30%', purpose: 'Customer acquisition', status: 'Demo Data' },
    { id: 'uof-3', category: 'Regulatory / Compliance', amount: '', percentage: '15%', purpose: 'Legal and compliance readiness', status: 'Demo Data' },
    { id: 'uof-4', category: 'Key Hiring', amount: '', percentage: '10%', purpose: 'Critical team expansion', status: 'Demo Data' },
    { id: 'uof-5', category: 'Operations / Working Capital', amount: '', percentage: '10%', purpose: 'Operating execution', status: 'Demo Data' }
  ]);

  const [fundingHistoryRows, setFundingHistoryRows] = useState<FundingHistoryRow[]>([
    { id: 'fh-1', date: '2026', round: 'Current Round', amountRaised: 'US$2.0M Target', instrument: 'SAFE', valuationCap: 'US$10.0M Cap', investors: '', status: 'In Progress' },
    { id: 'fh-2', date: '2025', round: 'Pre-Seed', amountRaised: 'US$500K', instrument: 'SAFE', valuationCap: '', investors: 'Existing Investors', status: 'Closed' },
    { id: 'fh-3', date: '2024', round: 'Angel', amountRaised: 'US$150K', instrument: 'Equity', valuationCap: '', investors: 'Angel Investors', status: 'Closed' }
  ]);

  // Exit Opportunities section states
  const [exitEditing, setExitEditing] = useState(false);
  const [exitCommentOpen, setExitCommentOpen] = useState(false);
  const [exitContent, setExitContent] = useState({
    exitOptions: `1. **Strategic Acquisition by Large Industry Platforms**

A scaled industry platform may acquire the company to strengthen its product offering, expand into a new customer segment or deepen its operating infrastructure.

Potential acquirer categories:

* Large global industry platforms
* Regional category leaders
* Established companies seeking product or technology capability

2. **Acquisition by Distribution or Ecosystem Players**

Companies that already own distribution, customer relationships or adjacent infrastructure may consider acquiring the business to improve margin capture and accelerate expansion.

Potential strategic rationale:

* Internalise a key product or service capability
* Expand cross-selling opportunities
* Improve operating efficiency
* Strengthen market positioning

3. **Acquisition by Technology or Product-Led Companies**

A larger technology or product company may acquire the business to integrate its solution into a broader platform or bundle it with existing offerings.

Potential strategic rationale:

* Add differentiated product capability
* Strengthen data or workflow advantage
* Expand enterprise or consumer distribution

4. **Secondary Liquidity in a Later Funding Round**

If the company reaches meaningful commercial scale and demonstrates repeatable growth, early investors may obtain partial liquidity through a later-stage secondary transaction.

Conditions Required:

* Strong revenue growth
* Stable unit economics
* Clear market leadership signal
* Sufficient later-stage investor demand

5. **IPO or Long-Term Public Market Path**

An IPO may be a possible long-term outcome only if the company achieves material scale, durable margins and market leadership.

Current Status:

* Long-term possibility only
* Near-term feasibility: Missing Data

Missing Information:

* Named potential acquirers
* Comparable transactions
* Founder preferred exit route
* Expected exit timing
* Required scale or valuation threshold
* Relevant strategic buyer discussions`,
    foundersAspiration: `"The founders' long-term aspiration has not yet been directly confirmed. Based on the company's growth strategy, the business appears to be aiming to build a scalable category-leading platform that could become strategically relevant to larger industry or ecosystem players."

Strategic Signals Mentioned:

* Product or platform expansion
* Broader customer or geographic reach
* Increased commercial scale
* Potential strategic relevance to larger market participants

Missing Information:

* Founder-confirmed exit preference
* Target exit timeline
* IPO ambition
* Strategic buyer discussions
* Willingness to consider partial secondary liquidity`,
    foundersAspirationStatus: 'Inferred from Strategy' as 'Founder Confirmed' | 'Inferred from Strategy' | 'Missing Data',
    sixigmaView: `"While several long-term outcomes may be possible, the most realistic exit routes should be assessed based on the company's ability to achieve repeatable commercial growth, defensible positioning and strategic relevance to potential acquirers."

**Most Realistic Exit Paths:**

* **Strategic M&A:** Most plausible if the company proves scalable commercial adoption and becomes relevant to larger strategic platforms.
* **Secondary Liquidity:** Potentially achievable in a later funding round if the company demonstrates strong growth, credible unit economics and continued investor demand.
* **IPO:** Possible only as a long-term outcome and currently not supported by sufficient evidence.

Key Conditions to Validate:

* Repeatable revenue or usage growth
* Sustainable margin or unit economics
* Strategic buyer relevance
* Comparable exit transactions
* Founder alignment on exit route
* Clear path to later-stage financing or strategic acquisition

Missing Information:

* Comparable M&A transactions
* Potential acquirer mapping
* Exit valuation framework
* Timing assumptions
* Founder preference
* Evidence of strategic inbound interest`,
    sourceType: '6igma Analysis' as 'Company Data' | '6igma Analysis' | 'External Source',
    sourceReference: '',
    lastUpdated: '01 Jun 2026'
  });

  // Documents & Meetings section states
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: 'doc-1',
      name: 'Company Pitch Deck_2026.pdf',
      category: 'Pitch Deck',
      fileSource: 'SharePoint',
      relatedStage: 'Initial Assessment',
      addedDate: '20 May 2026',
      reviewStatus: 'Reviewed',
      reviewer: 'Amara Diallo',
      relatedItem: '—',
      notes: 'Latest company deck'
    },
    {
      id: 'doc-2',
      name: 'Financial Model_v3.xlsx',
      category: 'Financials',
      fileSource: 'OneDrive',
      relatedStage: 'Due Diligence',
      addedDate: '25 May 2026',
      reviewStatus: 'In Review',
      reviewer: 'James Okonkwo',
      relatedItem: 'Linked to DD',
      notes: 'Revenue assumptions pending review'
    },
    {
      id: 'doc-3',
      name: 'Cap Table_Current.xlsx',
      category: 'Cap Table',
      fileSource: 'SharePoint',
      relatedStage: 'Due Diligence',
      addedDate: '27 May 2026',
      reviewStatus: 'Issue Found',
      reviewer: 'Amara Diallo',
      relatedItem: 'Linked to DD',
      notes: 'Clarification required'
    },
    {
      id: 'doc-4',
      name: 'Product Demo Recording.mp4',
      category: 'Product',
      fileSource: 'Google Drive',
      relatedStage: 'Group Call',
      addedDate: '22 May 2026',
      reviewStatus: 'Reviewed',
      reviewer: 'Fatima Sy',
      relatedItem: 'Meeting Attachment',
      notes: 'Demo recording'
    },
    {
      id: 'doc-5',
      name: 'Signed SAFE Agreement.pdf',
      category: 'Legal / Investment',
      fileSource: 'SharePoint',
      relatedStage: 'Closing',
      addedDate: 'Missing Data',
      reviewStatus: 'Pending Review',
      reviewer: 'Missing Data',
      relatedItem: '—',
      notes: 'Missing Data'
    },
    {
      id: 'doc-6',
      name: 'Customer Contracts_Sample.pdf',
      category: 'Commercial Contract',
      fileSource: 'OneDrive',
      relatedStage: 'Due Diligence',
      addedDate: '28 May 2026',
      reviewStatus: 'Reviewed',
      reviewer: 'James Okonkwo',
      relatedItem: 'Linked to DD',
      notes: 'Key customer agreements'
    },
    {
      id: 'doc-7',
      name: 'Technology Stack Overview.pdf',
      category: 'Product / Technology',
      fileSource: 'Google Drive',
      relatedStage: 'Due Diligence',
      addedDate: '26 May 2026',
      reviewStatus: 'In Review',
      reviewer: 'Fatima Sy',
      relatedItem: '—',
      notes: 'Technical architecture document'
    },
    {
      id: 'doc-8',
      name: 'Market Research Report_2026.pdf',
      category: 'Other',
      fileSource: 'SharePoint',
      relatedStage: 'Initial Assessment',
      addedDate: '19 May 2026',
      reviewStatus: 'Reviewed',
      reviewer: 'Amara Diallo',
      relatedItem: '—',
      notes: 'Industry analysis and TAM sizing'
    },
    {
      id: 'doc-9',
      name: 'Team Resumes.pdf',
      category: 'Team / HR',
      fileSource: 'OneDrive',
      relatedStage: 'Pre-Memo',
      addedDate: '21 May 2026',
      reviewStatus: 'Reviewed',
      reviewer: 'Amara Diallo',
      relatedItem: '—',
      notes: 'Founder and key team backgrounds'
    },
    {
      id: 'doc-10',
      name: 'Prior Funding Round Terms.pdf',
      category: 'Fundraising',
      fileSource: 'SharePoint',
      relatedStage: 'Due Diligence',
      addedDate: '24 May 2026',
      reviewStatus: 'Reviewed',
      reviewer: 'James Okonkwo',
      relatedItem: 'Linked to DD',
      notes: 'Pre-seed SAFE terms'
    },
    {
      id: 'doc-11',
      name: 'Legal Entity Documents.pdf',
      category: 'Legal / Corporate',
      fileSource: 'OneDrive',
      relatedStage: 'Due Diligence',
      addedDate: '23 May 2026',
      reviewStatus: 'Not Reviewed',
      reviewer: 'Missing Data',
      relatedItem: '—',
      notes: 'Incorporation and governance documents'
    },
    {
      id: 'doc-12',
      name: 'IC Memo Draft_v1.pdf',
      category: 'Investment Document',
      fileSource: 'SharePoint',
      relatedStage: 'IC Review',
      addedDate: '30 May 2026',
      reviewStatus: 'In Review',
      reviewer: 'Amara Diallo',
      relatedItem: 'Linked to IC Memo',
      notes: 'Draft memo for review'
    }
  ]);

  const [meetings, setMeetings] = useState<Meeting[]>([
    {
      id: 'meet-1',
      date: '20 May 2026',
      meetingType: 'Founder Intro Call',
      relatedStage: 'Intro Call',
      attendees: 'Founder, Analyst',
      summary: 'Initial business and fundraising discussion',
      files: ['Transcript Attached'],
      nextAction: 'Prepare Pre-Memo',
      owner: 'Amara Diallo',
      status: 'Completed'
    },
    {
      id: 'meet-2',
      date: '23 May 2026',
      meetingType: 'Product Demo',
      relatedStage: 'Group Call',
      attendees: 'Founder, Investment Team',
      summary: 'Product walkthrough and GTM review',
      files: ['Recording', 'Notes'],
      nextAction: 'Request supporting documents',
      owner: 'James Okonkwo',
      status: 'Completed'
    },
    {
      id: 'meet-3',
      date: '29 May 2026',
      meetingType: 'DD Follow-Up Call',
      relatedStage: 'Due Diligence',
      attendees: 'Founder, Analyst',
      summary: 'Clarified financial model and cap table questions',
      files: ['Notes Attached'],
      nextAction: 'Review updated cap table',
      owner: 'Amara Diallo',
      status: 'Action Pending'
    },
    {
      id: 'meet-4',
      date: '05 Jun 2026',
      meetingType: 'Internal Review',
      relatedStage: 'Due Diligence',
      attendees: 'Investment Team',
      summary: 'Discuss key DD findings and open risks',
      files: ['Meeting Notes'],
      nextAction: 'Draft IC Memo',
      owner: 'Kwame A.',
      status: 'Scheduled'
    },
    {
      id: 'meet-5',
      date: '18 May 2026',
      meetingType: 'Founder Intro Call',
      relatedStage: 'Sourced',
      attendees: 'Founder, Senior Partner',
      summary: 'Initial outreach and company overview',
      files: [],
      nextAction: 'Schedule detailed product demo',
      owner: 'Amara Diallo',
      status: 'Completed'
    },
    {
      id: 'meet-6',
      date: '10 Jun 2026',
      meetingType: 'IC Meeting',
      relatedStage: 'IC Review',
      attendees: 'Investment Committee',
      summary: 'Present investment recommendation',
      files: ['Deck'],
      nextAction: 'Await IC decision',
      owner: 'Amara Diallo',
      status: 'Scheduled'
    }
  ]);

  // Investment Memo section states
  const [memoExists, setMemoExists] = useState(false);

  // Recommendation & Next Steps section states
  const [conditions, setConditions] = useState<Condition[]>([
    {
      id: 'cond-1',
      condition: 'Confirm fully diluted cap table and ownership',
      relatedArea: 'Funding / Cap Table',
      priority: 'High',
      status: 'Open',
      requiredAction: 'Request updated cap table',
      owner: 'Amara Diallo'
    },
    {
      id: 'cond-2',
      condition: 'Validate financial assumptions and runway',
      relatedArea: 'Traction & Financial Performance',
      priority: 'High',
      status: 'In Review',
      requiredAction: 'Review financial model',
      owner: 'James Okonkwo'
    },
    {
      id: 'cond-3',
      condition: 'Confirm final round terms and remaining allocation',
      relatedArea: 'Investment Needs & Funding',
      priority: 'High',
      status: 'Missing Data',
      requiredAction: 'Follow up with founder',
      owner: 'Amara Diallo'
    },
    {
      id: 'cond-4',
      condition: 'Review material DD red flags',
      relatedArea: 'Due Diligence',
      priority: 'Medium',
      status: 'Open',
      requiredAction: 'Open DD Workspace',
      owner: 'James Okonkwo'
    }
  ]);

  const [nextStepsTasks, setNextStepsTasks] = useState<Task[]>([
    {
      id: 'task-1',
      nextAction: 'Request updated cap table from founder',
      linkedArea: 'Cap Table Ownership',
      owner: 'Amara Diallo',
      dueDate: '10 Jun 2026',
      priority: 'High',
      status: 'In Progress'
    },
    {
      id: 'task-2',
      nextAction: 'Review updated financial model',
      linkedArea: 'Financial Assumptions',
      owner: 'James Okonkwo',
      dueDate: '12 Jun 2026',
      priority: 'High',
      status: 'Not Started'
    },
    {
      id: 'task-3',
      nextAction: 'Confirm remaining allocation for 6igma',
      linkedArea: 'Round Terms',
      owner: 'Amara Diallo',
      dueDate: '11 Jun 2026',
      priority: 'High',
      status: 'Waiting on Founder'
    },
    {
      id: 'task-4',
      nextAction: 'Prepare recommendation update after DD',
      linkedArea: 'Investment Memo',
      owner: 'Kwame A.',
      dueDate: '14 Jun 2026',
      priority: 'Medium',
      status: 'Not Started'
    }
  ]);

  const company = companies.find(c => c.id === companyId);

  if (!company) return null;

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsSidebarOpen(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Market editing handlers
  const getDefaultMarketContent = (cardType: MarketCardType): string => {
    switch (cardType) {
      case 'segment':
        return `Sleepify targets U.S. consumers seeking premium mattresses and sleep products through online direct-to-consumer channels supported by physical retail access. Its initial urban presence includes Los Angeles and New York, with the product proposition focused on reducing uncertainty around purchasing premium mattresses online.`;
      case 'industry':
        return `Sleepify operates in the U.S. home furnishings and sleep products industry, offering premium mattresses through a direct-to-consumer e-commerce model with selective physical retail presence. Revenue is generated through direct product sales.`;
      case 'value-chain':
        return `Sleepify operates as a direct-to-consumer retailer serving both individual consumers and selected institutional customers. Its value chain includes material sourcing, manufacturing in the United States and China, and direct sales through e-commerce and showroom channels.

Upstream:
* Mattress and bedding material suppliers, including latex, foam and fabric manufacturers
* Manufacturing partners in the United States and China
* Named material suppliers: Missing Data
* Production capacity: Missing Data

Downstream:
* U.S. premium mattress consumers
* Hospitality clients: Missing Data
* Institutional customer segments: Missing Data
* Customer concentration: Missing Data`;
      case 'tam-sam-som':
        return `Market Served

Sleepify serves urban, health-conscious consumers in the United States seeking premium sleep products. The relevant market includes adults with mid-to-high income who prioritise wellness, comfort and convenience, and who value customer-friendly policies such as trial periods and warranties.

Total Addressable Market (TAM): US$3.5B–US$9.0B

Sleepify operates in the United States premium mattress and sleep-products segment. The company-reported TAM estimate is US$3.5B–US$9.0B for the premium sleep segment.

Serviceable Addressable Market (SAM): Missing Data

No SAM information has been added for this section.

Serviceable Obtainable Market (SOM): US$20M–US$50M

For an early-stage D2C brand with limited physical presence, Sleepify's near-term obtainable market is estimated at US$20M–US$50M, based on approximately 0.5% market share assumption.

Assumptions

* Premium mattress demand is supported by increasing focus on sleep quality and wellness
* Sleepify targets premium urban consumers purchasing through online and physical retail channels
* Competition from larger brands may limit initial market share
* Trial and warranty policies are relevant to customer conversion and trust
* TAM methodology and detailed SAM calculation have not been provided`;
      case 'trends':
        return `Key trends include growing consumer demand for premium sleep solutions, increased focus on sleep quality and health, direct-to-consumer business models, use of sustainable and advanced materials, and digital-first marketing strategies. The pitch deck highlights the prevalence of sleep disorders, consumer dissatisfaction with traditional mattresses, and the importance of convenience, risk-free trials and competitive pricing.`;
      default:
        return '';
    }
  };

  const handleEditMarketCard = (cardType: MarketCardType) => {
    setEditingMarketCard(cardType);
    setMarketEditContent(getDefaultMarketContent(cardType));
  };

  const handleSaveMarketCard = (content: string) => {
    // In a real app, this would save to backend
    console.log('Saving market card:', editingMarketCard, content);
    setEditingMarketCard(null);
  };

  const handleCancelMarketEdit = () => {
    setEditingMarketCard(null);
  };

  const handlePostMarketComment = (cardType: MarketCardType, comment: string) => {
    // In a real app, this would save to backend
    console.log('Posting comment on:', cardType, comment);
    setMarketCommentOpen(null);
  };

  // Business Model editing handlers
  const getDefaultBusinessContent = (cardType: BusinessModelCardType): string => {
    switch (cardType) {
      case 'overview':
        return `Sleepify operates a direct-to-consumer business model focused on selling premium mattresses and sleep products to consumers in the United States. Products are distributed through online sales channels supported by physical retail presence, while customer-friendly policies such as a 100-night trial and 10-year warranty are intended to reduce purchase hesitation.

Key Model Components:
* Product Sales: Premium mattresses and sleep products
* Customer Channel: Online D2C with physical retail presence
* Target Market: U.S. premium mattress consumers
* Products Mentioned: Sleepify Essential, Sleepify Monolith and Sleepify Zenith
* Customer Conversion Support: 100-night trial and 10-year warranty
* Manufacturing Model: Manufacturing partnerships in North Carolina and China mentioned

Missing Information:
* Unit economics
* Product-level margins
* Return-rate economics
* Revenue split by sales channel
* Repeat purchase or accessory revenue strategy`;
      case 'pricing':
        return `Pricing Model

Sleepify sells premium mattress products directly to customers. Product-specific price points and discounting structure have not been confirmed in the available information.

Products Mentioned:
* Sleepify Essential — Pricing: Missing Data
* Sleepify Monolith — Pricing: Missing Data
* Sleepify Zenith — Pricing: Missing Data

Revenue Streams

Confirmed / Mentioned:
* Direct product sales from mattresses and sleep products
* Online D2C sales channel
* Physical retail sales presence

Missing Information:
* Revenue by product line
* Revenue split between online and retail channels
* Accessories or add-on product revenue
* Recurring or subscription revenue
* Wholesale / B2B revenue
* Gross margin by revenue stream`;
      case 'partners':
        return `Sleepify relies on external partners to support product manufacturing, material sourcing, sales distribution and customer fulfilment. Available information identifies partner categories and locations, but does not yet provide named counterparties or commercial terms.

Manufacturing Partners:
* Manufacturing operations in North Carolina and China mentioned
* Named manufacturing partners: Missing Data
* Manufacturing capacity: Missing Data
* Contract terms: Missing Data

Material / Supplier Partners:
* Foam, cooling gel, spring systems and sustainable fabrics referenced
* CertiPUR-US certified foam components mentioned
* Named suppliers: Missing Data
* Supplier concentration: Missing Data

Distribution / Retail Partners:
* Online D2C distribution mentioned
* Physical retail presence mentioned
* Delivery and fulfilment partner names: Missing Data`;
      case 'customers':
        return `Customers

Sleepify appears focused on U.S. consumers seeking premium mattresses and sleep products through convenient online purchasing supported by physical retail access.

Customer Groups Mentioned:
* Premium mattress consumers in the United States
* Urban consumers in markets including Los Angeles and New York
* Customers seeking lower-risk online purchase experiences through trial and warranty policies

Use Cases

Primary Consumer Use Cases:
* Purchasing a premium mattress online with reduced purchase risk
* Accessing a hybrid mattress designed around comfort and temperature regulation
* Using a physical retail location to support product discovery or purchase confidence
* Relying on trial and warranty policies before committing to long-term product use`;
      default:
        return '';
    }
  };

  const handleEditBusinessCard = (cardType: BusinessModelCardType) => {
    setEditingBusinessCard(cardType);
    setBusinessEditContent(getDefaultBusinessContent(cardType));
  };

  const handleSaveBusinessCard = (content: string) => {
    console.log('Saving business card:', editingBusinessCard, content);
    setEditingBusinessCard(null);
  };

  const handleCancelBusinessEdit = () => {
    setEditingBusinessCard(null);
  };

  const handlePostBusinessComment = (cardType: BusinessModelCardType, comment: string) => {
    console.log('Posting comment on:', cardType, comment);
    setBusinessCommentOpen(null);
  };

  const getDefaultGTMContent = (cardType: GTMCardType): string => {
    switch (cardType) {
      case 'overview':
        return `Sleepify uses a direct-to-consumer go-to-market strategy focused on online sales supported by physical retail presence in the United States. The company combines digital customer acquisition, in-person product experience, customer-friendly trial policies and financing options to support conversion for premium mattress purchases.

Current GTM Approach:
* Online direct-to-consumer sales through website and e-commerce channels
* Physical retail presence through a flagship showroom in SoHo, New York City
* Customer conversion support through product trials and instalment payment options
* Nationwide delivery supported by third-party delivery partners

Planned / Mentioned Expansion:
* Broaden content-led customer acquisition
* Explore bulk or corporate sales opportunities
* Target potential hospitality and institutional customer segments

Missing Information:
* GTM performance by channel
* Customer acquisition cost
* Conversion rate
* Channel revenue contribution
* Expansion timeline`;
      case 'acquisition':
        return `Sleepify acquires customers through a combination of digital and offline channels. Online channels support product discovery and direct purchase, while offline presence provides in-person product experience for customers considering premium mattress products.

Online Channels:
* Website and e-commerce platform
* Social media: Facebook, Instagram and TikTok
* Content marketing through product information, buying guides and related digital content

Offline Channels:
* Flagship showroom in SoHo, New York City
* In-person product experience
* Self-collection option, if available through the showroom

Conversion Support:
* Customer trial policy mentioned
* Instalment payment options through financing partners
* Physical product experience supporting purchase confidence

Missing Information:
* Customer acquisition cost by channel
* Conversion rate by channel
* Marketing spend
* Return on advertising spend
* Revenue contribution by channel
* Customer acquisition funnel`;
      case 'partnerships':
        return `Sleepify uses external partnerships to support delivery, payment flexibility, physical retail experience and post-purchase customer service. Available materials identify several partnership categories, although full commercial terms and revenue contribution have not been provided.

Delivery Partners:
* Third-party delivery partners support nationwide shipping
* Named delivery partners: Missing Data
* Delivery pricing and service terms: Missing Data

Financing Partners:
* Affirm
* Klarna
* PayPal
* Purpose: Instalment payment options for customers
* Revenue share or financing terms: Missing Data

Retail / Showroom Partners:
* Physical retail experience supported through showroom presence
* Named additional retail or showroom partners: Missing Data

Customer Service Partners:
* Mattress disposal partners referenced for customer service support
* Named counterparties and service terms: Missing Data

Missing Information:
* Signed partner agreements
* Commercial terms
* Revenue generated through partners
* Partner dependency risk
* Delivery and fulfilment economics`;
      case 'strategy':
        return `Sleepify's sales strategy is currently centred on direct online mattress sales supported by physical retail experience, customer-friendly purchase policies and financing options. The company also references expansion opportunities in content marketing and potential bulk or corporate sales.

Current Sales Initiatives:
* Direct online product sales through website and e-commerce channels
* Physical showroom experience supporting customer purchase decisions
* Trial policy intended to reduce purchase hesitation
* Instalment payment options through financing partners
* Content marketing through digital channels

Planned / Expansion Initiatives:
* Expand digital customer acquisition activity
* Develop additional partnership-led sales opportunities
* Explore bulk or corporate sales
* Target potential hotels, Airbnb hosts, universities and corporate offices

Missing Information:
* Three-year GTM plan
* Expansion timeline
* Target revenue by sales initiative
* Sales pipeline by customer type
* Signed B2B or institutional customer contracts
* Customer retention and repeat purchase strategy`;
      default:
        return '';
    }
  };

  const handleEditGTMCard = (cardType: GTMCardType) => {
    setEditingGTMCard(cardType);
    setGTMEditContent(getDefaultGTMContent(cardType));
  };

  const handleSaveGTMCard = (content: string) => {
    console.log('Saving GTM card:', editingGTMCard, content);
    setEditingGTMCard(null);
  };

  const handleCancelGTMEdit = () => {
    setEditingGTMCard(null);
  };

  const handlePostGTMComment = (cardType: GTMCardType, comment: string) => {
    console.log('Posting comment on:', cardType, comment);
    setGTMCommentOpen(null);
  };

  // Funding section handlers
  const handleEditFundingCard = (cardType: FundingCardType) => {
    setEditingFundingCard(cardType);
    setFundingEditContent('');
  };

  const handleSaveFundingCard = (content: string) => {
    console.log('Saving Funding card:', editingFundingCard, content);
    setEditingFundingCard(null);
  };

  const handleCancelFundingEdit = () => {
    setEditingFundingCard(null);
  };

  const handlePostFundingComment = (cardType: FundingCardType, comment: string) => {
    console.log('Posting comment on:', cardType, comment);
    setFundingCommentOpen(null);
  };

  const handleEditTractionCard = (cardType: TractionCardType) => {
    setEditingTractionCard(cardType);
    if (cardType === 'milestones') {
      setMilestonesEditContent(getDefaultMilestonesContent());
    }
  };

  const handleSaveTractionCard = () => {
    console.log('Saving traction card:', editingTractionCard);
    setEditingTractionCard(null);
  };

  const handleCancelTractionEdit = () => {
    setEditingTractionCard(null);
  };

  const handlePostTractionComment = (cardType: TractionCardType, comment: string) => {
    console.log('Posting comment on:', cardType, comment);
    setTractionCommentOpen(null);
  };

  const getDefaultMilestonesContent = (): string => {
    return `Milestone(s) Achieved

The company has reported the following milestones achieved during its current operating period:

* Product Launch: Core product or service launched and available to customers.
* Customer Milestone: Initial customer or user adoption milestone achieved.
* Revenue Milestone: First meaningful commercial revenue generated.
* Partnership Milestone: Key pilot or commercial partnership established.
* Operational Milestone: Supporting operational capability implemented.

Missing Information:
* Achievement dates
* Supporting documents
* Revenue contribution by milestone
* Independent verification

Milestone(s) Planned

The company references the following milestones for its next growth phase. These should be treated as plans rather than completed results.

* Product Expansion: Introduce additional features, products or services.
* Market Expansion: Expand into additional customer groups or geographies.
* Revenue Growth: Increase commercial activity through additional sales channels.
* Partnership Expansion: Develop further strategic or distribution partnerships.
* Team Expansion: Hire for key operational or leadership capabilities.

Missing Information:
* Target dates
* Budget requirements
* Expected financial impact
* Signed supporting agreements
* Clear completion criteria`;
  };

  // Demo chart data
  const customersChartData = [
    { id: 'cust-jul', month: 'Jul', value: 1020 },
    { id: 'cust-aug', month: 'Aug', value: 1110 },
    { id: 'cust-sep', month: 'Sep', value: 1180 },
    { id: 'cust-oct', month: 'Oct', value: 1260 },
    { id: 'cust-nov', month: 'Nov', value: 1340 },
    { id: 'cust-dec', month: 'Dec', value: 1470 },
    { id: 'cust-jan', month: 'Jan', value: 1590 },
    { id: 'cust-feb', month: 'Feb', value: 1680 },
    { id: 'cust-mar', month: 'Mar', value: 1840 },
    { id: 'cust-apr', month: 'Apr', value: 2010 },
    { id: 'cust-may', month: 'May', value: 2230 },
    { id: 'cust-jun', month: 'Jun', value: 2450 }
  ];

  const revenueChartData = [
    { id: 'rev-jul', month: 'Jul', value: 54000 },
    { id: 'rev-aug', month: 'Aug', value: 58000 },
    { id: 'rev-sep', month: 'Sep', value: 62000 },
    { id: 'rev-oct', month: 'Oct', value: 68000 },
    { id: 'rev-nov', month: 'Nov', value: 74000 },
    { id: 'rev-dec', month: 'Dec', value: 81000 },
    { id: 'rev-jan', month: 'Jan', value: 87000 },
    { id: 'rev-feb', month: 'Feb', value: 91000 },
    { id: 'rev-mar', month: 'Mar', value: 99000 },
    { id: 'rev-apr', month: 'Apr', value: 108000 },
    { id: 'rev-may', month: 'May', value: 116000 },
    { id: 'rev-jun', month: 'Jun', value: 125000 }
  ];

  const profitLossChartData = [
    { id: 'pl-jul', month: 'Jul', value: -96000 },
    { id: 'pl-aug', month: 'Aug', value: -91000 },
    { id: 'pl-sep', month: 'Sep', value: -88000 },
    { id: 'pl-oct', month: 'Oct', value: -82000 },
    { id: 'pl-nov', month: 'Nov', value: -77000 },
    { id: 'pl-dec', month: 'Dec', value: -71000 },
    { id: 'pl-jan', month: 'Jan', value: -66000 },
    { id: 'pl-feb', month: 'Feb', value: -59000 },
    { id: 'pl-mar', month: 'Mar', value: -51000 },
    { id: 'pl-apr', month: 'Apr', value: -46000 },
    { id: 'pl-may', month: 'May', value: -38000 },
    { id: 'pl-jun', month: 'Jun', value: -32000 }
  ];

  return (
    <div className="flex flex-col h-full bg-[#F8F9FB]" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Responsive Sticky Header */}
      <div className="bg-white border-b border-gray-100 px-4 md:px-6 py-3 sticky top-0 z-30 shadow-sm">
        <div className="flex flex-wrap items-center gap-3 md:gap-4">
          <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
            <button onClick={onBack} className="p-1.5 hover:bg-gray-50 rounded-lg transition-colors text-gray-400 hover:text-gray-900 flex-shrink-0">
              <ArrowLeft size={16} />
            </button>
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold shadow flex-shrink-0" style={{ background: company.logoColor }}>
                {company.initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-0.5">
                  <h1 className="font-extrabold text-gray-900">{company.name}</h1>
                  <StatusBadge status={company.stage} size="sm" />
                  <StatusBadge status={company.recommendation} size="sm" />
                  {company.priority === 'High' && (
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold text-white uppercase tracking-tight flex-shrink-0" style={{ background: '#7030A0' }}>High Priority</span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2 md:gap-3 text-[10px] text-gray-500">
                  <span className="flex items-center gap-1 flex-shrink-0"><Globe size={10} className="text-gray-300" /> {company.website}</span>
                  <span className="flex items-center gap-1 flex-shrink-0"><MapPin size={10} className="text-gray-300" /> {company.hq}</span>
                  <span className="flex items-center gap-1 flex-shrink-0"><Target size={10} className="text-gray-300" /> {company.sector}</span>
                  <span className="text-gray-200 hidden sm:inline">|</span>
                  <span className="hidden sm:inline">Last updated: {company.lastUpdated}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 ml-auto">
            <div className="text-right border-r border-gray-100 pr-3 md:pr-4 hidden xl:block">
              <div className="text-[9px] text-gray-400 uppercase tracking-wider font-bold mb-0.5">Overall Score</div>
              <div className="text-xl font-black" style={{ color: company.overallScore >= 8 ? '#005128' : '#F59E0B' }}>
                {company.overallScore.toFixed(1)}
              </div>
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-[11px] font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm flex-shrink-0">
              <Download size={12} /> <span className="hidden sm:inline">Export</span>
            </button>
            <button className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-[11px] font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm flex-shrink-0">
              <CheckSquare size={12} /> <span className="hidden lg:inline">Create Task</span><span className="lg:hidden">Task</span>
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-white rounded-lg text-[11px] font-bold hover:opacity-90 transition-all shadow-lg flex-shrink-0" style={{ background: '#7030A0' }}>
              <Plus size={12} /> <span className="hidden sm:inline">Add Note</span><span className="sm:hidden">Note</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar Navigation - Desktop */}
        <div className="hidden lg:block w-48 xl:w-56 bg-white border-r border-gray-100 overflow-y-auto flex-shrink-0">
          <div className="py-4 px-3 space-y-0.5">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => handleNavClick(section.id)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-left ${
                  activeSection === section.id
                    ? 'bg-purple-50 text-[#7030A0] font-bold'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className={activeSection === section.id ? 'text-[#7030A0]' : 'text-gray-400'}>
                  {section.icon}
                </span>
                <span className="text-[11px] font-semibold">
                  {section.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Navigation Overlay */}
        {isSidebarOpen && (
          <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setIsSidebarOpen(false)}>
            <div className="w-64 bg-white h-full overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="py-4 px-3 space-y-0.5">
                <div className="px-3 py-2 mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-900">Sections</span>
                  <button onClick={() => setIsSidebarOpen(false)} className="text-gray-400 hover:text-gray-900">
                    <ArrowLeft size={16} />
                  </button>
                </div>
                {SECTIONS.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => handleNavClick(section.id)}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-left ${
                      activeSection === section.id
                        ? 'bg-purple-50 text-[#7030A0] font-bold'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span className={activeSection === section.id ? 'text-[#7030A0]' : 'text-gray-400'}>
                      {section.icon}
                    </span>
                    <span className="text-[11px] font-semibold">
                      {section.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Responsive Action Bar */}
          <div className="bg-white border-b border-gray-100 px-4 md:px-6 py-2.5">
            <div className="flex flex-wrap items-center gap-2">
              {/* Mobile: Show Sections button */}
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 border border-purple-200 rounded-lg text-[10px] font-bold text-purple-700 transition-all flex-shrink-0"
              >
                <ClipboardList size={12} /> Sections
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-100 rounded-lg text-[10px] font-bold text-gray-600 hover:border-purple-200 hover:text-[#7030A0] transition-all flex-shrink-0">
                <Upload size={12} /> <span className="hidden sm:inline">Upload Document</span><span className="sm:hidden">Upload</span>
              </button>
              <button className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-100 rounded-lg text-[10px] font-bold text-gray-600 hover:border-purple-200 hover:text-[#7030A0] transition-all flex-shrink-0">
                <MessageSquare size={12} /> Add Meeting
              </button>
              <button className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-100 rounded-lg text-[10px] font-bold text-gray-600 hover:border-purple-200 hover:text-[#7030A0] transition-all flex-shrink-0">
                <CheckSquare size={12} /> Create Task
              </button>
              <button className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-100 rounded-lg text-[10px] font-bold text-gray-600 hover:border-purple-200 hover:text-[#7030A0] transition-all flex-shrink-0">
                <ArrowRight size={12} /> Move Stage
              </button>
              <button className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-100 rounded-lg text-[10px] font-bold text-gray-600 hover:border-purple-200 hover:text-[#7030A0] transition-all flex-shrink-0">
                <Shield size={12} /> Review DD
              </button>
              <button className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-100 rounded-lg text-[10px] font-bold text-gray-600 hover:border-purple-200 hover:text-[#7030A0] transition-all flex-shrink-0">
                <FileText size={12} /> Generate IC Memo
              </button>
            </div>
          </div>

          {/* Scrollable Content */}
          <div ref={scrollContainerRef} className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 lg:p-8 pb-24">
            {/* Tab Content Rendering */}
            {(activeSection === 'summary') && (
              <div className="space-y-5 md:space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <section>
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-1 h-6 bg-[#7030A0] rounded-full" />
                    <h2 className="text-lg md:text-xl font-black text-gray-900 tracking-tight">Company Summary</h2>
                  </div>

                  {/* Top Row: TLDR + Timeline - Responsive */}
                  <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-4 md:gap-5 mb-4 md:mb-5">
                    <SectionCard title="TLDR Snapshot" subtitle="Synthesis">
                      {company.description}. {company.problemSolved} Currently in {company.stage} stage seeking {company.roundSize}.
                    </SectionCard>
                    <SectionCard title="Deal Progress / Lifecycle Timeline" subtitle="Pipeline Stage" isEditable={false}>
                      <LifecycleTimeline />
                    </SectionCard>
                  </div>

                  {/* Second Row: What, Pain, Solution - Responsive */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5 mb-4 md:mb-5">
                    <SectionCard title="What the Company Does" subtitle="Description">
                      {company.description}
                    </SectionCard>
                    <SectionCard title="Customer Pain Point" subtitle="Problem">
                      {company.problemSolved}
                    </SectionCard>
                    <SectionCard title="Product Solution" subtitle="How it works" className="md:col-span-2 xl:col-span-1">
                      {company.productSolution || "API-first infrastructure layer for financial data."}
                    </SectionCard>
                  </div>

                  {/* Third Row: Strengths, Concerns, Market - Responsive */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5 mb-4 md:mb-5">
                    <SectionCard title="Key Strengths" subtitle="Positive Signals">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-green-500 flex-shrink-0" /><span className="text-[11px] font-medium text-gray-700">Exceptional Founder-Market Fit</span></div>
                        <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-green-500 flex-shrink-0" /><span className="text-[11px] font-medium text-gray-700">82% Gross Margins</span></div>
                        <div className="flex items-center gap-2"><CheckCircle2 size={14} className="text-green-500 flex-shrink-0" /><span className="text-[11px] font-medium text-gray-700">Scalable API-first model</span></div>
                      </div>
                    </SectionCard>
                    <SectionCard title="Key Concerns" subtitle="Watch Items">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2"><AlertCircle size={14} className="text-amber-500 flex-shrink-0" /><span className="text-[11px] font-medium text-gray-700">Customer concentration risk</span></div>
                        <div className="flex items-center gap-2"><AlertCircle size={14} className="text-amber-500 flex-shrink-0" /><span className="text-[11px] font-medium text-gray-700">Regulatory uncertainty</span></div>
                        <div className="flex items-center gap-2"><AlertCircle size={14} className="text-amber-500 flex-shrink-0" /><span className="text-[11px] font-medium text-gray-700">Limited runway (18 mo)</span></div>
                      </div>
                    </SectionCard>
                    <SectionCard title="Market View" subtitle="TAM Analysis" className="md:col-span-2 xl:col-span-1">
                      Large and growing market opportunity in {company.market} with high demand for digital transformation in the {company.industry} sector.
                    </SectionCard>
                  </div>

                  {/* Fourth Row: Why Now, Why 6igma, Recommendation - Responsive */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5 mb-4 md:mb-5">
                    <SectionCard title="Why Now" subtitle="Timing">
                      Regulatory changes and digital adoption in West Africa creating unprecedented opportunity for fintech infrastructure.
                    </SectionCard>
                    <SectionCard title="Why 6igma May Be Interested" subtitle="Thesis Fit">
                      Aligns with 6igma's focus on B2B fintech infrastructure in emerging markets. Strong team and early traction.
                    </SectionCard>
                    <SectionCard title="Current Recommendation Snapshot" subtitle="Status" className="md:col-span-2 xl:col-span-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <StatusBadge status={company.recommendation} size="md" />
                        <span className="text-[11px] text-gray-600">to final IC Review</span>
                      </div>
                      <p className="text-[10px] text-gray-500">Strong fundamentals warrant moving forward. Address customer concentration concerns in DD.</p>
                    </SectionCard>
                  </div>

                  {/* Pitch Deck */}
                  <div className="mb-4 md:mb-5">
                    <PitchDeckCard />
                  </div>

                  {/* Collaboration Row: To-Dos, Notes, Votes - Fully Responsive */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[38%_38%_24%] gap-4 md:gap-5">
                    <ToDoCard />
                    <NotesCard />
                    <VotesCard />
                  </div>
                </section>
              </div>
            )}

            {activeSection === 'team' && (
              <div className="space-y-5 md:space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <section>
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-1 h-6 bg-[#7030A0] rounded-full" />
                    <h2 className="text-lg md:text-xl font-black text-gray-900 tracking-tight">Management Team</h2>
                  </div>

                  {/* 1. FOUNDER PROFILES SECTION */}
                  <div className="mb-4">
                    <h3 className="text-sm font-bold text-gray-900 mb-3">Founder Profiles</h3>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5 mb-4 md:mb-5">
                    {/* Fabio Maccheroni - Founder Card */}
                    <div className="bg-white rounded-xl border border-gray-100 p-5">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center flex-shrink-0">
                          <span className="text-2xl font-bold text-purple-700">FM</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base font-bold text-gray-900">Fabio Maccheroni</h3>
                          <div className="text-sm text-gray-600 mb-3">Founder & CEO</div>

                          {/* Contact Information */}
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2 text-xs text-gray-700">
                              <Mail size={14} className="text-gray-400" />
                              <a href="mailto:fabio@sleepify.com" className="hover:text-purple-600">fabio@sleepify.com</a>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-700">
                              <Phone size={14} className="text-gray-400" />
                              <span>+1 (310) 555-0147</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-700">
                              <MapPin size={14} className="text-gray-400" />
                              <span>Los Angeles, United States</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <ExternalLink size={14} className="text-gray-400" />
                              <a href="#" className="text-xs text-purple-600 hover:text-purple-800">LinkedIn Profile</a>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Short Bio */}
                      <p className="text-xs text-gray-700 mb-3 pb-3 border-b border-gray-100">Former Airbnb employee and digital marketing operator with experience building consumer brands and scaling customer acquisition.</p>

                      {/* Experience */}
                      <div className="mb-3">
                        <div className="text-xs font-bold text-gray-900 mb-2">Experience</div>
                        <ul className="text-xs text-gray-700 space-y-1">
                          <li>• Former employee at Airbnb</li>
                          <li>• Serial entrepreneur</li>
                          <li>• Digital marketing operator</li>
                          <li>• Consumer brand building</li>
                          <li>• 17 years working experience</li>
                          <li>• 8 years in sleep / consumer retail industry</li>
                          <li>• Previously raised: US$4M</li>
                        </ul>
                      </div>

                      {/* Education */}
                      <div className="mb-3">
                        <div className="text-xs font-bold text-gray-900 mb-2">Education</div>
                        <div className="space-y-1.5">
                          <div className="text-xs text-gray-700">Bachelor's degree in Business Administration — Mock University</div>
                          <div className="text-xs text-gray-700">Digital Marketing Executive Programme — Mock Business School</div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                        <button className="text-xs px-3 py-1.5 bg-purple-600 text-white rounded hover:bg-purple-700">Open LinkedIn</button>
                        <button className="text-xs px-3 py-1.5 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">Add Note</button>
                        <button className="p-1 hover:bg-gray-100 rounded"><Edit2 size={14} className="text-gray-400" /></button>
                      </div>
                    </div>

                    {/* Margherita Mason - Founder Card */}
                    <div className="bg-white rounded-xl border border-gray-100 p-5">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-100 to-pink-200 flex items-center justify-center flex-shrink-0">
                          <span className="text-2xl font-bold text-pink-700">MM</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base font-bold text-gray-900">Margherita Mason</h3>
                          <div className="text-sm text-gray-600 mb-3">Co-Founder & COO</div>

                          {/* Contact Information */}
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2 text-xs text-gray-700">
                              <Mail size={14} className="text-gray-400" />
                              <a href="mailto:margherita@sleepify.com" className="hover:text-purple-600">margherita@sleepify.com</a>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-700">
                              <Phone size={14} className="text-gray-400" />
                              <span>+1 (310) 555-0182</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-gray-700">
                              <MapPin size={14} className="text-gray-400" />
                              <span>Los Angeles, United States</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <ExternalLink size={14} className="text-gray-400" />
                              <a href="#" className="text-xs text-purple-600 hover:text-purple-800">LinkedIn Profile</a>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Short Bio */}
                      <p className="text-xs text-gray-700 mb-3 pb-3 border-b border-gray-100">Co-founder leading product strategy and operations, with architecture and design experience supporting customer experience and product positioning.</p>

                      {/* Experience */}
                      <div className="mb-3">
                        <div className="text-xs font-bold text-gray-900 mb-2">Experience</div>
                        <ul className="text-xs text-gray-700 space-y-1">
                          <li>• Product strategy</li>
                          <li>• Architecture and design background</li>
                          <li>• Operations leadership</li>
                          <li>• Customer experience development</li>
                          <li>• 14 years working experience</li>
                          <li>• 8 years in sleep / consumer retail industry</li>
                          <li>• Previously raised: US$1M</li>
                        </ul>
                      </div>

                      {/* Education */}
                      <div className="mb-3">
                        <div className="text-xs font-bold text-gray-900 mb-2">Education</div>
                        <div className="space-y-1.5">
                          <div className="text-xs text-gray-700">Bachelor's degree in Architecture — Mock University</div>
                          <div className="text-xs text-gray-700">Product Design Programme — Mock Design Institute</div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                        <button className="text-xs px-3 py-1.5 bg-purple-600 text-white rounded hover:bg-purple-700">Open LinkedIn</button>
                        <button className="text-xs px-3 py-1.5 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">Add Note</button>
                        <button className="p-1 hover:bg-gray-100 rounded"><Edit2 size={14} className="text-gray-400" /></button>
                      </div>
                    </div>
                  </div>

                  {/* 2. TEAM COMPOSITION & COMPANY STRUCTURE */}
                  <SectionCard title="Team Composition & Company Structure" subtitle="Overview" className="mb-4 md:mb-5">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Left: Team Composition */}
                      <div>
                        <div className="text-xs font-bold text-gray-900 mb-3">Team Composition</div>

                        <div className="grid grid-cols-2 gap-3 mb-4">
                          <div className="bg-gray-50 rounded p-3">
                            <div className="text-[10px] text-gray-500 mb-1">Total Employees</div>
                            <div className="text-2xl font-bold text-gray-900">28</div>
                          </div>
                          <div className="bg-gray-50 rounded p-3">
                            <div className="text-[10px] text-gray-500 mb-1">Growth (Last 3M)</div>
                            <div className="text-2xl font-bold text-green-600">+16%</div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="text-[10px] font-bold text-gray-900 mb-2">Department Distribution</div>
                          {[
                            { name: 'Sales', count: 10, percent: 36, color: 'bg-purple-600' },
                            { name: 'Operations', count: 8, percent: 29, color: 'bg-blue-600' },
                            { name: 'Engineering', count: 4, percent: 14, color: 'bg-green-600' },
                            { name: 'Product', count: 2, percent: 7, color: 'bg-yellow-600' },
                            { name: 'Marketing', count: 2, percent: 7, color: 'bg-pink-600' },
                            { name: 'Finance & HR', count: 2, percent: 7, color: 'bg-red-600' },
                          ].map(dept => (
                            <div key={dept.name}>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-gray-700">{dept.name}</span>
                                <span className="text-xs font-bold text-gray-900">{dept.count} • {dept.percent}%</span>
                              </div>
                              <div className="w-full bg-gray-100 rounded-full h-1.5">
                                <div className={`${dept.color} h-1.5 rounded-full`} style={{width: `${dept.percent}%`}}></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right: Company Structure */}
                      <div>
                        <div className="text-xs font-bold text-gray-900 mb-3">Company Structure</div>

                        <div className="mb-4">
                          <div className="text-[10px] font-bold text-gray-700 mb-2">Legal / Operating Entity</div>
                          <div className="space-y-1.5 text-xs text-gray-700">
                            <div className="flex justify-between">
                              <span className="text-gray-500">Entity Name:</span>
                              <span className="font-medium">Sleepify Inc.</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-500">Registration Number:</span>
                              <span className="font-medium">EIN 12-3878700</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-500">Headquarters:</span>
                              <span className="font-medium">Los Angeles, US</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-500">Main Office:</span>
                              <span className="font-medium">SoHo, NYC, US</span>
                            </div>
                          </div>
                        </div>

                        <div>
                          <div className="text-[10px] font-bold text-gray-700 mb-2">Functional Structure</div>
                          <div className="overflow-x-auto">
                            <table className="w-full text-xs">
                              <thead>
                                <tr className="border-b border-gray-200">
                                  <th className="text-left py-1.5 font-bold text-gray-900">Function</th>
                                  <th className="text-left py-1.5 font-bold text-gray-900">Lead</th>
                                  <th className="text-right py-1.5 font-bold text-gray-900">Size</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-100">
                                <tr>
                                  <td className="py-1.5 text-gray-700">CEO / Commercial</td>
                                  <td className="py-1.5 text-gray-700">Fabio Maccheroni</td>
                                  <td className="py-1.5 text-right text-gray-700">—</td>
                                </tr>
                                <tr>
                                  <td className="py-1.5 text-gray-700">COO / Product & Ops</td>
                                  <td className="py-1.5 text-gray-700">Margherita Mason</td>
                                  <td className="py-1.5 text-right text-gray-700">—</td>
                                </tr>
                                <tr>
                                  <td className="py-1.5 text-gray-700">Sales Team</td>
                                  <td className="py-1.5 text-gray-700">—</td>
                                  <td className="py-1.5 text-right text-gray-700">10</td>
                                </tr>
                                <tr>
                                  <td className="py-1.5 text-gray-700">Operations Team</td>
                                  <td className="py-1.5 text-gray-700">—</td>
                                  <td className="py-1.5 text-right text-gray-700">8</td>
                                </tr>
                                <tr>
                                  <td className="py-1.5 text-gray-700">Engineering Team</td>
                                  <td className="py-1.5 text-gray-700">—</td>
                                  <td className="py-1.5 text-right text-gray-700">4</td>
                                </tr>
                                <tr>
                                  <td className="py-1.5 text-gray-700">Product Team</td>
                                  <td className="py-1.5 text-gray-700">—</td>
                                  <td className="py-1.5 text-right text-gray-700">2</td>
                                </tr>
                                <tr>
                                  <td className="py-1.5 text-gray-700">Marketing Team</td>
                                  <td className="py-1.5 text-gray-700">—</td>
                                  <td className="py-1.5 text-right text-gray-700">2</td>
                                </tr>
                                <tr>
                                  <td className="py-1.5 text-gray-700">Finance & HR</td>
                                  <td className="py-1.5 text-gray-700">—</td>
                                  <td className="py-1.5 text-right text-gray-700">2</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-4">
                      <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 03 Dec 2025</div>
                      <div className="flex items-center gap-2">
                        <button className="p-1 hover:bg-gray-100 rounded"><Edit2 size={14} className="text-gray-400" /></button>
                        <button className="p-1 hover:bg-gray-100 rounded"><MessageSquare size={14} className="text-gray-400" /></button>
                        <button className="text-xs px-3 py-1 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">Add Note</button>
                      </div>
                    </div>
                  </SectionCard>

                  {/* 3. HIRING PLAN & TEAM SCALING */}
                  <SectionCard title="Hiring Plan & Team Scaling" subtitle="Growth Strategy" className="mb-4 md:mb-5">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                      <div className="bg-gray-50 rounded p-3">
                        <div className="text-[10px] text-gray-500 mb-1">Current Headcount</div>
                        <div className="text-xl font-bold text-gray-900">28</div>
                      </div>
                      <div className="bg-gray-50 rounded p-3">
                        <div className="text-[10px] text-gray-500 mb-1">9 Months Ago</div>
                        <div className="text-xl font-bold text-gray-900">18</div>
                      </div>
                      <div className="bg-gray-50 rounded p-3">
                        <div className="text-[10px] text-gray-500 mb-1">Growth</div>
                        <div className="text-xl font-bold text-green-600">+10</div>
                      </div>
                      <div className="bg-gray-50 rounded p-3">
                        <div className="text-[10px] text-gray-500 mb-1">12-Month Target</div>
                        <div className="text-xl font-bold text-purple-900">35</div>
                      </div>
                    </div>

                    <div className="text-xs font-bold text-gray-900 mb-3">Planned Hires</div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-2 font-bold text-gray-900">Planned Role</th>
                            <th className="text-left py-2 font-bold text-gray-900">Target Timing</th>
                            <th className="text-center py-2 font-bold text-gray-900">Count</th>
                            <th className="text-left py-2 font-bold text-gray-900">Purpose</th>
                            <th className="text-left py-2 font-bold text-gray-900">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          <tr>
                            <td className="py-2 text-gray-900 font-medium">CTO / Head of Engineering</td>
                            <td className="py-2 text-gray-700">Next 6 Months</td>
                            <td className="py-2 text-center text-gray-700">1</td>
                            <td className="py-2 text-gray-700">Lead technical architecture and engineering scale-up</td>
                            <td className="py-2">
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">Planned</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="py-2 text-gray-900 font-medium">Senior Software Engineer</td>
                            <td className="py-2 text-gray-700">Next 6 Months</td>
                            <td className="py-2 text-center text-gray-700">2</td>
                            <td className="py-2 text-gray-700">Support product development and platform reliability</td>
                            <td className="py-2">
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">Planned</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="py-2 text-gray-900 font-medium">Finance Lead</td>
                            <td className="py-2 text-gray-700">Next 6–12 Months</td>
                            <td className="py-2 text-center text-gray-700">1</td>
                            <td className="py-2 text-gray-700">Own financial reporting, budgeting and fundraising support</td>
                            <td className="py-2">
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">Planned</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="py-2 text-gray-900 font-medium">Operations Manager</td>
                            <td className="py-2 text-gray-700">Next 12 Months</td>
                            <td className="py-2 text-center text-gray-700">1</td>
                            <td className="py-2 text-gray-700">Support fulfilment and retail expansion</td>
                            <td className="py-2">
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-100 text-yellow-800">Considering</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="py-2 text-gray-900 font-medium">Sales Associates</td>
                            <td className="py-2 text-gray-700">Next 12 Months</td>
                            <td className="py-2 text-center text-gray-700">2</td>
                            <td className="py-2 text-gray-700">Expand customer acquisition capacity</td>
                            <td className="py-2">
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">Planned</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="flex items-center gap-2 mt-4">
                      <button className="text-xs px-3 py-1.5 bg-purple-600 text-white rounded hover:bg-purple-700">Add Planned Hire</button>
                      <button className="text-xs px-3 py-1.5 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">Edit Hiring Plan</button>
                      <button className="text-xs px-3 py-1.5 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">Create Task</button>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-4">
                      <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 03 Dec 2025</div>
                      <div className="flex items-center gap-2">
                        <button className="p-1 hover:bg-gray-100 rounded"><Edit2 size={14} className="text-gray-400" /></button>
                        <button className="p-1 hover:bg-gray-100 rounded"><MessageSquare size={14} className="text-gray-400" /></button>
                      </div>
                    </div>
                  </SectionCard>

                  {/* 4. KEY NOTES */}
                  <SectionCard title="Key Notes" subtitle="Observations & Actions" className="mb-4 md:mb-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setNoteTypeFilter('all')}
                          className={`text-xs px-3 py-1 rounded ${noteTypeFilter === 'all' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                        >
                          All
                        </button>
                        <button
                          onClick={() => setNoteTypeFilter('observation')}
                          className={`text-xs px-3 py-1 rounded ${noteTypeFilter === 'observation' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                        >
                          Observation
                        </button>
                        <button
                          onClick={() => setNoteTypeFilter('concern')}
                          className={`text-xs px-3 py-1 rounded ${noteTypeFilter === 'concern' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                        >
                          Concern
                        </button>
                        <button
                          onClick={() => setNoteTypeFilter('next-action')}
                          className={`text-xs px-3 py-1 rounded ${noteTypeFilter === 'next-action' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                        >
                          Next Action
                        </button>
                      </div>
                      <button
                        onClick={() => setAddNoteModalOpen(true)}
                        className="text-xs px-3 py-1.5 bg-purple-600 text-white rounded hover:bg-purple-700 flex items-center gap-1"
                      >
                        <Plus size={14} />
                        Add Note
                      </button>
                    </div>

                    <div className="space-y-3">
                      {/* Note 1 */}
                      <div className="border border-gray-200 rounded-lg p-3 relative">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-800">Observation</span>
                            <span className="text-xs text-gray-500">•</span>
                            <span className="text-xs text-gray-500">Founder Profiles</span>
                          </div>
                          <div className="relative">
                            <button
                              onClick={() => setNoteMenuOpen(noteMenuOpen === 1 ? null : 1)}
                              className="p-1 hover:bg-gray-100 rounded"
                            >
                              <MoreHorizontal size={14} className="text-gray-400" />
                            </button>
                            {noteMenuOpen === 1 && (
                              <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Edit Note</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Add Comment</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Create Task</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Mark Resolved</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Add to Investment Memo</button>
                              </div>
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-gray-700 mb-2">Founders demonstrate strong consumer brand, product positioning and digital acquisition experience.</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-[10px] text-gray-500">
                            <span>Amara Diallo</span>
                            <span>•</span>
                            <span>10 Feb 2026</span>
                          </div>
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-gray-100 text-gray-700">Recorded</span>
                        </div>
                      </div>

                      {/* Note 2 */}
                      <div className="border border-gray-200 rounded-lg p-3 relative">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-100 text-yellow-800">Concern</span>
                            <span className="text-xs text-gray-500">•</span>
                            <span className="text-xs text-gray-500">Team Composition</span>
                          </div>
                          <div className="relative">
                            <button
                              onClick={() => setNoteMenuOpen(noteMenuOpen === 2 ? null : 2)}
                              className="p-1 hover:bg-gray-100 rounded"
                            >
                              <MoreHorizontal size={14} className="text-gray-400" />
                            </button>
                            {noteMenuOpen === 2 && (
                              <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Edit Note</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Add Comment</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Create Task</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Mark Resolved</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Add to Investment Memo</button>
                              </div>
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-gray-700 mb-2">No dedicated CTO or Head of Engineering is currently identified. Need clarity on ownership of technical architecture and platform scalability.</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-[10px] text-gray-500">
                            <span>Amara Diallo</span>
                            <span>•</span>
                            <span>10 Feb 2026</span>
                          </div>
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-100 text-yellow-800">Open</span>
                        </div>
                      </div>

                      {/* Note 3 */}
                      <div className="border border-gray-200 rounded-lg p-3 relative">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-800">Concern</span>
                            <span className="text-xs text-gray-500">•</span>
                            <span className="text-xs text-gray-500">Company Structure</span>
                          </div>
                          <div className="relative">
                            <button
                              onClick={() => setNoteMenuOpen(noteMenuOpen === 3 ? null : 3)}
                              className="p-1 hover:bg-gray-100 rounded"
                            >
                              <MoreHorizontal size={14} className="text-gray-400" />
                            </button>
                            {noteMenuOpen === 3 && (
                              <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Edit Note</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Add Comment</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Create Task</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Mark Resolved</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Add to Investment Memo</button>
                              </div>
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-gray-700 mb-2">Finance function currently consists of one employee. Confirm who owns financial reporting, budgeting and future fundraising preparation.</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-[10px] text-gray-500">
                            <span>James Okonkwo</span>
                            <span>•</span>
                            <span>11 Feb 2026</span>
                          </div>
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-100 text-yellow-800">Open</span>
                        </div>
                      </div>

                      {/* Note 4 */}
                      <div className="border border-gray-200 rounded-lg p-3 relative">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">Next Action</span>
                            <span className="text-xs text-gray-500">•</span>
                            <span className="text-xs text-gray-500">Hiring Plan & Team Scaling</span>
                          </div>
                          <div className="relative">
                            <button
                              onClick={() => setNoteMenuOpen(noteMenuOpen === 4 ? null : 4)}
                              className="p-1 hover:bg-gray-100 rounded"
                            >
                              <MoreHorizontal size={14} className="text-gray-400" />
                            </button>
                            {noteMenuOpen === 4 && (
                              <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Edit Note</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Add Comment</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Create Task</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Mark Resolved</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Add to Investment Memo</button>
                              </div>
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-gray-700 mb-2">Request the company's 12-month hiring plan and confirm timing for CTO and Finance Lead recruitment.</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-[10px] text-gray-500">
                            <span>Kwame A.</span>
                            <span>•</span>
                            <span>11 Feb 2026</span>
                          </div>
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">Task Created</span>
                        </div>
                      </div>
                    </div>
                  </SectionCard>

                  {/* Add Note Modal */}
                  {addNoteModalOpen && (
                    <>
                      <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setAddNoteModalOpen(false)}></div>
                      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-2xl z-50 w-[90%] max-w-2xl">
                        <div className="flex items-center justify-between p-5 border-b border-gray-200">
                          <h3 className="text-base font-bold text-gray-900">Add Note</h3>
                          <button onClick={() => setAddNoteModalOpen(false)} className="p-1 hover:bg-gray-100 rounded">
                            <X size={18} className="text-gray-400" />
                          </button>
                        </div>

                        <div className="p-5 space-y-4">
                          <div>
                            <label className="text-xs font-bold text-gray-900 mb-2 block">Note Type</label>
                            <div className="flex gap-2">
                              <button className="px-3 py-2 text-xs rounded border border-gray-300 hover:bg-gray-50">Observation</button>
                              <button className="px-3 py-2 text-xs rounded border border-gray-300 hover:bg-gray-50">Concern</button>
                              <button className="px-3 py-2 text-xs rounded border border-gray-300 hover:bg-gray-50">Next Action</button>
                            </div>
                          </div>

                          <div>
                            <label className="text-xs font-bold text-gray-900 mb-2 block">Note Content</label>
                            <textarea
                              className="w-full border border-gray-300 rounded-lg p-3 text-xs resize-none focus:outline-none focus:ring-2 focus:ring-purple-600"
                              rows={4}
                              placeholder="Enter your note..."
                            ></textarea>
                          </div>

                          <div>
                            <label className="text-xs font-bold text-gray-900 mb-2 block">Related Section</label>
                            <select className="w-full border border-gray-300 rounded-lg p-2 text-xs">
                              <option>Founder Profiles</option>
                              <option>Team Composition & Company Structure</option>
                              <option>Hiring Plan & Team Scaling</option>
                            </select>
                          </div>

                          <div className="flex items-center gap-4">
                            <label className="flex items-center gap-2 text-xs text-gray-700">
                              <input type="checkbox" className="rounded" />
                              Create Task
                            </label>
                            <label className="flex items-center gap-2 text-xs text-gray-700">
                              <input type="checkbox" className="rounded" />
                              Add to Investment Memo
                            </label>
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-2 p-5 border-t border-gray-200">
                          <button
                            onClick={() => setAddNoteModalOpen(false)}
                            className="px-4 py-2 text-xs font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => setAddNoteModalOpen(false)}
                            className="px-4 py-2 text-xs font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700"
                          >
                            Save Note
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </section>
              </div>
            )}

            {activeSection === 'product' && (
              <div className="space-y-5 md:space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <section>
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-1 h-6 bg-[#7030A0] rounded-full" />
                    <h2 className="text-lg md:text-xl font-black text-gray-900 tracking-tight">Product & Tech Solution</h2>
                  </div>

                  {/* 1. PRODUCT OVERVIEW */}
                  <SectionCard title="Product Overview" subtitle="Company Information" className="mb-4 md:mb-5">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Left: Problem & Solution */}
                      <div className="space-y-4">
                        <div>
                          <div className="text-xs font-bold text-gray-900 mb-2">Problem</div>
                          <p className="text-xs text-gray-700">Consumers purchasing premium mattresses online may face uncertainty around comfort, product quality and the risk of buying a high-ticket sleep product without trying it first.</p>
                        </div>

                        <div>
                          <div className="text-xs font-bold text-gray-900 mb-2">Solution</div>
                          <p className="text-xs text-gray-700">Sleepify offers premium hybrid mattresses through a direct-to-consumer model, supported by a 100-night trial and 10-year warranty.</p>
                        </div>

                        <div>
                          <div className="text-xs font-bold text-gray-900 mb-2">Primary Users</div>
                          <p className="text-xs text-gray-700">U.S. consumers seeking premium mattresses through convenient online purchasing and physical retail access.</p>
                        </div>
                      </div>

                      {/* Right: Products & How It Works */}
                      <div className="space-y-4">
                        <div>
                          <div className="text-xs font-bold text-gray-900 mb-3">Products</div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-xs">
                              <div className="w-1.5 h-1.5 rounded-full bg-purple-600"></div>
                              <span className="text-gray-700">Sleepify Essential</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                              <div className="w-1.5 h-1.5 rounded-full bg-purple-600"></div>
                              <span className="text-gray-700">Sleepify Monolith</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs">
                              <div className="w-1.5 h-1.5 rounded-full bg-purple-600"></div>
                              <span className="text-gray-700">Sleepify Zenith</span>
                            </div>
                          </div>
                        </div>

                        <div>
                          <div className="text-xs font-bold text-gray-900 mb-3">How It Works</div>
                          <div className="space-y-2">
                            {[
                              'Customer selects a mattress online or through physical retail presence',
                              'Sleepify fulfils the order through its delivery and manufacturing model',
                              'Customer receives the mattress with a 100-night trial',
                              'Customer may retain or return the product under the stated policy'
                            ].map((step, idx) => (
                              <div key={idx} className="flex items-start gap-2">
                                <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                  <span className="text-[10px] font-bold text-purple-700">{idx + 1}</span>
                                </div>
                                <p className="text-xs text-gray-700 flex-1">{step}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100 mt-4">
                      <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 03 Dec 2025</div>
                    </div>
                  </SectionCard>

                  {/* 2. PRODUCT READINESS */}
                  <SectionCard title="Product Readiness" subtitle="Current Status" className="mb-4 md:mb-5">
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs">
                        <tbody className="divide-y divide-gray-100">
                          <tr>
                            <td className="py-2 text-gray-600">Product Readiness Level</td>
                            <td className="py-2 text-gray-900 font-medium text-right">TRL 9</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-gray-600">Commercial Status</td>
                            <td className="py-2 text-gray-900 font-medium text-right">Available for purchase</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-gray-600">Products Available</td>
                            <td className="py-2 text-gray-900 font-medium text-right">Essential, Monolith, Zenith</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-gray-600">Trial Policy</td>
                            <td className="py-2 text-gray-900 font-medium text-right">100-night trial</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-gray-600">Warranty Policy</td>
                            <td className="py-2 text-gray-900 font-medium text-right">10-year warranty</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-gray-600">Sales Channel</td>
                            <td className="py-2 text-gray-900 font-medium text-right">Online D2C and physical retail</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="pt-4 border-t border-gray-100 mt-4">
                      <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 03 Dec 2025</div>
                    </div>
                  </SectionCard>

                  {/* 3. TECHNOLOGY & SUPPORTING INFORMATION */}
                  <SectionCard title="Technology & Supporting Information" subtitle="Product Details" className="mb-4 md:mb-5">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Left: Product Construction */}
                      <div>
                        <div className="text-xs font-bold text-gray-900 mb-3">Product Construction</div>
                        <p className="text-xs text-gray-700 mb-3">Sleepify's mattresses are described as using hybrid construction combining memory foam, cooling gel and spring systems.</p>

                        <div className="text-[10px] font-bold text-gray-700 mb-2">Features</div>
                        <div className="space-y-1 mb-4">
                          {['Memory Foam', 'Cooling Gel', 'Spring System', 'Hybrid Mattress Construction'].map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-gray-700">
                              <div className="w-1.5 h-1.5 rounded-full bg-purple-600"></div>
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>

                        <div className="text-[10px] font-bold text-gray-700 mb-2">Materials</div>
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-xs text-gray-700">
                            <div className="w-1.5 h-1.5 rounded-full bg-purple-600"></div>
                            <span>CertiPUR-US certified foam components</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-700">
                            <div className="w-1.5 h-1.5 rounded-full bg-purple-600"></div>
                            <span>Sustainable fabrics</span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Manufacturing */}
                      <div>
                        <div className="text-xs font-bold text-gray-900 mb-3">Manufacturing</div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-xs">
                            <tbody className="divide-y divide-gray-100">
                              <tr>
                                <td className="py-2 text-gray-600">Manufacturing Partnerships</td>
                                <td className="py-2 text-gray-900 font-medium text-right">North Carolina and China</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100 mt-4">
                      <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 10 Feb 2026</div>
                    </div>
                  </SectionCard>

                </section>
              </div>
            )}

            {activeSection === 'market' && (
              <div className="space-y-5 md:space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <section>
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-1 h-6 bg-[#7030A0] rounded-full" />
                    <h2 className="text-lg md:text-xl font-black text-gray-900 tracking-tight">Market</h2>
                  </div>

                  {/* Row 1: Market Segment & Industry */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5 mb-4 md:mb-5">
                    {/* 1. MARKET SEGMENT */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                      <div className="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
                        <div>
                          <h3 className="text-xs font-bold text-gray-900">Market Segment</h3>
                          <span className="text-[9px] uppercase tracking-wider text-purple-600 font-semibold">Customer Focus</span>
                        </div>
                      </div>

                      <div className="px-5 py-4">
                        {editingMarketCard === 'segment' ? (
                          <MarketContentEditor
                            cardType="Market Segment"
                            initialContent={marketEditContent}
                            placeholder="Enter a short paragraph describing the target market segment, customer profile, geography served and sales channel."
                            onSave={handleSaveMarketCard}
                            onCancel={handleCancelMarketEdit}
                          />
                        ) : (
                          <>
                            <p className="text-xs text-gray-700 mb-4 leading-relaxed">Sleepify targets U.S. consumers seeking premium mattresses and sleep products through online direct-to-consumer channels supported by physical retail access. Its initial urban presence includes Los Angeles and New York, with the product proposition focused on reducing uncertainty around purchasing premium mattresses online.</p>

                            <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-600">Geography Served</span>
                                <span className="text-gray-900 font-medium">United States</span>
                              </div>
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-600">Sales Channel</span>
                                <span className="text-gray-900 font-medium">Online D2C + Physical Retail</span>
                              </div>
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-600">Customer Demographics</span>
                                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] bg-gray-100 text-gray-600">Missing Data</span>
                              </div>
                            </div>

                            {marketCommentOpen === 'segment' && (
                              <MarketCommentBox
                                onPost={(comment) => handlePostMarketComment('segment', comment)}
                                onCancel={() => setMarketCommentOpen(null)}
                              />
                            )}
                          </>
                        )}
                      </div>

                      {editingMarketCard !== 'segment' && (
                        <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
                          <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 03 Dec 2025</div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleEditMarketCard('segment')}
                              className="p-1 hover:bg-gray-100 rounded"
                            >
                              <Edit2 size={14} className="text-gray-400" />
                            </button>
                            <button
                              onClick={() => setMarketCommentOpen('segment')}
                              className="p-1 hover:bg-gray-100 rounded"
                            >
                              <MessageSquare size={14} className="text-gray-400" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 2. INDUSTRY */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                      <div className="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
                        <div>
                          <h3 className="text-xs font-bold text-gray-900">Industry</h3>
                          <span className="text-[9px] uppercase tracking-wider text-purple-600 font-semibold">Classification</span>
                        </div>
                      </div>

                      <div className="px-5 py-4">
                        {editingMarketCard === 'industry' ? (
                          <MarketContentEditor
                            cardType="Industry"
                            initialContent={marketEditContent}
                            placeholder="Enter a short paragraph describing the industry, business category and revenue model."
                            onSave={handleSaveMarketCard}
                            onCancel={handleCancelMarketEdit}
                          />
                        ) : (
                          <>
                            <p className="text-xs text-gray-700 mb-4 leading-relaxed">Sleepify operates in the U.S. home furnishings and sleep products industry, offering premium mattresses through a direct-to-consumer e-commerce model with selective physical retail presence. Revenue is generated through direct product sales.</p>

                            <div className="flex flex-wrap gap-2 mb-4">
                              <span className="inline-flex items-center px-2 py-1 rounded text-[10px] font-medium bg-purple-50 text-purple-700">Consumer Goods</span>
                              <span className="inline-flex items-center px-2 py-1 rounded text-[10px] font-medium bg-purple-50 text-purple-700">Home Furnishings</span>
                              <span className="inline-flex items-center px-2 py-1 rounded text-[10px] font-medium bg-purple-50 text-purple-700">D2C E-commerce</span>
                              <span className="inline-flex items-center px-2 py-1 rounded text-[10px] font-medium bg-purple-50 text-purple-700">Premium Sleep Products</span>
                              <span className="inline-flex items-center px-2 py-1 rounded text-[10px] font-medium bg-purple-50 text-purple-700">United States</span>
                            </div>

                            <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-600">Industry Classification Code</span>
                                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] bg-gray-100 text-gray-600">Missing Data</span>
                              </div>
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-600">Regulatory / Compliance Requirements</span>
                                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] bg-gray-100 text-gray-600">Missing Data</span>
                              </div>
                            </div>

                            {marketCommentOpen === 'industry' && (
                              <MarketCommentBox
                                onPost={(comment) => handlePostMarketComment('industry', comment)}
                                onCancel={() => setMarketCommentOpen(null)}
                              />
                            )}
                          </>
                        )}
                      </div>

                      {editingMarketCard !== 'industry' && (
                        <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
                          <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 03 Dec 2025</div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleEditMarketCard('industry')}
                              className="p-1 hover:bg-gray-100 rounded"
                            >
                              <Edit2 size={14} className="text-gray-400" />
                            </button>
                            <button
                              onClick={() => setMarketCommentOpen('industry')}
                              className="p-1 hover:bg-gray-100 rounded"
                            >
                              <MessageSquare size={14} className="text-gray-400" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Row 2: TAM, SAM & SOM */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden mb-4 md:mb-5">
                    <div className="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
                      <div>
                        <h3 className="text-xs font-bold text-gray-900">TAM, SAM & SOM</h3>
                        <span className="text-[9px] uppercase tracking-wider text-purple-600 font-semibold">Market Sizing</span>
                      </div>
                    </div>

                    <div className="px-5 py-4">
                      {editingMarketCard === 'tam-sam-som' ? (
                        <MarketContentEditor
                          cardType="TAM, SAM & SOM"
                          initialContent={marketEditContent}
                          placeholder="Enter market sizing information using headings for Market Served, TAM, SAM, SOM and Assumptions."
                          onSave={handleSaveMarketCard}
                          onCancel={handleCancelMarketEdit}
                          helperText="Enter market sizing as narrative paragraphs. Use headings like 'Total Addressable Market (TAM): [size]' followed by explanation."
                        />
                      ) : (
                        <>
                          <div className="space-y-4">
                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Market Served</h4>
                              <p className="text-xs text-gray-700 leading-relaxed">Sleepify serves urban, health-conscious consumers in the United States seeking premium sleep products. The relevant market includes adults with mid-to-high income who prioritise wellness, comfort and convenience, and who value customer-friendly policies such as trial periods and warranties.</p>
                            </div>

                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Total Addressable Market (TAM): <span className="text-purple-600">US$3.5B–US$9.0B</span></h4>
                              <p className="text-xs text-gray-700 leading-relaxed">Sleepify operates in the United States premium mattress and sleep-products segment. The company-reported TAM estimate is US$3.5B–US$9.0B for the premium sleep segment.</p>
                            </div>

                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Serviceable Addressable Market (SAM): <span className="text-gray-400">Missing Data</span></h4>
                              <p className="text-xs text-gray-700 leading-relaxed">No SAM information has been added for this section.</p>
                            </div>

                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Serviceable Obtainable Market (SOM): <span className="text-purple-600">US$20M–US$50M</span></h4>
                              <p className="text-xs text-gray-700 leading-relaxed">For an early-stage D2C brand with limited physical presence, Sleepify's near-term obtainable market is estimated at US$20M–US$50M, based on approximately 0.5% market share assumption.</p>
                            </div>

                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Assumptions</h4>
                              <ul className="space-y-1">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Premium mattress demand is supported by increasing focus on sleep quality and wellness</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Sleepify targets premium urban consumers purchasing through online and physical retail channels</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Competition from larger brands may limit initial market share</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Trial and warranty policies are relevant to customer conversion and trust</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>TAM methodology and detailed SAM calculation have not been provided</span>
                                </li>
                              </ul>
                            </div>
                          </div>

                          {marketCommentOpen === 'tam-sam-som' && (
                            <MarketCommentBox
                              onPost={(comment) => handlePostMarketComment('tam-sam-som', comment)}
                              onCancel={() => setMarketCommentOpen(null)}
                            />
                          )}
                        </>
                      )}
                    </div>

                    {editingMarketCard !== 'tam-sam-som' && (
                      <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
                        <div className="text-[10px] text-gray-400">Source: Company Data + 6igma Note • Updated: 10 Feb 2026</div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditMarketCard('tam-sam-som')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Edit2 size={14} className="text-gray-400" />
                          </button>
                          <button
                            onClick={() => setMarketCommentOpen('tam-sam-som')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <MessageSquare size={14} className="text-gray-400" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Row 3: Industry Value Chain */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden mb-4 md:mb-5">
                    <div className="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
                      <div>
                        <h3 className="text-xs font-bold text-gray-900">Industry Value Chain</h3>
                        <span className="text-[9px] uppercase tracking-wider text-purple-600 font-semibold">Product & Revenue Flow</span>
                      </div>
                    </div>

                    <div className="px-5 py-4">
                      {editingMarketCard === 'value-chain' ? (
                        <MarketContentEditor
                          cardType="Industry Value Chain"
                          initialContent={marketEditContent}
                          placeholder="Enter a paragraph explaining the value chain, followed by Upstream and Downstream bullet lists."
                          onSave={handleSaveMarketCard}
                          onCancel={handleCancelMarketEdit}
                          helperText="Describe the value chain using a short paragraph and bullet lists for Upstream and Downstream."
                        />
                      ) : (
                        <>
                          <p className="text-xs text-gray-700 leading-relaxed mb-4">Sleepify operates as a direct-to-consumer retailer serving both individual consumers and selected institutional customers. Its value chain includes material sourcing, manufacturing in the United States and China, and direct sales through e-commerce and showroom channels.</p>

                          <div className="space-y-4">
                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Upstream:</h4>
                              <ul className="space-y-1">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Mattress and bedding material suppliers, including latex, foam and fabric manufacturers</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Manufacturing partners in the United States and China</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Named material suppliers: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Production capacity: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                                </li>
                              </ul>
                            </div>

                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Downstream:</h4>
                              <ul className="space-y-1">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>U.S. premium mattress consumers</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Hospitality clients: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Institutional customer segments: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Customer concentration: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                                </li>
                              </ul>
                            </div>
                          </div>

                          {marketCommentOpen === 'value-chain' && (
                            <MarketCommentBox
                              onPost={(comment) => handlePostMarketComment('value-chain', comment)}
                              onCancel={() => setMarketCommentOpen(null)}
                            />
                          )}
                        </>
                      )}
                    </div>

                    {editingMarketCard !== 'value-chain' && (
                      <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
                        <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 03 Dec 2025</div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditMarketCard('value-chain')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Edit2 size={14} className="text-gray-400" />
                          </button>
                          <button
                            onClick={() => setMarketCommentOpen('value-chain')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <MessageSquare size={14} className="text-gray-400" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Row 4: Industry Trends */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
                      <div>
                        <h3 className="text-xs font-bold text-gray-900">Industry Trends</h3>
                        <span className="text-[9px] uppercase tracking-wider text-purple-600 font-semibold">Market Themes</span>
                      </div>
                    </div>

                    <div className="px-5 py-4">
                      {editingMarketCard === 'trends' ? (
                        <MarketContentEditor
                          cardType="Industry Trends"
                          initialContent={marketEditContent}
                          placeholder="Enter a short paragraph summarising relevant industry trends and their relevance to the company."
                          onSave={handleSaveMarketCard}
                          onCancel={handleCancelMarketEdit}
                          minHeight={160}
                        />
                      ) : (
                        <>
                          <p className="text-xs text-gray-700 leading-relaxed">Key trends include growing consumer demand for premium sleep solutions, increased focus on sleep quality and health, direct-to-consumer business models, use of sustainable and advanced materials, and digital-first marketing strategies. The pitch deck highlights the prevalence of sleep disorders, consumer dissatisfaction with traditional mattresses, and the importance of convenience, risk-free trials and competitive pricing.</p>

                          {marketCommentOpen === 'trends' && (
                            <MarketCommentBox
                              onPost={(comment) => handlePostMarketComment('trends', comment)}
                              onCancel={() => setMarketCommentOpen(null)}
                            />
                          )}
                        </>
                      )}
                    </div>

                    {editingMarketCard !== 'trends' && (
                      <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[10px] text-gray-400">
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-green-100 text-green-700 font-medium">Current</span>
                          <span>Source: Company Data • Updated: 03 Dec 2025</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditMarketCard('trends')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Edit2 size={14} className="text-gray-400" />
                          </button>
                          <button
                            onClick={() => setMarketCommentOpen('trends')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <MessageSquare size={14} className="text-gray-400" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              </div>
            )}

            {activeSection === 'traction' && (
              <TractionSection
                editingTractionCard={editingTractionCard}
                tractionCommentOpen={tractionCommentOpen}
                trendSummaryStatus={trendSummaryStatus}
                financialSummaryStatus={financialSummaryStatus}
                milestonesEditContent={milestonesEditContent}
                customersChartData={customersChartData}
                revenueChartData={revenueChartData}
                profitLossChartData={profitLossChartData}
                onEditCard={handleEditTractionCard}
                onSaveCard={handleSaveTractionCard}
                onCancelEdit={handleCancelTractionEdit}
                onPostComment={handlePostTractionComment}
                onSetCommentOpen={setTractionCommentOpen}
                onSetTrendSummaryStatus={setTrendSummaryStatus}
                onSetFinancialSummaryStatus={setFinancialSummaryStatus}
              />
            )}
            {activeSection === 'business-model' && (
              <div className="space-y-5 md:space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <section>
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-1 h-6 bg-[#7030A0] rounded-full" />
                    <h2 className="text-lg md:text-xl font-black text-gray-900 tracking-tight">Business Model</h2>
                  </div>

                  {/* 1. BUSINESS MODEL OVERVIEW */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden mb-4 md:mb-5">
                    <div className="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
                      <div>
                        <h3 className="text-xs font-bold text-gray-900">Business Model Overview</h3>
                        <span className="text-[9px] uppercase tracking-wider text-purple-600 font-semibold">How the Company Makes Money</span>
                      </div>
                    </div>

                    <div className="px-5 py-4">
                      {editingBusinessCard === 'overview' ? (
                        <MarketContentEditor
                          cardType="Business Model Overview"
                          initialContent={businessEditContent}
                          placeholder="Describe how the company makes money, the main products sold, the customer channel, manufacturing or delivery model, and any missing information. Use short paragraphs and bullet points."
                          onSave={handleSaveBusinessCard}
                          onCancel={handleCancelBusinessEdit}
                        />
                      ) : (
                        <>
                          <p className="text-xs text-gray-700 leading-relaxed mb-4">Sleepify operates a direct-to-consumer business model focused on selling premium mattresses and sleep products to consumers in the United States. Products are distributed through online sales channels supported by physical retail presence, while customer-friendly policies such as a 100-night trial and 10-year warranty are intended to reduce purchase hesitation.</p>

                          <div className="mb-4">
                            <h4 className="text-xs font-bold text-gray-900 mb-2">Key Model Components:</h4>
                            <ul className="space-y-1">
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-1">•</span>
                                <span><strong>Product Sales:</strong> Premium mattresses and sleep products</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-1">•</span>
                                <span><strong>Customer Channel:</strong> Online D2C with physical retail presence</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-1">•</span>
                                <span><strong>Target Market:</strong> U.S. premium mattress consumers</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-1">•</span>
                                <span><strong>Products Mentioned:</strong> Sleepify Essential, Sleepify Monolith and Sleepify Zenith</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-1">•</span>
                                <span><strong>Customer Conversion Support:</strong> 100-night trial and 10-year warranty</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-1">•</span>
                                <span><strong>Manufacturing Model:</strong> Manufacturing partnerships in North Carolina and China mentioned</span>
                              </li>
                            </ul>
                          </div>

                          <div>
                            <h4 className="text-xs font-bold text-gray-900 mb-2">Missing Information:</h4>
                            <ul className="space-y-1">
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-1">•</span>
                                <span>Unit economics</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-1">•</span>
                                <span>Product-level margins</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-1">•</span>
                                <span>Return-rate economics</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-1">•</span>
                                <span>Revenue split by sales channel</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-1">•</span>
                                <span>Repeat purchase or accessory revenue strategy</span>
                              </li>
                            </ul>
                          </div>

                          {businessCommentOpen === 'overview' && (
                            <MarketCommentBox
                              onPost={(comment) => handlePostBusinessComment('overview', comment)}
                              onCancel={() => setBusinessCommentOpen(null)}
                            />
                          )}
                        </>
                      )}
                    </div>

                    {editingBusinessCard !== 'overview' && (
                      <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
                        <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 03 Dec 2025</div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditBusinessCard('overview')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Edit2 size={14} className="text-gray-400" />
                          </button>
                          <button
                            onClick={() => setBusinessCommentOpen('overview')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <MessageSquare size={14} className="text-gray-400" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 2. PRICING MODEL & REVENUE STREAMS */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden mb-4 md:mb-5">
                    <div className="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
                      <div>
                        <h3 className="text-xs font-bold text-gray-900">Pricing Model & Revenue Streams</h3>
                        <span className="text-[9px] uppercase tracking-wider text-purple-600 font-semibold">Pricing & Revenue</span>
                      </div>
                    </div>

                    <div className="px-5 py-4">
                      {editingBusinessCard === 'pricing' ? (
                        <MarketContentEditor
                          cardType="Pricing Model & Revenue Streams"
                          initialContent={businessEditContent}
                          placeholder="Describe pricing by product or service, revenue streams, channel revenue split and missing commercial information. If unknown, write Missing Data."
                          onSave={handleSaveBusinessCard}
                          onCancel={handleCancelBusinessEdit}
                        />
                      ) : (
                        <>
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Pricing Model */}
                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Pricing Model</h4>
                              <p className="text-xs text-gray-700 leading-relaxed mb-3">Sleepify sells premium mattress products directly to customers. Product-specific price points and discounting structure have not been confirmed in the available information.</p>

                              <div className="text-[10px] font-bold text-gray-700 mb-2">Products Mentioned:</div>
                              <ul className="space-y-1 mb-3">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Sleepify Essential — Pricing: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Sleepify Monolith — Pricing: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Sleepify Zenith — Pricing: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                                </li>
                              </ul>

                              <div className="text-[10px] font-bold text-gray-700 mb-2">Missing Information:</div>
                              <ul className="space-y-1">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Price by product model</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Discounting strategy</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Delivery fees</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Gross margin by product</span>
                                </li>
                              </ul>
                            </div>

                            {/* Revenue Streams */}
                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Revenue Streams</h4>

                              <div className="text-[10px] font-bold text-gray-700 mb-2">Confirmed / Mentioned:</div>
                              <ul className="space-y-1 mb-3">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Direct product sales from mattresses and sleep products</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Online D2C sales channel</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Physical retail sales presence</span>
                                </li>
                              </ul>

                              <div className="text-[10px] font-bold text-gray-700 mb-2">Missing Information:</div>
                              <ul className="space-y-1 mb-3">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Revenue by product line</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Revenue split between online and retail channels</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Accessories or add-on product revenue</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Recurring or subscription revenue</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Gross margin by revenue stream</span>
                                </li>
                              </ul>

                              <p className="text-xs text-gray-700 leading-relaxed italic">Based on currently available information, Sleepify appears primarily dependent on one-time direct product sales. Additional revenue diversification information has not been provided.</p>
                            </div>
                          </div>

                          {businessCommentOpen === 'pricing' && (
                            <MarketCommentBox
                              onPost={(comment) => handlePostBusinessComment('pricing', comment)}
                              onCancel={() => setBusinessCommentOpen(null)}
                            />
                          )}
                        </>
                      )}
                    </div>

                    {editingBusinessCard !== 'pricing' && (
                      <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
                        <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 03 Dec 2025</div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditBusinessCard('pricing')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Edit2 size={14} className="text-gray-400" />
                          </button>
                          <button
                            onClick={() => setBusinessCommentOpen('pricing')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <MessageSquare size={14} className="text-gray-400" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 3. KEY PARTNERS */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden mb-4 md:mb-5">
                    <div className="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
                      <div>
                        <h3 className="text-xs font-bold text-gray-900">Key Partners</h3>
                        <span className="text-[9px] uppercase tracking-wider text-purple-600 font-semibold">Partners & Suppliers</span>
                      </div>
                    </div>

                    <div className="px-5 py-4">
                      {editingBusinessCard === 'partners' ? (
                        <MarketContentEditor
                          cardType="Key Partners"
                          initialContent={businessEditContent}
                          placeholder="Describe key manufacturing, supplier, distribution, technology or commercial partners. Include partner names and contract roles only when available."
                          onSave={handleSaveBusinessCard}
                          onCancel={handleCancelBusinessEdit}
                        />
                      ) : (
                        <>
                          <p className="text-xs text-gray-700 leading-relaxed mb-4">Sleepify relies on external partners to support product manufacturing, material sourcing, sales distribution and customer fulfilment. Available information identifies partner categories and locations, but does not yet provide named counterparties or commercial terms.</p>

                          <div className="space-y-4">
                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Manufacturing Partners:</h4>
                              <ul className="space-y-1">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Manufacturing operations in North Carolina and China mentioned</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Named manufacturing partners: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Manufacturing capacity: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Contract terms: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                                </li>
                              </ul>
                            </div>

                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Material / Supplier Partners:</h4>
                              <ul className="space-y-1">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Foam, cooling gel, spring systems and sustainable fabrics referenced</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>CertiPUR-US certified foam components mentioned</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Named suppliers: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Supplier concentration: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                                </li>
                              </ul>
                            </div>

                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Distribution / Retail Partners:</h4>
                              <ul className="space-y-1">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Online D2C distribution mentioned</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Physical retail presence mentioned</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Delivery and fulfilment partner names: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                                </li>
                              </ul>
                            </div>
                          </div>

                          {businessCommentOpen === 'partners' && (
                            <MarketCommentBox
                              onPost={(comment) => handlePostBusinessComment('partners', comment)}
                              onCancel={() => setBusinessCommentOpen(null)}
                            />
                          )}
                        </>
                      )}
                    </div>

                    {editingBusinessCard !== 'partners' && (
                      <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
                        <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 03 Dec 2025</div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditBusinessCard('partners')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Edit2 size={14} className="text-gray-400" />
                          </button>
                          <button
                            onClick={() => setBusinessCommentOpen('partners')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <MessageSquare size={14} className="text-gray-400" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 4. CUSTOMERS & USE CASES */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden mb-4 md:mb-5">
                    <div className="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
                      <div>
                        <h3 className="text-xs font-bold text-gray-900">Customers & Use Cases</h3>
                        <span className="text-[9px] uppercase tracking-wider text-purple-600 font-semibold">Target Customers</span>
                      </div>
                    </div>

                    <div className="px-5 py-4">
                      {editingBusinessCard === 'customers' ? (
                        <MarketContentEditor
                          cardType="Customers & Use Cases"
                          initialContent={businessEditContent}
                          placeholder="Describe target customers, customer segments, product use cases, customer concentration and missing customer information."
                          onSave={handleSaveBusinessCard}
                          onCancel={handleCancelBusinessEdit}
                        />
                      ) : (
                        <>
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Customers */}
                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Customers</h4>
                              <p className="text-xs text-gray-700 leading-relaxed mb-3">Sleepify appears focused on U.S. consumers seeking premium mattresses and sleep products through convenient online purchasing supported by physical retail access.</p>

                              <div className="text-[10px] font-bold text-gray-700 mb-2">Customer Groups Mentioned:</div>
                              <ul className="space-y-1 mb-3">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Premium mattress consumers in the United States</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Urban consumers in markets including Los Angeles and New York</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Customers seeking lower-risk online purchase experiences</span>
                                </li>
                              </ul>

                              <div className="text-[10px] font-bold text-gray-700 mb-2">Missing Information:</div>
                              <ul className="space-y-1">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Number of paying customers</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Customer demographic profile</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Customer acquisition cost</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Customer retention or repeat purchase</span>
                                </li>
                              </ul>
                            </div>

                            {/* Use Cases */}
                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Use Cases</h4>

                              <div className="text-[10px] font-bold text-gray-700 mb-2">Primary Consumer Use Cases:</div>
                              <ul className="space-y-1 mb-3">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Purchasing a premium mattress online with reduced purchase risk</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Accessing a hybrid mattress designed around comfort and temperature regulation</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Using physical retail locations to support product discovery</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Relying on trial and warranty policies before committing to purchase</span>
                                </li>
                              </ul>

                              <div className="text-[10px] font-bold text-gray-700 mb-2">Additional Use Cases:</div>
                              <ul className="space-y-1">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Sleep-related accessories: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Hospitality or institutional use cases: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-1">•</span>
                                  <span>Wholesale or partner-led distribution: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                                </li>
                              </ul>
                            </div>
                          </div>

                          {businessCommentOpen === 'customers' && (
                            <MarketCommentBox
                              onPost={(comment) => handlePostBusinessComment('customers', comment)}
                              onCancel={() => setBusinessCommentOpen(null)}
                            />
                          )}
                        </>
                      )}
                    </div>

                    {editingBusinessCard !== 'customers' && (
                      <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
                        <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 03 Dec 2025</div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditBusinessCard('customers')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Edit2 size={14} className="text-gray-400" />
                          </button>
                          <button
                            onClick={() => setBusinessCommentOpen('customers')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <MessageSquare size={14} className="text-gray-400" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 5. KEY NOTES */}
                  <SectionCard title="Key Notes" subtitle="Analyst Observations" className="mb-4 md:mb-5">
                    <div className="flex items-center justify-end mb-4">
                      <button className="text-xs px-3 py-1.5 bg-purple-600 text-white rounded hover:bg-purple-700 flex items-center gap-1">
                        <Plus size={14} />
                        Add Note
                      </button>
                    </div>

                    <div className="space-y-3">
                      {/* Note 1 */}
                      <div className="border border-gray-200 rounded-lg p-3 relative">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-800">Observation</span>
                            <span className="text-xs text-gray-500">•</span>
                            <span className="text-xs text-gray-500">Revenue Streams</span>
                          </div>
                          <div className="relative">
                            <button
                              onClick={() => setBusinessNoteMenuOpen(businessNoteMenuOpen === 1 ? null : 1)}
                              className="p-1 hover:bg-gray-100 rounded"
                            >
                              <MoreHorizontal size={14} className="text-gray-400" />
                            </button>
                            {businessNoteMenuOpen === 1 && (
                              <div className="absolute right-0 mt-1 w-40 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Edit Note</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Add Comment</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Create Task</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Mark Resolved</button>
                              </div>
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-gray-700 mb-2">Sleepify appears to generate revenue primarily through direct sales of premium mattress products through online and retail channels.</p>
                        <div className="flex items-center gap-3 text-[10px] text-gray-500">
                          <span>Amara Diallo</span>
                          <span>•</span>
                          <span>10 Feb 2026</span>
                          <span>•</span>
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-blue-50 text-blue-700">Recorded</span>
                        </div>
                      </div>

                      {/* Note 2 */}
                      <div className="border border-gray-200 rounded-lg p-3 relative">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-100 text-yellow-800">Concern</span>
                            <span className="text-xs text-gray-500">•</span>
                            <span className="text-xs text-gray-500">Pricing Model & Revenue Streams</span>
                          </div>
                          <div className="relative">
                            <button
                              onClick={() => setBusinessNoteMenuOpen(businessNoteMenuOpen === 2 ? null : 2)}
                              className="p-1 hover:bg-gray-100 rounded"
                            >
                              <MoreHorizontal size={14} className="text-gray-400" />
                            </button>
                            {businessNoteMenuOpen === 2 && (
                              <div className="absolute right-0 mt-1 w-40 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Edit Note</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Add Comment</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Create Task</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Mark Resolved</button>
                              </div>
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-gray-700 mb-2">Pricing by product, revenue mix by channel and gross margin by product have not been provided.</p>
                        <div className="flex items-center gap-3 text-[10px] text-gray-500">
                          <span>James Okonkwo</span>
                          <span>•</span>
                          <span>11 Feb 2026</span>
                          <span>•</span>
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-orange-50 text-orange-700">Open</span>
                        </div>
                      </div>

                      {/* Note 3 */}
                      <div className="border border-gray-200 rounded-lg p-3 relative">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">Next Action</span>
                            <span className="text-xs text-gray-500">•</span>
                            <span className="text-xs text-gray-500">Business Model</span>
                          </div>
                          <div className="relative">
                            <button
                              onClick={() => setBusinessNoteMenuOpen(businessNoteMenuOpen === 3 ? null : 3)}
                              className="p-1 hover:bg-gray-100 rounded"
                            >
                              <MoreHorizontal size={14} className="text-gray-400" />
                            </button>
                            {businessNoteMenuOpen === 3 && (
                              <div className="absolute right-0 mt-1 w-40 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Edit Note</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Add Comment</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Create Task</button>
                                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50">Mark Resolved</button>
                              </div>
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-gray-700 mb-2">Request pricing model, revenue breakdown by product and channel, unit economics and material partner contract information.</p>
                        <div className="flex items-center gap-3 text-[10px] text-gray-500">
                          <span>Kwame A.</span>
                          <span>•</span>
                          <span>11 Feb 2026</span>
                          <span>•</span>
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-green-50 text-green-700">Task Created</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-4">
                      <div className="text-[10px] text-gray-400">Source: 6igma Notes • Updated: 11 Feb 2026</div>
                      <div className="flex items-center gap-2">
                        <button className="p-1 hover:bg-gray-100 rounded"><Edit2 size={14} className="text-gray-400" /></button>
                        <button className="p-1 hover:bg-gray-100 rounded"><MessageSquare size={14} className="text-gray-400" /></button>
                      </div>
                    </div>
                  </SectionCard>
                </section>
              </div>
            )}

            {/* GO TO MARKET SECTION */}
            {activeSection === 'gtm' && (
              <div className="space-y-5 md:space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <section>
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-1 h-6 bg-[#7030A0] rounded-full" />
                    <h2 className="text-lg md:text-xl font-black text-gray-900 tracking-tight">Go To Market</h2>
                  </div>

                  {/* 1. GTM STRATEGY OVERVIEW */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-4 md:mb-5 overflow-hidden">
                    <div className="px-5 py-3 border-b border-gray-50">
                      <h3 className="text-xs font-bold text-gray-900">GTM Strategy Overview</h3>
                    </div>

                    <div className="px-5 py-4">
                      {editingGTMCard === 'overview' ? (
                        <MarketContentEditor
                          cardType="GTM Strategy Overview"
                          initialContent={gtmEditContent}
                          placeholder="Enter a short paragraph summarising the company's go-to-market strategy, current GTM approach, planned expansion and missing information."
                          onSave={handleSaveGTMCard}
                          onCancel={handleCancelGTMEdit}
                          minHeight={264}
                        />
                      ) : (
                        <>
                          <p className="text-xs text-gray-700 leading-relaxed mb-4">
                            Sleepify uses a direct-to-consumer go-to-market strategy focused on online sales supported by physical retail presence in the United States. The company combines digital customer acquisition, in-person product experience, customer-friendly trial policies and financing options to support conversion for premium mattress purchases.
                          </p>

                          <div className="mb-4">
                            <h4 className="text-xs font-bold text-gray-900 mb-2">Current GTM Approach</h4>
                            <ul className="space-y-1.5">
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Online direct-to-consumer sales through website and e-commerce channels</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Physical retail presence through a flagship showroom in SoHo, New York City</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Customer conversion support through product trials and instalment payment options</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Nationwide delivery supported by third-party delivery partners</span>
                              </li>
                            </ul>
                          </div>

                          <div className="mb-4">
                            <h4 className="text-xs font-bold text-gray-900 mb-2">Planned / Mentioned Expansion</h4>
                            <ul className="space-y-1.5">
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Broaden content-led customer acquisition</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Explore bulk or corporate sales opportunities</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Target potential hospitality and institutional customer segments</span>
                              </li>
                            </ul>
                          </div>

                          <div>
                            <h4 className="text-xs font-bold text-gray-900 mb-2">Missing Information</h4>
                            <ul className="space-y-1.5">
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>GTM performance by channel: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Customer acquisition cost: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Conversion rate: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Channel revenue contribution: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Expansion timeline: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                            </ul>
                          </div>

                          {gtmCommentOpen === 'overview' && (
                            <MarketCommentBox
                              onPost={(comment) => handlePostGTMComment('overview', comment)}
                              onCancel={() => setGTMCommentOpen(null)}
                            />
                          )}
                        </>
                      )}
                    </div>

                    {editingGTMCard !== 'overview' && (
                      <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
                        <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 03 Dec 2025</div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditGTMCard('overview')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Edit2 size={14} className="text-gray-400" />
                          </button>
                          <button
                            onClick={() => setGTMCommentOpen('overview')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <MessageSquare size={14} className="text-gray-400" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 2. CUSTOMER ACQUISITION CHANNELS */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-4 md:mb-5 overflow-hidden">
                    <div className="px-5 py-3 border-b border-gray-50">
                      <h3 className="text-xs font-bold text-gray-900">Customer Acquisition Channels</h3>
                    </div>

                    <div className="px-5 py-4">
                      {editingGTMCard === 'acquisition' ? (
                        <MarketContentEditor
                          cardType="Customer Acquisition Channels"
                          initialContent={gtmEditContent}
                          placeholder="Enter a short paragraph describing how the company acquires customers, online channels, offline channels, conversion support and missing information."
                          onSave={handleSaveGTMCard}
                          onCancel={handleCancelGTMEdit}
                          minHeight={264}
                        />
                      ) : (
                        <>
                          <p className="text-xs text-gray-700 leading-relaxed mb-4">
                            Sleepify acquires customers through a combination of digital and offline channels. Online channels support product discovery and direct purchase, while offline presence provides in-person product experience for customers considering premium mattress products.
                          </p>

                          <div className="grid lg:grid-cols-2 gap-6 mb-4">
                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Online Channels</h4>
                              <ul className="space-y-1.5">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-0.5">•</span>
                                  <span>Website and e-commerce platform</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-0.5">•</span>
                                  <span>Social media: Facebook, Instagram and TikTok</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-0.5">•</span>
                                  <span>Content marketing through product information, buying guides and related digital content</span>
                                </li>
                              </ul>
                            </div>

                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Offline Channels</h4>
                              <ul className="space-y-1.5">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-0.5">•</span>
                                  <span>Flagship showroom in SoHo, New York City</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-0.5">•</span>
                                  <span>In-person product experience</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-0.5">•</span>
                                  <span>Self-collection option, if available through the showroom</span>
                                </li>
                              </ul>
                            </div>
                          </div>

                          <div className="mb-4">
                            <h4 className="text-xs font-bold text-gray-900 mb-2">Conversion Support</h4>
                            <ul className="space-y-1.5">
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Customer trial policy mentioned</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Instalment payment options through financing partners</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Physical product experience supporting purchase confidence</span>
                              </li>
                            </ul>
                          </div>

                          <div>
                            <h4 className="text-xs font-bold text-gray-900 mb-2">Missing Information</h4>
                            <ul className="space-y-1.5">
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Customer acquisition cost by channel: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Conversion rate by channel: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Marketing spend: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Revenue contribution by channel: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                            </ul>
                          </div>

                          {gtmCommentOpen === 'acquisition' && (
                            <MarketCommentBox
                              onPost={(comment) => handlePostGTMComment('acquisition', comment)}
                              onCancel={() => setGTMCommentOpen(null)}
                            />
                          )}
                        </>
                      )}
                    </div>

                    {editingGTMCard !== 'acquisition' && (
                      <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
                        <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 03 Dec 2025</div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditGTMCard('acquisition')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Edit2 size={14} className="text-gray-400" />
                          </button>
                          <button
                            onClick={() => setGTMCommentOpen('acquisition')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <MessageSquare size={14} className="text-gray-400" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 3. SALES & DISTRIBUTION PARTNERSHIPS */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-4 md:mb-5 overflow-hidden">
                    <div className="px-5 py-3 border-b border-gray-50">
                      <h3 className="text-xs font-bold text-gray-900">Sales & Distribution Partnerships</h3>
                    </div>

                    <div className="px-5 py-4">
                      {editingGTMCard === 'partnerships' ? (
                        <MarketContentEditor
                          cardType="Sales & Distribution Partnerships"
                          initialContent={gtmEditContent}
                          placeholder="Enter a short paragraph describing key sales and distribution partnerships, delivery partners, financing partners, retail/showroom partners and missing information."
                          onSave={handleSaveGTMCard}
                          onCancel={handleCancelGTMEdit}
                          minHeight={264}
                        />
                      ) : (
                        <>
                          <p className="text-xs text-gray-700 leading-relaxed mb-4">
                            Sleepify uses external partnerships to support delivery, payment flexibility, physical retail experience and post-purchase customer service. Available materials identify several partnership categories, although full commercial terms and revenue contribution have not been provided.
                          </p>

                          <div className="mb-4">
                            <h4 className="text-xs font-bold text-gray-900 mb-2">Delivery Partners</h4>
                            <ul className="space-y-1.5">
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Third-party delivery partners support nationwide shipping</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Named delivery partners: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Delivery pricing and service terms: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                            </ul>
                          </div>

                          <div className="mb-4">
                            <h4 className="text-xs font-bold text-gray-900 mb-2">Financing Partners</h4>
                            <ul className="space-y-1.5">
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Affirm, Klarna and PayPal</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Purpose: Instalment payment options for customers</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Revenue share or financing terms: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                            </ul>
                          </div>

                          <div className="mb-4">
                            <h4 className="text-xs font-bold text-gray-900 mb-2">Retail / Showroom Partners</h4>
                            <ul className="space-y-1.5">
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Physical retail experience supported through showroom presence</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Named additional retail or showroom partners: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                            </ul>
                          </div>

                          <div className="mb-4">
                            <h4 className="text-xs font-bold text-gray-900 mb-2">Customer Service Partners</h4>
                            <ul className="space-y-1.5">
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Mattress disposal partners referenced for customer service support</span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Named counterparties and service terms: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                            </ul>
                          </div>

                          <div>
                            <h4 className="text-xs font-bold text-gray-900 mb-2">Missing Information</h4>
                            <ul className="space-y-1.5">
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Signed partner agreements: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Commercial terms: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Revenue generated through partners: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Partner dependency risk: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                            </ul>
                          </div>

                          {gtmCommentOpen === 'partnerships' && (
                            <MarketCommentBox
                              onPost={(comment) => handlePostGTMComment('partnerships', comment)}
                              onCancel={() => setGTMCommentOpen(null)}
                            />
                          )}
                        </>
                      )}
                    </div>

                    {editingGTMCard !== 'partnerships' && (
                      <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
                        <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 03 Dec 2025</div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditGTMCard('partnerships')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Edit2 size={14} className="text-gray-400" />
                          </button>
                          <button
                            onClick={() => setGTMCommentOpen('partnerships')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <MessageSquare size={14} className="text-gray-400" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 4. SALES STRATEGY & EXPANSION INITIATIVES */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-4 md:mb-5 overflow-hidden">
                    <div className="px-5 py-3 border-b border-gray-50">
                      <h3 className="text-xs font-bold text-gray-900">Sales Strategy & Expansion Initiatives</h3>
                    </div>

                    <div className="px-5 py-4">
                      {editingGTMCard === 'strategy' ? (
                        <MarketContentEditor
                          cardType="Sales Strategy & Expansion Initiatives"
                          initialContent={gtmEditContent}
                          placeholder="Enter a short paragraph describing current sales strategy and future initiatives, current sales initiatives, planned expansion initiatives and missing information."
                          onSave={handleSaveGTMCard}
                          onCancel={handleCancelGTMEdit}
                          minHeight={264}
                        />
                      ) : (
                        <>
                          <p className="text-xs text-gray-700 leading-relaxed mb-4">
                            Sleepify's sales strategy is currently centred on direct online mattress sales supported by physical retail experience, customer-friendly purchase policies and financing options. The company also references expansion opportunities in content marketing and potential bulk or corporate sales.
                          </p>

                          <div className="grid lg:grid-cols-2 gap-6 mb-4">
                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Current Sales Initiatives</h4>
                              <ul className="space-y-1.5">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-0.5">•</span>
                                  <span>Direct online product sales through website and e-commerce channels</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-0.5">•</span>
                                  <span>Physical showroom experience supporting customer purchase decisions</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-0.5">•</span>
                                  <span>Trial policy intended to reduce purchase hesitation</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-0.5">•</span>
                                  <span>Instalment payment options through financing partners</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-0.5">•</span>
                                  <span>Content marketing through digital channels</span>
                                </li>
                              </ul>
                            </div>

                            <div>
                              <h4 className="text-xs font-bold text-gray-900 mb-2">Planned / Expansion Initiatives</h4>
                              <ul className="space-y-1.5">
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-0.5">•</span>
                                  <span>Expand digital customer acquisition activity</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-0.5">•</span>
                                  <span>Develop additional partnership-led sales opportunities</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-0.5">•</span>
                                  <span>Explore bulk or corporate sales</span>
                                </li>
                                <li className="flex items-start gap-2 text-xs text-gray-700">
                                  <span className="text-gray-400 mt-0.5">•</span>
                                  <span>Target potential hotels, Airbnb hosts, universities and corporate offices</span>
                                </li>
                              </ul>
                            </div>
                          </div>

                          <div>
                            <h4 className="text-xs font-bold text-gray-900 mb-2">Missing Information</h4>
                            <ul className="space-y-1.5">
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Three-year GTM plan: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Expansion timeline: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Target revenue by sales initiative: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                              <li className="flex items-start gap-2 text-xs text-gray-700">
                                <span className="text-gray-400 mt-0.5">•</span>
                                <span>Sales pipeline by customer type: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                              </li>
                            </ul>
                          </div>

                          {gtmCommentOpen === 'strategy' && (
                            <MarketCommentBox
                              onPost={(comment) => handlePostGTMComment('strategy', comment)}
                              onCancel={() => setGTMCommentOpen(null)}
                            />
                          )}
                        </>
                      )}
                    </div>

                    {editingGTMCard !== 'strategy' && (
                      <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
                        <div className="text-[10px] text-gray-400">Source: Company Data • Updated: 03 Dec 2025</div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditGTMCard('strategy')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <Edit2 size={14} className="text-gray-400" />
                          </button>
                          <button
                            onClick={() => setGTMCommentOpen('strategy')}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <MessageSquare size={14} className="text-gray-400" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              </div>
            )}

            {/* COMPETITIVE LANDSCAPE SECTION */}
            {activeSection === 'competition' && (
              <CompetitiveLandscapeSection
                competitors={competitors}
                setCompetitors={setCompetitors}
                competitorSearch={competitorSearch}
                setCompetitorSearch={setCompetitorSearch}
                importModalOpen={importModalOpen}
                setImportModalOpen={setImportModalOpen}
                pasteModalOpen={pasteModalOpen}
                setPasteModalOpen={setPasteModalOpen}
                columnModalOpen={columnModalOpen}
                setColumnModalOpen={setColumnModalOpen}
                editingCell={editingCell}
                setEditingCell={setEditingCell}
                rowMenuOpen={rowMenuOpen}
                setRowMenuOpen={setRowMenuOpen}
                rowDetailDrawer={rowDetailDrawer}
                setRowDetailDrawer={setRowDetailDrawer}
              />
            )}


            {/* FUNDING SECTION */}
            {activeSection === 'funding' && (
              <FundingSection
                editingFundingCard={editingFundingCard}
                setEditingFundingCard={setEditingFundingCard}
                fundingEditContent={fundingEditContent}
                fundingCommentOpen={fundingCommentOpen}
                setFundingCommentOpen={setFundingCommentOpen}
                capTableView={capTableView}
                setCapTableView={setCapTableView}
                fundingImportModalOpen={fundingImportModalOpen}
                setFundingImportModalOpen={setFundingImportModalOpen}
                fundingPasteModalOpen={fundingPasteModalOpen}
                setFundingPasteModalOpen={setFundingPasteModalOpen}
                roundTerms={roundTerms}
                setRoundTerms={setRoundTerms}
                capTableRows={capTableRows}
                setCapTableRows={setCapTableRows}
                useOfFundsRows={useOfFundsRows}
                setUseOfFundsRows={setUseOfFundsRows}
                fundingHistoryRows={fundingHistoryRows}
                setFundingHistoryRows={setFundingHistoryRows}
                editingCell={editingCell}
                setEditingCell={setEditingCell}
                handleEditFundingCard={handleEditFundingCard}
                handleSaveFundingCard={handleSaveFundingCard}
                handleCancelFundingEdit={handleCancelFundingEdit}
                handlePostFundingComment={handlePostFundingComment}
              />
            )}

            {/* EXIT OPPORTUNITIES SECTION */}
            {activeSection === 'exit' && (
              <ExitOpportunitiesSection
                isEditing={exitEditing}
                setIsEditing={setExitEditing}
                commentOpen={exitCommentOpen}
                setCommentOpen={setExitCommentOpen}
                content={exitContent}
                onSave={(newContent) => {
                  setExitContent({
                    ...exitContent,
                    ...newContent,
                    lastUpdated: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
                  });
                }}
              />
            )}

            {/* DOCUMENTS SECTION */}
            {activeSection === 'documents' && (
              <DocumentsSection
                documents={documents}
                setDocuments={setDocuments}
              />
            )}

            {/* MEETINGS SECTION */}
            {activeSection === 'meetings' && (
              <MeetingsSection
                meetings={meetings}
                setMeetings={setMeetings}
              />
            )}

            {/* INVESTMENT MEMO SECTION */}
            {activeSection === 'memo' && (
              <MemoSection
                memoExists={memoExists}
                onGenerateMemo={() => setMemoExists(true)}
                onStartBlank={() => setMemoExists(true)}
              />
            )}

            {/* RECOMMENDATION & NEXT STEPS SECTION */}
            {activeSection === 'next-steps' && (
              <RecommendationNextStepsSection
                conditions={conditions}
                setConditions={setConditions}
                tasks={nextStepsTasks}
                setTasks={setNextStepsTasks}
              />
            )}

            {/* Placeholder for other sections */}
            {!['summary', 'team', 'product', 'market', 'business-model', 'gtm', 'traction', 'competition', 'funding', 'exit', 'documents', 'meetings', 'memo', 'next-steps'].includes(activeSection) && (
              <div className="text-center py-24 bg-white rounded-2xl border-2 border-dashed border-gray-100">
                <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ClipboardList size={24} className="text-purple-600" />
                </div>
                <h3 className="text-sm font-bold text-gray-900">{SECTIONS.find(s => s.id === activeSection)?.label} Content</h3>
                <p className="text-xs text-gray-400 mt-2">Section is currently empty. Click to add data.</p>
                <button className="mt-6 px-6 py-2 bg-[#7030A0] text-white rounded-lg text-xs font-bold">Add Insight</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
