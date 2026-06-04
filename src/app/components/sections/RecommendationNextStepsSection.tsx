import React, { useState } from 'react';
import {
  CheckCircle, Clock, AlertCircle, MoreHorizontal, Plus, X,
  Edit2, MessageSquare, FileText, Eye, ExternalLink
} from 'lucide-react';
import { MarketContentEditor } from '../MarketContentEditor';

export type Condition = {
  id: string;
  condition: string;
  relatedArea: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Review' | 'Resolved' | 'Missing Data' | 'Waived';
  requiredAction: string;
  owner: string;
};

export type Task = {
  id: string;
  nextAction: string;
  linkedArea: string;
  owner: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Not Started' | 'In Progress' | 'Waiting on Founder' | 'Completed' | 'Overdue';
};

interface RecommendationNextStepsSectionProps {
  conditions: Condition[];
  setConditions: React.Dispatch<React.SetStateAction<Condition[]>>;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

export function RecommendationNextStepsSection({
  conditions,
  setConditions,
  tasks,
  setTasks
}: RecommendationNextStepsSectionProps) {
  const [editingRecommendation, setEditingRecommendation] = useState(false);
  const [recommendationStatus, setRecommendationStatus] = useState<'Proceed' | 'Proceed with Conditions' | 'More DD Required' | 'Watch' | 'Pass'>('Proceed with Conditions');
  const [recommendationRationale, setRecommendationRationale] = useState(
    'The opportunity appears aligned with the investment thesis and shows promising early validation. Further progress is subject to clarification of ownership, financial assumptions and final deal terms.'
  );
  const [commentOpen, setCommentOpen] = useState<'recommendation' | 'conditions' | 'tasks' | null>(null);
  const [conditionMenuOpen, setConditionMenuOpen] = useState<string | null>(null);
  const [taskMenuOpen, setTaskMenuOpen] = useState<string | null>(null);
  const [addConditionOpen, setAddConditionOpen] = useState(false);
  const [addTaskOpen, setAddTaskOpen] = useState(false);
  const [editingCell, setEditingCell] = useState<{ id: string; field: string } | null>(null);

  const getStatusBadge = (status: string) => {
    const statusMap: { [key: string]: { color: string; icon?: any } } = {
      'Open': { color: 'bg-red-100 text-red-700', icon: <AlertCircle size={10} /> },
      'In Review': { color: 'bg-purple-100 text-purple-700', icon: <Clock size={10} /> },
      'Resolved': { color: 'bg-green-100 text-green-700', icon: <CheckCircle size={10} /> },
      'Missing Data': { color: 'bg-gray-100 text-gray-600' },
      'Waived': { color: 'bg-gray-100 text-gray-500' },
      'Not Started': { color: 'bg-gray-100 text-gray-600' },
      'In Progress': { color: 'bg-blue-100 text-blue-700', icon: <Clock size={10} /> },
      'Waiting on Founder': { color: 'bg-amber-100 text-amber-700', icon: <Clock size={10} /> },
      'Completed': { color: 'bg-green-100 text-green-700', icon: <CheckCircle size={10} /> },
      'Overdue': { color: 'bg-red-100 text-red-700', icon: <AlertCircle size={10} /> }
    };

    const config = statusMap[status] || { color: 'bg-gray-100 text-gray-600' };
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-bold ${config.color}`}>
        {config.icon}
        {status}
      </span>
    );
  };

  const getPriorityBadge = (priority: string) => {
    const priorityMap: { [key: string]: string } = {
      'High': 'bg-red-100 text-red-700',
      'Medium': 'bg-amber-100 text-amber-700',
      'Low': 'bg-green-100 text-green-700'
    };
    return (
      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold ${priorityMap[priority] || 'bg-gray-100 text-gray-600'}`}>
        {priority}
      </span>
    );
  };

  const renderEditableCell = (item: Condition | Task, field: keyof (Condition | Task)) => {
    const isEditing = editingCell?.id === item.id && editingCell?.field === field;
    const value = item[field] as string;

    if (isEditing) {
      if (field === 'priority') {
        return (
          <select
            autoFocus
            value={value}
            onChange={(e) => {
              if ('condition' in item) {
                setConditions(prev => prev.map(c => c.id === item.id ? { ...c, [field]: e.target.value } : c));
              } else {
                setTasks(prev => prev.map(t => t.id === item.id ? { ...t, [field]: e.target.value } : t));
              }
              setEditingCell(null);
            }}
            onBlur={() => setEditingCell(null)}
            className="text-[10px] px-2 py-1 border border-purple-300 rounded w-full focus:ring-1 focus:ring-purple-500 focus:outline-none"
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        );
      } else if (field === 'status') {
        const isCondition = 'condition' in item;
        return (
          <select
            autoFocus
            value={value}
            onChange={(e) => {
              if (isCondition) {
                setConditions(prev => prev.map(c => c.id === item.id ? { ...c, [field]: e.target.value } : c));
              } else {
                setTasks(prev => prev.map(t => t.id === item.id ? { ...t, [field]: e.target.value } : t));
              }
              setEditingCell(null);
            }}
            onBlur={() => setEditingCell(null)}
            className="text-[10px] px-2 py-1 border border-purple-300 rounded w-full focus:ring-1 focus:ring-purple-500 focus:outline-none"
          >
            {isCondition ? (
              <>
                <option>Open</option>
                <option>In Review</option>
                <option>Resolved</option>
                <option>Missing Data</option>
                <option>Waived</option>
              </>
            ) : (
              <>
                <option>Not Started</option>
                <option>In Progress</option>
                <option>Waiting on Founder</option>
                <option>Completed</option>
                <option>Overdue</option>
              </>
            )}
          </select>
        );
      } else {
        return (
          <input
            autoFocus
            type="text"
            value={value}
            onChange={(e) => {
              if ('condition' in item) {
                setConditions(prev => prev.map(c => c.id === item.id ? { ...c, [field]: e.target.value } : c));
              } else {
                setTasks(prev => prev.map(t => t.id === item.id ? { ...t, [field]: e.target.value } : t));
              }
            }}
            onBlur={() => setEditingCell(null)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setEditingCell(null);
              if (e.key === 'Escape') setEditingCell(null);
            }}
            className="text-[10px] px-2 py-1 border border-purple-300 rounded w-full focus:ring-1 focus:ring-purple-500 focus:outline-none"
          />
        );
      }
    }

    return (
      <div
        onClick={() => setEditingCell({ id: item.id, field })}
        className="cursor-pointer hover:bg-purple-50 px-2 py-1 rounded -mx-2 -my-1 min-h-[24px] flex items-center"
      >
        {field === 'priority' ? getPriorityBadge(value) :
         field === 'status' ? getStatusBadge(value) :
         value}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Current Recommendation Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
          <div>
            <h3 className="text-xs font-bold text-gray-900">Current Recommendation</h3>
            <div className="flex items-center gap-3 mt-1 text-[9px] text-gray-500">
              <span>Current Stage: <strong className="text-gray-700">Due Diligence</strong></span>
              <span className="text-gray-300">•</span>
              <span>Last Updated: <strong className="text-gray-700">05 Jun 2026</strong></span>
              <span className="text-gray-300">•</span>
              <span>Owner: <strong className="text-gray-700">Amara Diallo</strong></span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setEditingRecommendation(!editingRecommendation)}
              className="text-[10px] font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1"
            >
              <Edit2 size={12} /> {editingRecommendation ? 'Cancel' : 'Edit'}
            </button>
            <button
              onClick={() => setCommentOpen(commentOpen === 'recommendation' ? null : 'recommendation')}
              className="text-gray-400 hover:text-gray-600"
            >
              <MessageSquare size={14} />
            </button>
          </div>
        </div>

        <div className="px-5 py-4">
          {/* Recommendation Status Selector */}
          <div className="mb-4">
            <p className="text-[10px] font-bold text-gray-700 mb-2">Recommendation:</p>
            <div className="flex items-center gap-2 flex-wrap">
              {(['Proceed', 'Proceed with Conditions', 'More DD Required', 'Watch', 'Pass'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setRecommendationStatus(status)}
                  className={`text-[10px] font-bold px-3 py-1.5 rounded border-2 transition-colors ${
                    recommendationStatus === status
                      ? status === 'Proceed' ? 'border-green-500 bg-green-50 text-green-700'
                      : status === 'Proceed with Conditions' ? 'border-purple-500 bg-purple-50 text-purple-700'
                      : status === 'More DD Required' ? 'border-amber-500 bg-amber-50 text-amber-700'
                      : status === 'Watch' ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-red-500 bg-red-50 text-red-700'
                      : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Rationale */}
          <div className="mb-4">
            <p className="text-[10px] font-bold text-gray-700 mb-2">Rationale:</p>
            {editingRecommendation ? (
              <MarketContentEditor
                initialContent={recommendationRationale}
                onSave={(content) => {
                  setRecommendationRationale(content);
                  setEditingRecommendation(false);
                }}
                onCancel={() => setEditingRecommendation(false)}
              />
            ) : (
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                <p className="text-[11px] text-gray-700 leading-relaxed">{recommendationRationale}</p>
              </div>
            )}
          </div>

          {/* Key Decision Points */}
          <div>
            <p className="text-[10px] font-bold text-gray-700 mb-2">Key Decision Points:</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-green-50 rounded-lg p-3 border border-green-100">
                <p className="text-[9px] text-green-600 font-bold mb-1">Thesis Fit</p>
                <p className="text-[10px] text-green-700 font-bold">Positive</p>
              </div>
              <div className="bg-amber-50 rounded-lg p-3 border border-amber-100">
                <p className="text-[9px] text-amber-600 font-bold mb-1">Traction</p>
                <p className="text-[10px] text-amber-700 font-bold">To Validate</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                <p className="text-[9px] text-gray-500 font-bold mb-1">Deal Terms</p>
                <p className="text-[9px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded font-bold inline-block">Missing Data</p>
              </div>
              <div className="bg-red-50 rounded-lg p-3 border border-red-100">
                <p className="text-[9px] text-red-600 font-bold mb-1">DD Status</p>
                <p className="text-[10px] text-red-700 font-bold">Open Items Remaining</p>
              </div>
            </div>
          </div>

          {/* Additional Actions */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <button className="text-[10px] font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1">
              <FileText size={12} /> Open Investment Memo
            </button>
          </div>
        </div>
      </div>

      {/* Conditions / Decision Gaps Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
          <div>
            <h3 className="text-xs font-bold text-gray-900">Conditions / Decision Gaps</h3>
            <p className="text-[9px] text-gray-500 mt-0.5">Critical unresolved items affecting investment decision</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAddConditionOpen(true)}
              className="text-[10px] font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1"
            >
              <Plus size={12} /> Add Condition
            </button>
            <button
              onClick={() => setCommentOpen(commentOpen === 'conditions' ? null : 'conditions')}
              className="text-gray-400 hover:text-gray-600"
            >
              <MessageSquare size={14} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[10px]">
            <thead className="bg-gray-50 sticky top-0">
              <tr className="border-b border-gray-100">
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Condition / Decision Gap</th>
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Related Area</th>
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Priority</th>
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Status</th>
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Required Action</th>
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Owner</th>
                <th className="text-right px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody>
              {conditions.map((condition) => (
                <tr key={condition.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-gray-900 font-medium">{renderEditableCell(condition, 'condition')}</td>
                  <td className="px-4 py-3 text-gray-600">{renderEditableCell(condition, 'relatedArea')}</td>
                  <td className="px-4 py-3">{renderEditableCell(condition, 'priority')}</td>
                  <td className="px-4 py-3">{renderEditableCell(condition, 'status')}</td>
                  <td className="px-4 py-3 text-gray-600">{renderEditableCell(condition, 'requiredAction')}</td>
                  <td className="px-4 py-3 text-gray-600">{renderEditableCell(condition, 'owner')}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={() => setConditionMenuOpen(conditionMenuOpen === condition.id ? null : condition.id)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <MoreHorizontal size={14} />
                      </button>
                      {conditionMenuOpen === condition.id && (
                        <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                          <button className="w-full text-left px-4 py-2 text-[10px] text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                            <Eye size={12} /> View Source
                          </button>
                          <button className="w-full text-left px-4 py-2 text-[10px] text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                            <MessageSquare size={12} /> Add Note
                          </button>
                          <button className="w-full text-left px-4 py-2 text-[10px] text-purple-600 hover:bg-purple-50 flex items-center gap-2">
                            <Plus size={12} /> Create Task
                          </button>
                          <div className="h-px bg-gray-100 my-1" />
                          <button className="w-full text-left px-4 py-2 text-[10px] text-green-600 hover:bg-green-50 flex items-center gap-2">
                            <CheckCircle size={12} /> Mark Resolved
                          </button>
                          <button className="w-full text-left px-4 py-2 text-[10px] text-red-600 hover:bg-red-50">Delete</button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Next Steps & Linked Tasks Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
          <div>
            <h3 className="text-xs font-bold text-gray-900">Next Steps & Linked Tasks</h3>
            <p className="text-[9px] text-gray-500 mt-0.5">Assigned actions with deadlines</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAddTaskOpen(true)}
              className="text-[10px] font-bold text-purple-600 hover:text-purple-700 flex items-center gap-1"
            >
              <Plus size={12} /> Add Task
            </button>
            <button className="text-[10px] font-bold text-gray-600 hover:text-gray-700 flex items-center gap-1">
              <ExternalLink size={12} /> View All Team Tasks
            </button>
            <button
              onClick={() => setCommentOpen(commentOpen === 'tasks' ? null : 'tasks')}
              className="text-gray-400 hover:text-gray-600"
            >
              <MessageSquare size={14} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[10px]">
            <thead className="bg-gray-50 sticky top-0">
              <tr className="border-b border-gray-100">
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Next Action</th>
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Linked Condition / Area</th>
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Owner</th>
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Due Date</th>
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Priority</th>
                <th className="text-left px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Status</th>
                <th className="text-right px-4 py-2.5 font-bold text-gray-700 text-[9px] uppercase tracking-wide">Action</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-gray-900 font-medium">{renderEditableCell(task, 'nextAction')}</td>
                  <td className="px-4 py-3 text-gray-600">{renderEditableCell(task, 'linkedArea')}</td>
                  <td className="px-4 py-3 text-gray-600">{renderEditableCell(task, 'owner')}</td>
                  <td className="px-4 py-3 text-gray-600">{renderEditableCell(task, 'dueDate')}</td>
                  <td className="px-4 py-3">{renderEditableCell(task, 'priority')}</td>
                  <td className="px-4 py-3">{renderEditableCell(task, 'status')}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="text-[10px] font-bold text-purple-600 hover:text-purple-700">
                        {task.status === 'Not Started' ? 'Start' :
                         task.status === 'Waiting on Founder' ? 'Follow Up' :
                         'View Task'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Task Drawer */}
      {addTaskOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-end z-50" onClick={() => setAddTaskOpen(false)}>
          <div className="bg-white w-full max-w-md h-full overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-5 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <h3 className="text-xs font-bold text-gray-900">Add Task</h3>
              <button onClick={() => setAddTaskOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={16} />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-[10px] font-bold text-gray-700 block mb-1">Task Title</label>
                <input type="text" className="w-full text-[10px] px-3 py-2 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-700 block mb-1">Linked Condition / Related Area</label>
                <input type="text" className="w-full text-[10px] px-3 py-2 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-700 block mb-1">Owner</label>
                <select className="w-full text-[10px] px-3 py-2 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none">
                  <option>Select owner...</option>
                  <option>Amara Diallo</option>
                  <option>James Okonkwo</option>
                  <option>Fatima Sy</option>
                  <option>Kwame A.</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-700 block mb-1">Due Date</label>
                <input type="date" className="w-full text-[10px] px-3 py-2 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-700 block mb-1">Priority</label>
                <select className="w-full text-[10px] px-3 py-2 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none">
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-700 block mb-1">Status</label>
                <select className="w-full text-[10px] px-3 py-2 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none">
                  <option>Not Started</option>
                  <option>In Progress</option>
                  <option>Waiting on Founder</option>
                  <option>Completed</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-700 block mb-1">Notes</label>
                <textarea rows={3} className="w-full text-[10px] px-3 py-2 border border-gray-200 rounded focus:ring-1 focus:ring-purple-500 focus:outline-none resize-none" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="linkTeamTasks" defaultChecked className="rounded" />
                <label htmlFor="linkTeamTasks" className="text-[10px] text-gray-700">Link to Team Tasks</label>
              </div>
            </div>
            <div className="p-5 border-t border-gray-200 flex items-center justify-end gap-2 sticky bottom-0 bg-white">
              <button onClick={() => setAddTaskOpen(false)} className="text-[10px] font-bold text-gray-600 hover:text-gray-700 px-4 py-2">
                Cancel
              </button>
              <button onClick={() => setAddTaskOpen(false)} className="text-[10px] font-bold text-white bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded">
                Save Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
