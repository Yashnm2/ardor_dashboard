import React, { useState } from 'react';
import {
  Plus, Search, Bell, MoreVertical, CheckCircle, Eye, X, Clock, Flag,
  AlertTriangle, User, FileText, ExternalLink, Edit2, MessageSquare, Calendar
} from 'lucide-react';

type TaskView = 'my-tasks' | 'team-tasks';
type TaskPriority = 'Low' | 'High';
type TaskStatus = 'Not Started' | 'In Progress' | 'Need Review' | 'Completed';
type WorkloadStatus = 'Available' | 'Normal' | 'Busy' | 'Overloaded';

interface Task {
  id: string;
  title: string;
  company: string;
  source: string;
  owner: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  createdBy: string;
  note?: string;
  waitingOn?: string;
}

interface TeamMember {
  name: string;
  openTasks: number;
  dueSoon: number;
  overdue: number;
  workloadStatus: WorkloadStatus;
}

interface Notification {
  id: string;
  type: 'overdue' | 'due-tomorrow';
  taskTitle: string;
  company: string;
  owner: string;
  timestamp: string;
}

export function TeamTasks() {
  const [currentView, setCurrentView] = useState<TaskView>('team-tasks');
  const [addTaskModal, setAddTaskModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [openMenuTaskId, setOpenMenuTaskId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [ownerFilter, setOwnerFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');

  const currentUser = 'Kwame Asante';
  const today = new Date('2026-06-03');

  // Mock data
  const tasks: Task[] = [
    {
      id: 't1',
      title: 'Review MedVault Q1 investor update',
      company: 'MedVault',
      source: 'Portfolio Update',
      owner: 'Kwame Asante',
      priority: 'High',
      status: 'In Progress',
      dueDate: '2026-05-29',
      createdBy: 'Amara Diallo',
      note: 'Q1 investor update review is past deadline.',
    },
    {
      id: 't2',
      title: 'Review FinVault cap table discrepancy',
      company: 'FinVault',
      source: 'DD > Cap Table',
      owner: 'Amara Diallo',
      priority: 'High',
      status: 'In Progress',
      dueDate: '2026-06-03',
      createdBy: 'James Okonkwo',
      note: 'Phantom shares identified; founder clarification required.',
    },
    {
      id: 't3',
      title: 'Finalize CognifyAI IC memo',
      company: 'CognifyAI',
      source: 'IC Review > Investment Memo',
      owner: 'James Okonkwo',
      priority: 'High',
      status: 'Need Review',
      dueDate: '2026-06-04',
      createdBy: 'Amara Diallo',
      note: 'Memo requires partner review before IC decision.',
    },
    {
      id: 't4',
      title: 'Request employment contracts',
      company: 'FinVault',
      source: 'DD > Required Documents',
      owner: 'Amara Diallo',
      priority: 'High',
      status: 'In Progress',
      dueDate: '2026-06-07',
      createdBy: 'Amara Diallo',
      note: 'Required employment agreements have not been provided.',
      waitingOn: 'Founder',
    },
    {
      id: 't5',
      title: 'Prepare CognifyAI IC memo final draft',
      company: 'CognifyAI',
      source: 'IC Review',
      owner: 'James Okonkwo',
      priority: 'High',
      status: 'Need Review',
      dueDate: '2026-06-04',
      createdBy: 'Amara Diallo',
    },
    {
      id: 't6',
      title: 'Review pipeline update',
      company: 'TechFlow',
      source: 'Pipeline',
      owner: 'Fatima Sy',
      priority: 'Low',
      status: 'Not Started',
      dueDate: '2026-06-10',
      createdBy: 'Amara Diallo',
    },
    {
      id: 't7',
      title: 'Complete legal document review',
      company: 'FinVault',
      source: 'DD > Legal Documents',
      owner: 'Amara Diallo',
      priority: 'High',
      status: 'In Progress',
      dueDate: '2026-06-05',
      createdBy: 'James Okonkwo',
    },
    {
      id: 't8',
      title: 'Validate revenue projections',
      company: 'CognifyAI',
      source: 'DD > Financials',
      owner: 'James Okonkwo',
      priority: 'High',
      status: 'In Progress',
      dueDate: '2026-06-06',
      createdBy: 'Amara Diallo',
    },
  ];

  const teamMembers: TeamMember[] = [
    { name: 'Amara Diallo', openTasks: 8, dueSoon: 3, overdue: 1, workloadStatus: 'Busy' },
    { name: 'James Okonkwo', openTasks: 5, dueSoon: 2, overdue: 0, workloadStatus: 'Normal' },
    { name: 'Fatima Sy', openTasks: 3, dueSoon: 1, overdue: 0, workloadStatus: 'Available' },
    { name: 'Kwame Asante', openTasks: 4, dueSoon: 1, overdue: 1, workloadStatus: 'Normal' },
  ];

  const notifications: Notification[] = [
    {
      id: 'n1',
      type: 'overdue',
      taskTitle: 'Review MedVault investor update',
      company: 'MedVault',
      owner: 'Kwame Asante',
      timestamp: '2 hours ago',
    },
    {
      id: 'n2',
      type: 'due-tomorrow',
      taskTitle: 'Finalize CognifyAI IC memo',
      company: 'CognifyAI',
      owner: 'James Okonkwo',
      timestamp: '4 hours ago',
    },
  ];

  // Helper functions
  const getTaskDueStatus = (task: Task) => {
    const dueDate = new Date(task.dueDate);
    const diffDays = Math.floor((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    if (task.status === 'Completed') return { label: 'Completed', color: 'green', isOverdue: false, daysLate: 0 };
    if (diffDays < 0) return { label: 'Overdue', color: 'red', isOverdue: true, daysLate: Math.abs(diffDays) };
    if (diffDays === 0) return { label: 'Due Today', color: 'orange', isOverdue: false, daysLate: 0 };
    if (diffDays === 1) return { label: 'Due Tomorrow', color: 'orange', isOverdue: false, daysLate: 0 };
    return { label: task.dueDate, color: 'gray', isOverdue: false, daysLate: 0 };
  };

  const getPendingActions = () => {
    const pending: Task[] = [];

    // Overdue tasks
    tasks.forEach(task => {
      const status = getTaskDueStatus(task);
      if (status.isOverdue) pending.push(task);
    });

    // High priority due today
    tasks.forEach(task => {
      const status = getTaskDueStatus(task);
      if (task.priority === 'High' && status.label === 'Due Today' && !status.isOverdue) {
        pending.push(task);
      }
    });

    // High priority due tomorrow
    tasks.forEach(task => {
      const status = getTaskDueStatus(task);
      if (task.priority === 'High' && status.label === 'Due Tomorrow') {
        pending.push(task);
      }
    });

    // Need review
    tasks.forEach(task => {
      if (task.status === 'Need Review' && !pending.includes(task)) {
        pending.push(task);
      }
    });

    // Waiting on founder
    tasks.forEach(task => {
      if (task.waitingOn && !pending.includes(task)) {
        pending.push(task);
      }
    });

    return pending.slice(0, 5);
  };

  const getMyTasksSections = () => {
    const myTasks = tasks.filter(t => t.owner === currentUser);

    const doNow: Task[] = [];
    const waiting: Task[] = [];
    const later: Task[] = [];

    myTasks.forEach(task => {
      if (task.status === 'Completed') return;

      const status = getTaskDueStatus(task);

      if (status.isOverdue ||
          (task.priority === 'High' && (status.label === 'Due Today' || status.label === 'Due Tomorrow')) ||
          task.status === 'Need Review') {
        doNow.push(task);
      } else if (task.waitingOn) {
        waiting.push(task);
      } else {
        later.push(task);
      }
    });

    return { doNow, waiting, later };
  };

  const filteredTasks = tasks.filter(task => {
    if (searchTerm && !task.title.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    if (ownerFilter !== 'All' && task.owner !== ownerFilter) return false;
    if (statusFilter !== 'All' && task.status !== statusFilter) return false;
    if (priorityFilter !== 'All' && task.priority !== priorityFilter) return false;
    return true;
  });

  const workloadStatusColors: Record<WorkloadStatus, { bg: string; text: string }> = {
    'Available': { bg: '#D1FAE5', text: '#065F46' },
    'Normal': { bg: '#E0E7FF', text: '#4338CA' },
    'Busy': { bg: '#FEF3C7', text: '#92400E' },
    'Overloaded': { bg: '#FEE2E2', text: '#991B1B' },
  };

  // Close menus on click outside or Escape
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (openMenuTaskId && !target.closest(`[data-task-menu="${openMenuTaskId}"]`)) {
        setOpenMenuTaskId(null);
      }
      if (showNotifications && !target.closest('.notifications-container')) {
        setShowNotifications(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (openMenuTaskId) setOpenMenuTaskId(null);
        if (showNotifications) setShowNotifications(false);
      }
    };

    if (openMenuTaskId || showNotifications) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [openMenuTaskId, showNotifications]);

  const myTasksData = getMyTasksSections();
  const overdueCount = myTasksData.doNow.filter(t => getTaskDueStatus(t).isOverdue).length;
  const dueTodayCount = myTasksData.doNow.filter(t => {
    const status = getTaskDueStatus(t);
    return status.label === 'Due Today' && !status.isOverdue;
  }).length;

  return (
    <div className="flex flex-col h-full" style={{ background: '#F8F9FC', fontFamily: 'Inter, sans-serif' }}>
      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 px-6">
        <div className="flex items-center gap-6">
          <button
            onClick={() => setCurrentView('my-tasks')}
            className={`py-3 text-sm font-medium border-b-2 transition-colors ${
              currentView === 'my-tasks'
                ? 'border-purple-600 text-purple-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            My Tasks
          </button>
          <button
            onClick={() => setCurrentView('team-tasks')}
            className={`py-3 text-sm font-medium border-b-2 transition-colors ${
              currentView === 'team-tasks'
                ? 'border-purple-600 text-purple-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Team Tasks
          </button>
          <div className="flex-1" />
          <div className="relative notifications-container">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative"
            >
              <Bell size={16} className="text-gray-600" />
              {notifications.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-12 w-80 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                <div className="px-4 py-2 border-b border-gray-200">
                  <h4 className="text-xs font-semibold text-gray-900">Notifications</h4>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map(notif => (
                    <button
                      key={notif.id}
                      className="w-full px-4 py-3 hover:bg-gray-50 transition-colors text-left border-b border-gray-100"
                    >
                      <div className="flex items-start gap-2 mb-1">
                        <div className={`p-1 rounded ${notif.type === 'overdue' ? 'bg-red-100' : 'bg-orange-100'}`}>
                          {notif.type === 'overdue' ? (
                            <AlertTriangle size={12} className="text-red-600" />
                          ) : (
                            <Clock size={12} className="text-orange-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-medium text-gray-900">{notif.taskTitle}</p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {notif.company} • {notif.owner}
                          </p>
                          <p className={`text-[10px] font-medium mt-1 ${notif.type === 'overdue' ? 'text-red-600' : 'text-orange-600'}`}>
                            {notif.type === 'overdue' ? 'Overdue' : 'Due Tomorrow'}
                          </p>
                        </div>
                        <span className="text-[10px] text-gray-400">{notif.timestamp}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <button
            onClick={() => setAddTaskModal(true)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity flex items-center gap-1"
            style={{ background: '#7030A0' }}
          >
            <Plus size={14} />
            Add Task
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {currentView === 'my-tasks' ? (
          <div className="max-w-6xl mx-auto">
            {/* Summary Metric Cards */}
            <div className="px-6 py-4 bg-white border-b border-gray-200">
              <div className="grid grid-cols-6 gap-3">
                <MetricCard label="Overdue" count={overdueCount} color="red" icon={<AlertTriangle size={14} />} />
                <MetricCard label="Due Today" count={dueTodayCount} color="orange" icon={<Clock size={14} />} />
                <MetricCard label="Due Tomorrow" count={myTasksData.doNow.filter(t => getTaskDueStatus(t).label === 'Due Tomorrow').length} color="yellow" icon={<Clock size={14} />} />
                <MetricCard label="In Progress" count={tasks.filter(t => t.owner === currentUser && t.status === 'In Progress').length} color="blue" icon={<CheckCircle size={14} />} />
                <MetricCard label="Waiting / Blocked" count={myTasksData.waiting.length} color="gray" icon={<Clock size={14} />} />
                <MetricCard label="Completed This Week" count={8} color="green" icon={<CheckCircle size={14} />} />
              </div>
            </div>

            {/* Quick Action Filter Row */}
            <div className="px-6 py-3 bg-white border-b border-gray-200">
              <div className="flex items-center gap-2">
                <div className="relative flex-1 max-w-xs">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search tasks..."
                    className="w-full pl-9 pr-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                  />
                </div>
                <select className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                  <option>Priority: All</option>
                  <option>Priority: High</option>
                  <option>Priority: Low</option>
                </select>
                <select className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                  <option>Source: All</option>
                  <option>Source: Pipeline</option>
                  <option>Source: Due Diligence</option>
                  <option>Source: IC Review</option>
                  <option>Source: Portfolio</option>
                </select>
                <select className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                  <option>Company: All</option>
                </select>
                <select className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                  <option>Sort: Due Date</option>
                  <option>Sort: Priority</option>
                  <option>Sort: Status</option>
                </select>
                <div className="flex-1" />
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                  View: List
                </button>
                <button
                  onClick={() => setAddTaskModal(true)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity flex items-center gap-1"
                  style={{ background: '#7030A0' }}
                >
                  <Plus size={14} />
                  Add Task
                </button>
              </div>
            </div>

            <div className="px-6 py-6">

            {/* Do Now */}
            {myTasksData.doNow.length > 0 && (
              <div className="mb-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Do Now</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Overdue, due today, and high-priority actions</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-500">{myTasksData.doNow.length} tasks</span>
                    <button className="text-xs text-purple-600 hover:text-purple-700 font-medium">View all</button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  {myTasksData.doNow.map(task => {
                    const dueStatus = getTaskDueStatus(task);
                    return (
                      <CompactTaskRow
                        key={task.id}
                        task={task}
                        dueStatus={dueStatus}
                        onViewTask={() => setSelectedTask(task)}
                        onToggleMenu={(id) => setOpenMenuTaskId(openMenuTaskId === id ? null : id)}
                        isMenuOpen={openMenuTaskId === task.id}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Coming Up */}
            {myTasksData.later.length > 0 && (
              <div className="mb-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Coming Up</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Tasks due within the next 7 days</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-500">{myTasksData.later.length} tasks</span>
                    <button className="text-xs text-purple-600 hover:text-purple-700 font-medium">View all</button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  {myTasksData.later.map(task => {
                    const dueStatus = getTaskDueStatus(task);
                    return (
                      <CompactTaskRow
                        key={task.id}
                        task={task}
                        dueStatus={dueStatus}
                        onViewTask={() => setSelectedTask(task)}
                        onToggleMenu={(id) => setOpenMenuTaskId(openMenuTaskId === id ? null : id)}
                        isMenuOpen={openMenuTaskId === task.id}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Waiting / Blocked */}
            {myTasksData.waiting.length > 0 && (
              <div className="mb-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Waiting / Blocked</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Actions pending external input or internal approval</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-500">{myTasksData.waiting.length} tasks</span>
                    <button className="text-xs text-purple-600 hover:text-purple-700 font-medium">View all</button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  {myTasksData.waiting.map(task => {
                    const dueStatus = getTaskDueStatus(task);
                    return (
                      <CompactTaskRow
                        key={task.id}
                        task={task}
                        dueStatus={dueStatus}
                        onViewTask={() => setSelectedTask(task)}
                        onToggleMenu={(id) => setOpenMenuTaskId(openMenuTaskId === id ? null : id)}
                        isMenuOpen={openMenuTaskId === task.id}
                        muted
                      />
                    );
                  })}
                </div>
              </div>
            )}
            </div>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto">
            {/* Top Summary Bar */}
            <div className="px-6 py-4 bg-white border-b border-gray-200">
              <div className="grid grid-cols-5 gap-3">
                <MetricCard label="Pending Actions" count={getPendingActions().length} color="purple" />
                <MetricCard label="Overdue" count={tasks.filter(t => getTaskDueStatus(t).isOverdue).length} color="red" icon={<AlertTriangle size={14} />} />
                <MetricCard label="Due Today" count={tasks.filter(t => getTaskDueStatus(t).label === 'Due Today').length} color="orange" icon={<Clock size={14} />} />
                <MetricCard label="High Priority" count={tasks.filter(t => t.priority === 'High' && t.status !== 'Completed').length} color="red" icon={<Flag size={14} />} />
                <MetricCard label="At Capacity" count={2} color="orange" icon={<User size={14} />} />
              </div>
            </div>

            <div className="px-6 py-6">
            {/* Pending Actions */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">Pending Actions</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Tasks requiring review or follow-up across active deals</p>
                </div>
                <div className="flex items-center gap-3">
                  <button className="text-xs text-purple-600 hover:text-purple-700 font-medium">View all</button>
                  <select className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Sort: Urgency</option>
                    <option>Sort: Due Date</option>
                    <option>Sort: Priority</option>
                  </select>
                </div>
              </div>

              {/* Filter Chips */}
              <div className="flex items-center gap-2 mb-3">
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-white" style={{ background: '#7030A0' }}>
                  All
                </button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                  Overdue
                </button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                  Due Today
                </button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                  High Priority
                </button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                  Due Diligence
                </button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                  IC Review
                </button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                  Portfolio
                </button>
              </div>

              {/* Compact Table */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="w-8 px-3 py-2"><input type="checkbox" className="rounded" /></th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-gray-700">Task</th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-gray-700">Company</th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-gray-700">Source</th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-gray-700">Owner</th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-gray-700">Priority</th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-gray-700">Status / Due</th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-gray-700">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getPendingActions().map((task, idx) => {
                      const dueStatus = getTaskDueStatus(task);
                      return (
                        <tr key={task.id} className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${idx === getPendingActions().length - 1 ? 'border-b-0' : ''}`}>
                          <td className="px-3 py-3">
                            <input type="checkbox" className="rounded" />
                          </td>
                          <td className="px-3 py-3">
                            <button
                              onClick={() => setSelectedTask(task)}
                              className="text-xs font-medium text-gray-900 hover:text-purple-600 text-left"
                            >
                              {task.title}
                            </button>
                          </td>
                          <td className="px-3 py-3">
                            <span className="text-xs text-gray-700">{task.company}</span>
                          </td>
                          <td className="px-3 py-3">
                            <span className="text-xs text-gray-600">{task.source}</span>
                          </td>
                          <td className="px-3 py-3">
                            <span className="text-xs text-gray-700">{task.owner}</span>
                          </td>
                          <td className="px-3 py-3">
                            <span
                              className="px-2 py-0.5 rounded-md text-[10px] font-medium"
                              style={{
                                background: task.priority === 'High' ? '#FEE2E2' : '#F3F4F6',
                                color: task.priority === 'High' ? '#991B1B' : '#6B7280',
                              }}
                            >
                              {task.priority}
                            </span>
                          </td>
                          <td className="px-3 py-3">
                            {dueStatus.isOverdue ? (
                              <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-red-100 text-red-700">
                                Overdue · {dueStatus.daysLate} days
                              </span>
                            ) : dueStatus.label === 'Due Today' ? (
                              <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-orange-100 text-orange-700">
                                Due Today
                              </span>
                            ) : dueStatus.label === 'Due Tomorrow' ? (
                              <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-yellow-100 text-yellow-700">
                                Due Tomorrow
                              </span>
                            ) : (
                              <span className="text-xs text-gray-500">{dueStatus.label}</span>
                            )}
                          </td>
                          <td className="px-3 py-3">
                            <button
                              onClick={() => setSelectedTask(task)}
                              className="px-3 py-1 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                              style={{ background: '#7030A0' }}
                            >
                              Review
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Team Workload */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">Team Workload</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Monitor ownership, capacity, and urgent task allocation</p>
                </div>
                <div className="flex items-center gap-3">
                  <select className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Team: Investment</option>
                    <option>Team: Portfolio</option>
                    <option>Team: All</option>
                  </select>
                  <select className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Period: This Week</option>
                    <option>Period: This Month</option>
                    <option>Period: All Time</option>
                  </select>
                  <select className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>View: Workload</option>
                    <option>View: Capacity</option>
                    <option>View: By Owner</option>
                    <option>View: By Stage</option>
                  </select>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left px-4 py-2 text-xs font-semibold text-gray-700">Team Member</th>
                      <th className="text-center px-3 py-2 text-xs font-semibold text-gray-700">Active</th>
                      <th className="text-center px-3 py-2 text-xs font-semibold text-gray-700">Overdue</th>
                      <th className="text-center px-3 py-2 text-xs font-semibold text-gray-700">Due Today</th>
                      <th className="text-center px-3 py-2 text-xs font-semibold text-gray-700">This Week</th>
                      <th className="text-center px-3 py-2 text-xs font-semibold text-gray-700">High Priority</th>
                      <th className="text-left px-4 py-2 text-xs font-semibold text-gray-700">Capacity</th>
                      <th className="text-center px-3 py-2 text-xs font-semibold text-gray-700">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'Khang Nguyen', active: 8, overdue: 2, dueToday: 1, dueWeek: 5, highPri: 3, capacity: 85, status: 'Busy' },
                      { name: 'Phong Nguyen', active: 6, overdue: 0, dueToday: 2, dueWeek: 4, highPri: 2, capacity: 60, status: 'Normal' },
                      { name: 'Kwame Asante', active: 5, overdue: 1, dueToday: 0, dueWeek: 3, highPri: 1, capacity: 50, status: 'Normal' },
                      { name: 'Amara Diallo', active: 3, overdue: 0, dueToday: 1, dueWeek: 2, highPri: 1, capacity: 35, status: 'Available' },
                      { name: 'James Okonkwo', active: 7, overdue: 0, dueToday: 0, dueWeek: 4, highPri: 3, capacity: 78, status: 'Busy' },
                    ].map((member, idx) => (
                      <tr key={member.name} className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${idx === 4 ? 'border-b-0' : ''}`}>
                        <td className="px-4 py-3">
                          <span className="text-xs font-medium text-gray-900">{member.name}</span>
                        </td>
                        <td className="px-3 py-3 text-center">
                          <span className="text-xs text-gray-700">{member.active}</span>
                        </td>
                        <td className="px-3 py-3 text-center">
                          <span className={`text-xs font-medium ${member.overdue > 0 ? 'text-red-600' : 'text-gray-700'}`}>{member.overdue}</span>
                        </td>
                        <td className="px-3 py-3 text-center">
                          <span className="text-xs text-gray-700">{member.dueToday}</span>
                        </td>
                        <td className="px-3 py-3 text-center">
                          <span className="text-xs text-gray-700">{member.dueWeek}</span>
                        </td>
                        <td className="px-3 py-3 text-center">
                          <span className="text-xs text-gray-700">{member.highPri}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 max-w-[120px]">
                              <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all"
                                  style={{
                                    width: `${member.capacity}%`,
                                    background: member.capacity >= 75 ? '#F59E0B' : member.capacity >= 50 ? '#3B82F6' : '#10B981',
                                  }}
                                />
                              </div>
                            </div>
                            <span
                              className="px-2 py-0.5 rounded-md text-[10px] font-medium min-w-[70px] text-center"
                              style={{
                                background: member.status === 'Busy' ? '#FEF3C7' :
                                           member.status === 'Normal' ? '#DBEAFE' : '#D1FAE5',
                                color: member.status === 'Busy' ? '#92400E' :
                                       member.status === 'Normal' ? '#1E40AF' : '#065F46',
                              }}
                            >
                              {member.status}
                            </span>
                          </div>
                        </td>
                        <td className="px-3 py-3 text-center">
                          <button className="px-3 py-1 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Active Tasks */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">Active Tasks</h3>
                  <p className="text-xs text-gray-500 mt-0.5">All open work items across deals and investment stages</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                    Export
                  </button>
                  <button
                    onClick={() => setAddTaskModal(true)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity flex items-center gap-1"
                    style={{ background: '#7030A0' }}
                  >
                    <Plus size={14} />
                    Add Task
                  </button>
                </div>
              </div>

              {/* Compact Filter Bar */}
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                >
                  <option>Status: All Open</option>
                  <option>Status: Not Started</option>
                  <option>Status: In Progress</option>
                  <option>Status: Need Review</option>
                  <option>Status: Completed</option>
                </select>
                <select
                  value={ownerFilter}
                  onChange={(e) => setOwnerFilter(e.target.value)}
                  className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                >
                  <option>Owner: Anyone</option>
                  {Array.from(new Set(tasks.map(t => t.owner))).map(owner => (
                    <option key={owner}>Owner: {owner}</option>
                  ))}
                </select>
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                >
                  <option>Priority: All</option>
                  <option>Priority: Low</option>
                  <option>Priority: High</option>
                </select>
                <select className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                  <option>Due: Any Time</option>
                  <option>Due: Overdue</option>
                  <option>Due: Today</option>
                  <option>Due: This Week</option>
                </select>
                <select className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                  <option>Stage: All</option>
                  <option>Stage: Pipeline</option>
                  <option>Stage: Due Diligence</option>
                  <option>Stage: IC Review</option>
                  <option>Stage: Portfolio</option>
                </select>
                <select className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                  <option>Source: All</option>
                </select>
                <select className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                  <option>Sort: Due Date</option>
                  <option>Sort: Priority</option>
                  <option>Sort: Status</option>
                  <option>Sort: Owner</option>
                </select>
                <div className="flex-1" />
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                  More Filters
                </button>
                <button className="text-xs text-gray-600 hover:text-gray-900">Clear All</button>
                <select className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                  <option>View: Table</option>
                  <option>View: List</option>
                  <option>View: Board</option>
                  <option>View: Calendar</option>
                </select>
              </div>

              {/* Active Tasks Table */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left px-4 py-2 text-xs font-semibold text-gray-700">Task</th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-gray-700">Company</th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-gray-700">Stage</th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-gray-700">Owner</th>
                      <th className="text-center px-3 py-2 text-xs font-semibold text-gray-700">Priority</th>
                      <th className="text-center px-3 py-2 text-xs font-semibold text-gray-700">Status</th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-gray-700">Due Date</th>
                      <th className="text-left px-3 py-2 text-xs font-semibold text-gray-700">Updated</th>
                      <th className="text-center px-3 py-2 text-xs font-semibold text-gray-700">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTasks.slice(0, 6).map((task, idx) => {
                      const dueStatus = getTaskDueStatus(task);
                      return (
                        <tr key={task.id} className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${idx === 5 ? 'border-b-0' : ''}`}>
                          <td className="px-4 py-3">
                            <button
                              onClick={() => setSelectedTask(task)}
                              className="text-xs font-medium text-gray-900 hover:text-purple-600 text-left"
                            >
                              {task.title}
                            </button>
                          </td>
                          <td className="px-3 py-3">
                            <span className="text-xs text-gray-700">{task.company}</span>
                          </td>
                          <td className="px-3 py-3">
                            <span className="text-xs text-gray-600">{task.source.split(' > ')[0]}</span>
                          </td>
                          <td className="px-3 py-3">
                            <span className="text-xs text-gray-700">{task.owner}</span>
                          </td>
                          <td className="px-3 py-3 text-center">
                            <span
                              className="px-2 py-0.5 rounded-md text-[10px] font-medium"
                              style={{
                                background: task.priority === 'High' ? '#FEE2E2' : '#F3F4F6',
                                color: task.priority === 'High' ? '#991B1B' : '#6B7280',
                              }}
                            >
                              {task.priority}
                            </span>
                          </td>
                          <td className="px-3 py-3 text-center">
                            <span
                              className="px-2 py-0.5 rounded-md text-[10px] font-medium"
                              style={{
                                background: task.status === 'Completed' ? '#D1FAE5' :
                                           task.status === 'Need Review' ? '#E0E7FF' :
                                           task.status === 'In Progress' ? '#DBEAFE' : '#F3F4F6',
                                color: task.status === 'Completed' ? '#065F46' :
                                       task.status === 'Need Review' ? '#4338CA' :
                                       task.status === 'In Progress' ? '#1E40AF' : '#6B7280',
                              }}
                            >
                              {task.status}
                            </span>
                          </td>
                          <td className="px-3 py-3">
                            {dueStatus.isOverdue ? (
                              <span className="text-xs text-red-600 font-medium">
                                Overdue · {dueStatus.daysLate}d
                              </span>
                            ) : (
                              <span className={`text-xs ${dueStatus.color === 'orange' ? 'text-orange-600 font-medium' : 'text-gray-600'}`}>
                                {dueStatus.label}
                              </span>
                            )}
                          </td>
                          <td className="px-3 py-3">
                            <span className="text-xs text-gray-500">2 days ago</span>
                          </td>
                          <td className="px-3 py-3 text-center">
                            <div className="relative" data-task-menu={task.id}>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenMenuTaskId(openMenuTaskId === task.id ? null : task.id);
                                }}
                                className={`p-1 rounded transition-colors ${
                                  openMenuTaskId === task.id ? 'bg-purple-100 text-purple-700' : 'hover:bg-gray-200 text-gray-600'
                                }`}
                              >
                                <MoreVertical size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Task Modal */}
      {addTaskModal && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setAddTaskModal(false)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-900">Create and Assign Task</h3>
                <p className="text-xs text-gray-500 mt-0.5">Assign a task to a team member</p>
              </div>
              <button onClick={() => setAddTaskModal(false)} className="p-1 hover:bg-gray-100 rounded transition-colors">
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Task Title <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  placeholder="e.g., Review cap table discrepancy..."
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Related Company</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>FinVault</option>
                    <option>CognifyAI</option>
                    <option>MedVault</option>
                    <option>TechFlow</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Source / Stage</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Pipeline</option>
                    <option>DD {'>'} Requests & Documents</option>
                    <option>DD {'>'} Q&A</option>
                    <option>DD {'>'} Timeline</option>
                    <option>Investment Memo</option>
                    <option>IC Review</option>
                    <option>Portfolio Update</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Assign to <span className="text-red-500">*</span></label>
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
                    <option>High</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Due Date <span className="text-red-500">*</span></label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Status</label>
                  <select className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20">
                    <option>Not Started</option>
                    <option>In Progress</option>
                    <option>Need Review</option>
                    <option>Completed</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Short Note (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="Add context or instructions..."
                  className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none"
                />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => setAddTaskModal(false)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setAddTaskModal(false)}
                className="flex-1 px-4 py-2 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity"
                style={{ background: '#7030A0' }}
              >
                Assign Task
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Task Detail Drawer */}
      {selectedTask && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setSelectedTask(null)}
          />
          <div className="fixed inset-y-0 right-0 z-50 w-full max-w-xl bg-white shadow-2xl flex flex-col">
            <div className="px-6 py-4 border-b border-gray-200 flex items-start justify-between flex-shrink-0">
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-gray-900 mb-1">{selectedTask.title}</h3>
                <div className="flex items-center gap-2">
                  {(() => {
                    const status = getTaskDueStatus(selectedTask);
                    if (status.isOverdue) {
                      return (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-red-100 text-red-700">
                          Overdue • {status.daysLate} {status.daysLate === 1 ? 'day' : 'days'} late
                        </span>
                      );
                    }
                    if (status.label === 'Due Today') {
                      return <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-orange-100 text-orange-700">Due Today</span>;
                    }
                    if (status.label === 'Due Tomorrow') {
                      return <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-orange-100 text-orange-700">Due Tomorrow</span>;
                    }
                    return null;
                  })()}
                </div>
              </div>
              <button
                onClick={() => setSelectedTask(null)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X size={18} className="text-gray-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-xs font-semibold text-gray-700 mb-1">Company</h4>
                    <p className="text-xs text-gray-900">{selectedTask.company}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-700 mb-1">Source / Stage</h4>
                    <p className="text-xs text-gray-900">{selectedTask.source}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-700 mb-1">Owner</h4>
                    <p className="text-xs text-gray-900">{selectedTask.owner}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-700 mb-1">Created By</h4>
                    <p className="text-xs text-gray-900">{selectedTask.createdBy}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-700 mb-1">Priority</h4>
                    <span
                      className="inline-block px-2 py-0.5 rounded-md text-[10px] font-medium"
                      style={{
                        background: selectedTask.priority === 'High' ? '#FEE2E2' : '#F3F4F6',
                        color: selectedTask.priority === 'High' ? '#991B1B' : '#6B7280',
                      }}
                    >
                      {selectedTask.priority}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-700 mb-1">Status</h4>
                    <span
                      className="inline-block px-2 py-0.5 rounded-md text-[10px] font-medium"
                      style={{
                        background: selectedTask.status === 'Completed' ? '#D1FAE5' :
                                   selectedTask.status === 'Need Review' ? '#E0E7FF' :
                                   selectedTask.status === 'In Progress' ? '#DBEAFE' : '#F3F4F6',
                        color: selectedTask.status === 'Completed' ? '#065F46' :
                               selectedTask.status === 'Need Review' ? '#4338CA' :
                               selectedTask.status === 'In Progress' ? '#1E40AF' : '#6B7280',
                      }}
                    >
                      {selectedTask.status}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-gray-700 mb-1">Due Date</h4>
                    <p className="text-xs text-gray-900">{selectedTask.dueDate}</p>
                  </div>
                  {selectedTask.waitingOn && (
                    <div>
                      <h4 className="text-xs font-semibold text-gray-700 mb-1">Waiting On</h4>
                      <p className="text-xs text-gray-900">{selectedTask.waitingOn}</p>
                    </div>
                  )}
                </div>

                {selectedTask.note && (
                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="text-xs font-semibold text-gray-700 mb-2">Note</h4>
                    <p className="text-xs text-gray-900">{selectedTask.note}</p>
                  </div>
                )}

                <div className="border-t border-gray-200 pt-4">
                  <h4 className="text-xs font-semibold text-gray-700 mb-2">Comments</h4>
                  <p className="text-xs text-gray-500 italic">No comments yet.</p>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex-shrink-0">
              <div className="flex flex-wrap gap-2">
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-white hover:opacity-90 transition-opacity" style={{ background: '#10B981' }}>
                  <CheckCircle size={12} className="inline mr-1" />
                  Mark Complete
                </button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                  <Edit2 size={12} className="inline mr-1" />
                  Edit Task
                </button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                  <User size={12} className="inline mr-1" />
                  Reassign
                </button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                  <Calendar size={12} className="inline mr-1" />
                  Change Due Date
                </button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors">
                  <MessageSquare size={12} className="inline mr-1" />
                  Add Comment
                </button>
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-purple-700 border border-purple-200 hover:bg-purple-50 transition-colors">
                  <ExternalLink size={12} className="inline mr-1" />
                  Open Source
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Three-dot Menu Portal */}
      {openMenuTaskId && (() => {
        const menuElement = document.querySelector(`[data-task-menu="${openMenuTaskId}"]`);
        if (!menuElement) return null;
        const rect = menuElement.getBoundingClientRect();
        const task = tasks.find(t => t.id === openMenuTaskId);
        const isOverdue = task && getTaskDueStatus(task).isOverdue;

        return (
          <div
            className="fixed z-40"
            style={{
              top: `${rect.bottom + 4}px`,
              left: `${rect.left - 140}px`,
            }}
            data-task-menu={openMenuTaskId}
          >
            <div className="bg-white rounded-lg shadow-xl border border-gray-200 py-1 w-44">
              <button
                onClick={() => {
                  if (task) setSelectedTask(task);
                  setOpenMenuTaskId(null);
                }}
                className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <Eye size={14} />
                View Details
              </button>
              <button
                className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <CheckCircle size={14} />
                Mark as Completed
              </button>
              <button
                className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <Edit2 size={14} />
                Edit Task
              </button>
              <button
                className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <User size={14} />
                Reassign Owner
              </button>
              <button
                className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <Calendar size={14} />
                Change Due Date
              </button>
              <button
                className="w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <MessageSquare size={14} />
                Add Note
              </button>
              {isOverdue && (
                <>
                  <div className="border-t border-gray-100 my-1" />
                  <button
                    className="w-full px-3 py-2 text-left text-xs text-red-700 hover:bg-red-50 transition-colors flex items-center gap-2"
                  >
                    <AlertTriangle size={14} />
                    Escalate
                  </button>
                </>
              )}
              <div className="border-t border-gray-100 my-1" />
              <button
                className="w-full px-3 py-2 text-left text-xs text-gray-600 hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <FileText size={14} />
                Archive Task
              </button>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

// Metric Card Component
function MetricCard({
  label,
  count,
  color,
  icon,
}: {
  label: string;
  count: number;
  color: 'red' | 'orange' | 'yellow' | 'blue' | 'green' | 'gray' | 'purple';
  icon?: React.ReactNode;
}) {
  const colors = {
    red: { bg: '#FEE2E2', text: '#991B1B', icon: '#DC2626' },
    orange: { bg: '#FED7AA', text: '#9A3412', icon: '#EA580C' },
    yellow: { bg: '#FEF3C7', text: '#92400E', icon: '#F59E0B' },
    blue: { bg: '#DBEAFE', text: '#1E40AF', icon: '#3B82F6' },
    green: { bg: '#D1FAE5', text: '#065F46', icon: '#10B981' },
    gray: { bg: '#F3F4F6', text: '#6B7280', icon: '#9CA3AF' },
    purple: { bg: '#E0E7FF', text: '#4338CA', icon: '#7030A0' },
  };

  return (
    <div className="bg-white rounded-lg p-3 border border-gray-200">
      <div className="flex items-center justify-between mb-1.5">
        {icon && (
          <div className="p-1 rounded" style={{ background: colors[color].bg, color: colors[color].icon }}>
            {icon}
          </div>
        )}
      </div>
      <div className="text-xl font-bold" style={{ color: colors[color].text }}>{count}</div>
      <div className="text-[10px] text-gray-600 mt-0.5">{label}</div>
    </div>
  );
}

// Compact Task Row Component
function CompactTaskRow({
  task,
  dueStatus,
  onViewTask,
  onToggleMenu,
  isMenuOpen,
  muted,
}: {
  task: Task;
  dueStatus: { label: string; color: string; isOverdue: boolean; daysLate: number };
  onViewTask: () => void;
  onToggleMenu: (id: string) => void;
  isMenuOpen: boolean;
  muted?: boolean;
}) {
  return (
    <div className={`bg-white rounded-lg p-3 border border-gray-200 hover:shadow-sm transition-shadow ${dueStatus.isOverdue && !muted ? 'border-l-4 border-l-red-500' : ''} ${muted ? 'opacity-75' : ''}`}>
      <div className="flex items-start gap-3">
        <button className={`w-4 h-4 rounded border flex-shrink-0 mt-0.5 flex items-center justify-center ${
          task.status === 'Completed' ? 'border-transparent' : 'border-gray-300'
        }`} style={task.status === 'Completed' ? { background: '#005128' } : {}}>
          {task.status === 'Completed' && <span className="text-white text-[8px]">✓</span>}
        </button>

        <div className="flex-1 min-w-0">
          <button
            onClick={onViewTask}
            className={`text-sm font-medium text-left hover:text-purple-600 transition-colors mb-1 ${
              task.status === 'Completed' ? 'text-gray-400 line-through' : 'text-gray-900'
            }`}
          >
            {task.title}
          </button>
          <div className="flex items-center gap-2 text-xs text-gray-600 flex-wrap">
            <span>{task.company}</span>
            <span>·</span>
            <span>{task.source}</span>
            <span>·</span>
            <span>{task.owner}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <span
            className="px-2 py-0.5 rounded-md text-[10px] font-medium"
            style={{
              background: task.priority === 'High' ? '#FEE2E2' : '#F3F4F6',
              color: task.priority === 'High' ? '#991B1B' : '#6B7280',
            }}
          >
            {task.priority}
          </span>
          <span
            className="px-2 py-0.5 rounded-md text-[10px] font-medium"
            style={{
              background: task.status === 'Completed' ? '#D1FAE5' :
                         task.status === 'Need Review' ? '#E0E7FF' :
                         task.status === 'In Progress' ? '#DBEAFE' : '#F3F4F6',
              color: task.status === 'Completed' ? '#065F46' :
                     task.status === 'Need Review' ? '#4338CA' :
                     task.status === 'In Progress' ? '#1E40AF' : '#6B7280',
            }}
          >
            {task.status}
          </span>
          {dueStatus.isOverdue ? (
            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-red-100 text-red-700">
              Overdue · {dueStatus.daysLate} days
            </span>
          ) : (
            <span className={`text-[10px] ${dueStatus.color === 'orange' ? 'text-orange-600 font-medium' : 'text-gray-500'}`}>
              {dueStatus.label}
            </span>
          )}
          <div className="relative" data-task-menu={task.id}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleMenu(task.id);
              }}
              className={`p-1 rounded transition-colors ${
                isMenuOpen ? 'bg-purple-100 text-purple-700' : 'hover:bg-gray-200 text-gray-600'
              }`}
            >
              <MoreVertical size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Task Row Component (for compatibility)
function TaskRow({
  task,
  dueStatus,
  onViewTask,
  onToggleMenu,
  isMenuOpen,
}: {
  task: Task;
  dueStatus: { label: string; color: string; isOverdue: boolean; daysLate: number };
  onViewTask: () => void;
  onToggleMenu: (id: string) => void;
  isMenuOpen: boolean;
}) {
  return (
    <div className="bg-white rounded-xl p-3 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3">
        <button className={`w-4 h-4 rounded border flex-shrink-0 mt-0.5 flex items-center justify-center ${
          task.status === 'Completed' ? 'border-transparent' : 'border-gray-300'
        }`} style={task.status === 'Completed' ? { background: '#005128' } : {}}>
          {task.status === 'Completed' && <span className="text-white text-[8px]">✓</span>}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-1">
            <button
              onClick={onViewTask}
              className={`text-sm font-medium text-left hover:text-purple-600 transition-colors ${
                task.status === 'Completed' ? 'text-gray-400 line-through' : 'text-gray-900'
              }`}
            >
              {task.title}
            </button>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span
                className="px-2 py-0.5 rounded-full text-[10px] font-medium"
                style={{
                  background: task.company === 'FinVault' ? '#E0E7FF' :
                             task.company === 'CognifyAI' ? '#FEF3C7' :
                             task.company === 'MedVault' ? '#D1FAE5' : '#F3F4F6',
                  color: task.company === 'FinVault' ? '#4338CA' :
                         task.company === 'CognifyAI' ? '#92400E' :
                         task.company === 'MedVault' ? '#065F46' : '#6B7280',
                }}
              >
                {task.company}
              </span>
              <span className="text-[10px] text-gray-500">{task.source}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs flex-wrap">
            <span className="text-gray-600">{task.owner}</span>
            <span
              className="px-2 py-0.5 rounded-md text-[10px] font-medium"
              style={{
                background: task.priority === 'High' ? '#FEE2E2' : '#F3F4F6',
                color: task.priority === 'High' ? '#991B1B' : '#6B7280',
              }}
            >
              {task.priority}
            </span>
            <span
              className="px-2 py-0.5 rounded-md text-[10px] font-medium"
              style={{
                background: task.status === 'Completed' ? '#D1FAE5' :
                           task.status === 'Need Review' ? '#E0E7FF' :
                           task.status === 'In Progress' ? '#DBEAFE' : '#F3F4F6',
                color: task.status === 'Completed' ? '#065F46' :
                       task.status === 'Need Review' ? '#4338CA' :
                       task.status === 'In Progress' ? '#1E40AF' : '#6B7280',
              }}
            >
              {task.status}
            </span>
            {dueStatus.isOverdue ? (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-red-100 text-red-700">
                Overdue • {dueStatus.daysLate} {dueStatus.daysLate === 1 ? 'day' : 'days'} late
              </span>
            ) : (
              <span className={`text-[10px] ${dueStatus.color === 'orange' ? 'text-orange-600 font-medium' : 'text-gray-500'}`}>
                {dueStatus.label}
              </span>
            )}
            <div className="relative ml-auto" data-task-menu={task.id}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleMenu(task.id);
                }}
                className={`p-1 rounded transition-colors ${
                  isMenuOpen ? 'bg-purple-100 text-purple-700' : 'hover:bg-gray-200 text-gray-600'
                }`}
              >
                <MoreVertical size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
