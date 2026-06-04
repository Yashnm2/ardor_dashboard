import React from 'react';
import { Edit2, MessageSquare } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MarketContentEditor } from '../MarketContentEditor';
import { MarketCommentBox } from '../MarketCommentBox';

type TractionCardType = 'metrics' | 'trends' | 'milestones' | 'performance' | null;

interface TractionSectionProps {
  editingTractionCard: TractionCardType;
  tractionCommentOpen: TractionCardType;
  trendSummaryStatus: 'draft' | 'approved';
  financialSummaryStatus: 'draft' | 'approved';
  milestonesEditContent: string;
  customersChartData: Array<{id: string; month: string; value: number}>;
  revenueChartData: Array<{id: string; month: string; value: number}>;
  profitLossChartData: Array<{id: string; month: string; value: number}>;
  onEditCard: (cardType: TractionCardType) => void;
  onSaveCard: () => void;
  onCancelEdit: () => void;
  onPostComment: (cardType: TractionCardType, comment: string) => void;
  onSetCommentOpen: (cardType: TractionCardType | null) => void;
  onSetTrendSummaryStatus: (status: 'draft' | 'approved') => void;
  onSetFinancialSummaryStatus: (status: 'draft' | 'approved') => void;
}

export function TractionSection({
  editingTractionCard,
  tractionCommentOpen,
  trendSummaryStatus,
  financialSummaryStatus,
  milestonesEditContent,
  customersChartData,
  revenueChartData,
  profitLossChartData,
  onEditCard,
  onSaveCard,
  onCancelEdit,
  onPostComment,
  onSetCommentOpen,
  onSetTrendSummaryStatus,
  onSetFinancialSummaryStatus
}: TractionSectionProps) {
  return (
    <div className="space-y-5 md:space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <section>
        <div className="flex items-center gap-2 mb-5">
          <div className="w-1 h-6 bg-[#7030A0] rounded-full" />
          <h2 className="text-lg md:text-xl font-black text-gray-900 tracking-tight">Traction & Milestones</h2>
        </div>

        {/* 1. LATEST METRICS SNAPSHOT */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-4 md:mb-5 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-50">
            <h3 className="text-xs font-bold text-gray-900 mb-0.5">Latest Metrics Snapshot</h3>
            <p className="text-[10px] text-gray-500">Latest available operating and financial indicators.</p>
          </div>

          <div className="px-5 py-4">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {/* KPI Tiles */}
              <div className="border border-gray-100 rounded-lg p-3">
                <div className="text-[10px] text-gray-400 font-bold uppercase mb-1">Users / Customers</div>
                <div className="text-2xl font-black text-gray-900 mb-1">2,450</div>
                <div className="text-[10px] text-gray-500 mb-1">Latest Month</div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-green-600 font-bold">+18% vs prior</span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-blue-50 text-blue-700">Company Reported</span>
                </div>
              </div>

              <div className="border border-gray-100 rounded-lg p-3">
                <div className="text-[10px] text-gray-400 font-bold uppercase mb-1">MRR / Monthly Revenue</div>
                <div className="text-2xl font-black text-gray-900 mb-1">US$125K</div>
                <div className="text-[10px] text-gray-500 mb-1">Latest Month</div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-green-600 font-bold">+12% vs prior</span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-blue-50 text-blue-700">Company Reported</span>
                </div>
              </div>

              <div className="border border-gray-100 rounded-lg p-3">
                <div className="text-[10px] text-gray-400 font-bold uppercase mb-1">ARR / Revenue Run Rate</div>
                <div className="text-2xl font-black text-gray-900 mb-1">US$1.50M</div>
                <div className="text-[10px] text-gray-500 mb-1">Annualized</div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-green-600 font-bold">+12% vs prior</span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-purple-50 text-purple-700">Calculated</span>
                </div>
              </div>

              <div className="border border-gray-100 rounded-lg p-3">
                <div className="text-[10px] text-gray-400 font-bold uppercase mb-1">Total Revenue</div>
                <div className="text-2xl font-black text-gray-900 mb-1">US$1.18M</div>
                <div className="text-[10px] text-gray-500 mb-1">Year to Date</div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-green-600 font-bold">+34% vs prior year</span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-blue-50 text-blue-700">Company Reported</span>
                </div>
              </div>

              <div className="border border-gray-100 rounded-lg p-3">
                <div className="text-[10px] text-gray-400 font-bold uppercase mb-1">Gross Margin</div>
                <div className="text-2xl font-black text-gray-900 mb-1">56%</div>
                <div className="text-[10px] text-gray-500 mb-1">Latest Month</div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-amber-600 font-bold">-2pp vs prior</span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-blue-50 text-blue-700">Company Reported</span>
                </div>
              </div>

              <div className="border border-gray-100 rounded-lg p-3">
                <div className="text-[10px] text-gray-400 font-bold uppercase mb-1">Net Profit / Loss</div>
                <div className="text-2xl font-black text-red-600 mb-1">(US$32K)</div>
                <div className="text-[10px] text-gray-500 mb-1">Latest Month</div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-green-600 font-bold">Improved 8%</span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-blue-50 text-blue-700">Company Reported</span>
                </div>
              </div>
            </div>

            {tractionCommentOpen === 'metrics' && (
              <MarketCommentBox
                onPost={(comment) => onPostComment('metrics', comment)}
                onCancel={() => onSetCommentOpen(null)}
              />
            )}
          </div>

          <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
            <div className="text-[10px] text-gray-400">Source: Dynamic Backend Data • Updated: Latest Reporting Period</div>
            <div className="flex items-center gap-2">
              <button onClick={() => onEditCard('metrics')} className="p-1 hover:bg-gray-100 rounded">
                <Edit2 size={14} className="text-gray-400" />
              </button>
              <button onClick={() => onSetCommentOpen('metrics')} className="p-1 hover:bg-gray-100 rounded">
                <MessageSquare size={14} className="text-gray-400" />
              </button>
            </div>
          </div>
        </div>

        {/* 2. PERFORMANCE TRENDS */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-4 md:mb-5 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-50">
            <h3 className="text-xs font-bold text-gray-900">Performance Trends — Last 12 Months</h3>
          </div>

          <div className="px-5 py-4">
            <div className="grid lg:grid-cols-3 gap-6 mb-5">
              <div key="customers-chart">
                <h4 className="text-xs font-bold text-gray-900 mb-3">Users / Customers</h4>
                <ResponsiveContainer width="100%" height={200} key="customers-container">
                  <LineChart data={customersChartData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" key="customers-grid" />
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="#999" key="customers-xaxis" />
                    <YAxis tick={{ fontSize: 10 }} stroke="#999" key="customers-yaxis" />
                    <Tooltip contentStyle={{ fontSize: 11 }} key="customers-tooltip" />
                    <Line type="monotone" dataKey="value" stroke="#7030A0" strokeWidth={2} dot={{ fill: '#7030A0', r: 3 }} isAnimationActive={false} key="customers-line" />
                  </LineChart>
                </ResponsiveContainer>
                <div className="text-[10px] text-gray-500 mt-2">Paying Customers</div>
              </div>

              <div key="revenue-chart">
                <h4 className="text-xs font-bold text-gray-900 mb-3">Revenue</h4>
                <ResponsiveContainer width="100%" height={200} key="revenue-container">
                  <LineChart data={revenueChartData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" key="revenue-grid" />
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="#999" key="revenue-xaxis" />
                    <YAxis tick={{ fontSize: 10 }} stroke="#999" tickFormatter={(value) => `$${value/1000}k`} key="revenue-yaxis" />
                    <Tooltip contentStyle={{ fontSize: 11 }} formatter={(value: number) => `$${value.toLocaleString()}`} key="revenue-tooltip" />
                    <Line type="monotone" dataKey="value" stroke="#10B981" strokeWidth={2} dot={{ fill: '#10B981', r: 3 }} isAnimationActive={false} key="revenue-line" />
                  </LineChart>
                </ResponsiveContainer>
                <div className="text-[10px] text-gray-500 mt-2">Monthly Revenue</div>
              </div>

              <div key="profit-loss-chart">
                <h4 className="text-xs font-bold text-gray-900 mb-3">Net Profit / Loss</h4>
                <ResponsiveContainer width="100%" height={200} key="profit-loss-container">
                  <LineChart data={profitLossChartData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" key="profit-loss-grid" />
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="#999" key="profit-loss-xaxis" />
                    <YAxis tick={{ fontSize: 10 }} stroke="#999" tickFormatter={(value) => `$${value/1000}k`} key="profit-loss-yaxis" />
                    <Tooltip contentStyle={{ fontSize: 11 }} formatter={(value: number) => `$${value.toLocaleString()}`} key="profit-loss-tooltip" />
                    <Line type="monotone" dataKey="value" stroke="#EF4444" strokeWidth={2} dot={{ fill: '#EF4444', r: 3 }} isAnimationActive={false} key="profit-loss-line" />
                  </LineChart>
                </ResponsiveContainer>
                <div className="text-[10px] text-gray-500 mt-2">Monthly Net Profit / Loss</div>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-bold text-gray-900">Trend Summary</h4>
                <span className={`inline-flex items-center px-2 py-1 rounded text-[10px] font-bold ${trendSummaryStatus === 'draft' ? 'bg-amber-50 text-amber-700' : 'bg-green-50 text-green-700'}`}>
                  {trendSummaryStatus === 'draft' ? 'AI Draft — Review Required' : 'Analyst Approved'}
                </span>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed mb-3">
                Customer and revenue metrics have increased over the latest 12 months, while monthly net loss has narrowed. Data should be reviewed together with retention, margin and runway metrics before drawing investment conclusions.
              </p>
              {trendSummaryStatus === 'draft' && (
                <div className="flex items-center gap-2">
                  <button className="text-[10px] px-3 py-1.5 bg-purple-600 text-white rounded hover:bg-purple-700">Review</button>
                  <button className="text-[10px] px-3 py-1.5 border border-gray-200 text-gray-700 rounded hover:bg-gray-50">Edit</button>
                  <button onClick={() => onSetTrendSummaryStatus('approved')} className="text-[10px] px-3 py-1.5 border border-gray-200 text-gray-700 rounded hover:bg-gray-50">Approve</button>
                </div>
              )}
            </div>

            {tractionCommentOpen === 'trends' && (
              <MarketCommentBox
                onPost={(comment) => onPostComment('trends', comment)}
                onCancel={() => onSetCommentOpen(null)}
              />
            )}
          </div>

          <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
            <div className="text-[10px] text-gray-400">Source: Dynamic Backend Data + AI Draft Summary • Updated: Latest Reporting Period</div>
            <div className="flex items-center gap-2">
              <button onClick={() => onEditCard('trends')} className="p-1 hover:bg-gray-100 rounded">
                <Edit2 size={14} className="text-gray-400" />
              </button>
              <button onClick={() => onSetCommentOpen('trends')} className="p-1 hover:bg-gray-100 rounded">
                <MessageSquare size={14} className="text-gray-400" />
              </button>
            </div>
          </div>
        </div>

        {/* 3. MILESTONES */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-4 md:mb-5 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-50">
            <h3 className="text-xs font-bold text-gray-900">Milestones</h3>
          </div>

          <div className="px-5 py-4">
            {editingTractionCard === 'milestones' ? (
              <MarketContentEditor
                cardType="Milestones"
                initialContent={milestonesEditContent}
                placeholder="Enter achieved and planned milestones with bullet points and missing information."
                onSave={onSaveCard}
                onCancel={onCancelEdit}
                minHeight={320}
              />
            ) : (
              <>
                <div className="grid lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xs font-bold text-gray-900 mb-2">Milestone(s) Achieved</h4>
                    <p className="text-xs text-gray-700 leading-relaxed mb-3">
                      The company has reported the following milestones achieved during its current operating period:
                    </p>
                    <ul className="space-y-1.5 mb-3">
                      <li className="flex items-start gap-2 text-xs text-gray-700">
                        <span className="text-gray-400 mt-0.5">•</span>
                        <span><strong>Product Launch:</strong> Core product or service launched and available to customers.</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-gray-700">
                        <span className="text-gray-400 mt-0.5">•</span>
                        <span><strong>Customer Milestone:</strong> Initial customer or user adoption milestone achieved.</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-gray-700">
                        <span className="text-gray-400 mt-0.5">•</span>
                        <span><strong>Revenue Milestone:</strong> First meaningful commercial revenue generated.</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-gray-700">
                        <span className="text-gray-400 mt-0.5">•</span>
                        <span><strong>Partnership Milestone:</strong> Key pilot or commercial partnership established.</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-gray-700">
                        <span className="text-gray-400 mt-0.5">•</span>
                        <span><strong>Operational Milestone:</strong> Supporting operational capability implemented.</span>
                      </li>
                    </ul>
                    <div>
                      <h5 className="text-xs font-bold text-gray-900 mb-1.5">Missing Information</h5>
                      <ul className="space-y-1">
                        <li className="flex items-start gap-2 text-xs text-gray-700">
                          <span className="text-gray-400 mt-0.5">•</span>
                          <span>Achievement dates: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                        </li>
                        <li className="flex items-start gap-2 text-xs text-gray-700">
                          <span className="text-gray-400 mt-0.5">•</span>
                          <span>Supporting documents: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                        </li>
                        <li className="flex items-start gap-2 text-xs text-gray-700">
                          <span className="text-gray-400 mt-0.5">•</span>
                          <span>Revenue contribution by milestone: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-gray-900 mb-2">Milestone(s) Planned</h4>
                    <p className="text-xs text-gray-700 leading-relaxed mb-3">
                      The company references the following milestones for its next growth phase. These should be treated as plans rather than completed results.
                    </p>
                    <ul className="space-y-1.5 mb-3">
                      <li className="flex items-start gap-2 text-xs text-gray-700">
                        <span className="text-gray-400 mt-0.5">•</span>
                        <span><strong>Product Expansion:</strong> Introduce additional features, products or services.</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-gray-700">
                        <span className="text-gray-400 mt-0.5">•</span>
                        <span><strong>Market Expansion:</strong> Expand into additional customer groups or geographies.</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-gray-700">
                        <span className="text-gray-400 mt-0.5">•</span>
                        <span><strong>Revenue Growth:</strong> Increase commercial activity through additional sales channels.</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-gray-700">
                        <span className="text-gray-400 mt-0.5">•</span>
                        <span><strong>Partnership Expansion:</strong> Develop further strategic or distribution partnerships.</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-gray-700">
                        <span className="text-gray-400 mt-0.5">•</span>
                        <span><strong>Team Expansion:</strong> Hire for key operational or leadership capabilities.</span>
                      </li>
                    </ul>
                    <div>
                      <h5 className="text-xs font-bold text-gray-900 mb-1.5">Missing Information</h5>
                      <ul className="space-y-1">
                        <li className="flex items-start gap-2 text-xs text-gray-700">
                          <span className="text-gray-400 mt-0.5">•</span>
                          <span>Target dates: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                        </li>
                        <li className="flex items-start gap-2 text-xs text-gray-700">
                          <span className="text-gray-400 mt-0.5">•</span>
                          <span>Budget requirements: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                        </li>
                        <li className="flex items-start gap-2 text-xs text-gray-700">
                          <span className="text-gray-400 mt-0.5">•</span>
                          <span>Expected financial impact: <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {tractionCommentOpen === 'milestones' && (
                  <MarketCommentBox
                    onPost={(comment) => onPostComment('milestones', comment)}
                    onCancel={() => onSetCommentOpen(null)}
                  />
                )}
              </>
            )}
          </div>

          {editingTractionCard !== 'milestones' && (
            <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
              <div className="text-[10px] text-gray-400">Source: Company Data • Updated: Latest Review Date</div>
              <div className="flex items-center gap-2">
                <button onClick={() => onEditCard('milestones')} className="p-1 hover:bg-gray-100 rounded">
                  <Edit2 size={14} className="text-gray-400" />
                </button>
                <button onClick={() => onSetCommentOpen('milestones')} className="p-1 hover:bg-gray-100 rounded">
                  <MessageSquare size={14} className="text-gray-400" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 4. TRACTION & FINANCIAL PERFORMANCE */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-4 md:mb-5 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-50">
            <h3 className="text-xs font-bold text-gray-900">Traction & Financial Performance</h3>
          </div>

          <div className="px-5 py-4">
            <div className="mb-5">
              <h4 className="text-xs font-bold text-gray-900 mb-3">Operating Traction Metrics</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2 pr-4 font-bold text-gray-900">Metric</th>
                      <th className="text-left py-2 pr-4 font-bold text-gray-900">Latest Information</th>
                      <th className="text-left py-2 pr-4 font-bold text-gray-900">Reporting Period</th>
                      <th className="text-left py-2 font-bold text-gray-900">Status / Note</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    <tr className="border-b border-gray-100">
                      <td className="py-2.5 pr-4">Users / Paying Customers</td>
                      <td className="py-2.5 pr-4 font-bold">2,450</td>
                      <td className="py-2.5 pr-4">Latest Month</td>
                      <td className="py-2.5"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-blue-50 text-blue-700">Company Reported</span></td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2.5 pr-4">Customer Growth</td>
                      <td className="py-2.5 pr-4 font-bold text-green-600">+18%</td>
                      <td className="py-2.5 pr-4">Month-on-Month</td>
                      <td className="py-2.5"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-purple-50 text-purple-700">Calculated</span></td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2.5 pr-4">Active Usage / Transactions</td>
                      <td className="py-2.5 pr-4"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></td>
                      <td className="py-2.5 pr-4">—</td>
                      <td className="py-2.5"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2.5 pr-4">Retention / Repeat Purchase</td>
                      <td className="py-2.5 pr-4"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></td>
                      <td className="py-2.5 pr-4">—</td>
                      <td className="py-2.5"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2.5 pr-4">Churn / Return Rate</td>
                      <td className="py-2.5 pr-4"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></td>
                      <td className="py-2.5 pr-4">—</td>
                      <td className="py-2.5"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2.5 pr-4">Key Partnerships / Pilots</td>
                      <td className="py-2.5 pr-4">Initial commercial pilots mentioned</td>
                      <td className="py-2.5 pr-4">Latest Review</td>
                      <td className="py-2.5"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-blue-50 text-blue-700">Company Reported</span></td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4">Pipeline / Adoption Signal</td>
                      <td className="py-2.5 pr-4"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></td>
                      <td className="py-2.5 pr-4">—</td>
                      <td className="py-2.5"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-5">
              <h4 className="text-xs font-bold text-gray-900 mb-3">Financial Performance</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2 pr-4 font-bold text-gray-900">Metric</th>
                      <th className="text-left py-2 pr-4 font-bold text-gray-900">Previous Period</th>
                      <th className="text-left py-2 pr-4 font-bold text-gray-900">Current Period</th>
                      <th className="text-left py-2 pr-4 font-bold text-gray-900">Change / Note</th>
                      <th className="text-left py-2 font-bold text-gray-900">Status</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-700">
                    <tr className="border-b border-gray-100">
                      <td className="py-2.5 pr-4">Revenue</td>
                      <td className="py-2.5 pr-4">US$880K</td>
                      <td className="py-2.5 pr-4 font-bold">US$1.18M</td>
                      <td className="py-2.5 pr-4 text-green-600">+34%</td>
                      <td className="py-2.5"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-blue-50 text-blue-700">Company Reported</span></td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2.5 pr-4">MRR / Monthly Revenue</td>
                      <td className="py-2.5 pr-4">US$112K</td>
                      <td className="py-2.5 pr-4 font-bold">US$125K</td>
                      <td className="py-2.5 pr-4 text-green-600">+12%</td>
                      <td className="py-2.5"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-blue-50 text-blue-700">Company Reported</span></td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2.5 pr-4">ARR / Annualized Revenue Run Rate</td>
                      <td className="py-2.5 pr-4">US$1.34M</td>
                      <td className="py-2.5 pr-4 font-bold">US$1.50M</td>
                      <td className="py-2.5 pr-4">Calculated annualized figure</td>
                      <td className="py-2.5"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-purple-50 text-purple-700">Calculated</span></td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2.5 pr-4">Gross Margin</td>
                      <td className="py-2.5 pr-4">58%</td>
                      <td className="py-2.5 pr-4 font-bold">56%</td>
                      <td className="py-2.5 pr-4 text-amber-600">Decreased by 2pp</td>
                      <td className="py-2.5"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-blue-50 text-blue-700">Company Reported</span></td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2.5 pr-4">Operating Expenses</td>
                      <td className="py-2.5 pr-4"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></td>
                      <td className="py-2.5 pr-4"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></td>
                      <td className="py-2.5 pr-4">Not provided</td>
                      <td className="py-2.5"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2.5 pr-4">Burn Rate</td>
                      <td className="py-2.5 pr-4"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></td>
                      <td className="py-2.5 pr-4"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></td>
                      <td className="py-2.5 pr-4">Not provided</td>
                      <td className="py-2.5"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2.5 pr-4">Net Profit / Loss</td>
                      <td className="py-2.5 pr-4 text-red-600">(US$38K)</td>
                      <td className="py-2.5 pr-4 font-bold text-red-600">(US$32K)</td>
                      <td className="py-2.5 pr-4 text-green-600">Loss narrowed</td>
                      <td className="py-2.5"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-blue-50 text-blue-700">Company Reported</span></td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4">Cash Runway</td>
                      <td className="py-2.5 pr-4"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-gray-100 text-gray-600">Missing Data</span></td>
                      <td className="py-2.5 pr-4 font-bold">14 Months</td>
                      <td className="py-2.5 pr-4">Latest reported runway</td>
                      <td className="py-2.5"><span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-blue-50 text-blue-700">Company Reported</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-bold text-gray-900">Financial Summary</h4>
                <span className={`inline-flex items-center px-2 py-1 rounded text-[10px] font-bold ${financialSummaryStatus === 'draft' ? 'bg-amber-50 text-amber-700' : 'bg-green-50 text-green-700'}`}>
                  {financialSummaryStatus === 'draft' ? 'AI Draft — Review Required' : 'Analyst Approved'}
                </span>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed mb-3">
                Revenue and customer metrics show positive growth in the latest period. Gross margin has slightly declined while monthly loss has narrowed. Further information is required on retention, burn rate, cash runway quality and revenue predictability.
              </p>
              {financialSummaryStatus === 'draft' && (
                <div className="flex items-center gap-2">
                  <button className="text-[10px] px-3 py-1.5 bg-purple-600 text-white rounded hover:bg-purple-700">Review</button>
                  <button className="text-[10px] px-3 py-1.5 border border-gray-200 text-gray-700 rounded hover:bg-gray-50">Edit</button>
                  <button onClick={() => onSetFinancialSummaryStatus('approved')} className="text-[10px] px-3 py-1.5 border border-gray-200 text-gray-700 rounded hover:bg-gray-50">Approve</button>
                </div>
              )}
            </div>

            {tractionCommentOpen === 'performance' && (
              <MarketCommentBox
                onPost={(comment) => onPostComment('performance', comment)}
                onCancel={() => onSetCommentOpen(null)}
              />
            )}
          </div>

          <div className="px-5 py-2 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
            <div className="text-[10px] text-gray-400">Source: Dynamic Backend Data + AI Draft Summary • Updated: Latest Reporting Period</div>
            <div className="flex items-center gap-2">
              <button onClick={() => onEditCard('performance')} className="p-1 hover:bg-gray-100 rounded">
                <Edit2 size={14} className="text-gray-400" />
              </button>
              <button onClick={() => onSetCommentOpen('performance')} className="p-1 hover:bg-gray-100 rounded">
                <MessageSquare size={14} className="text-gray-400" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
