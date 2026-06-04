import React, { useState } from 'react';
import { Edit2, MessageSquare, TrendingUp, Users, Lightbulb, CheckCircle, Target, AlertCircle } from 'lucide-react';

interface ExitOpportunitiesSectionProps {
  isEditing: boolean;
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
  commentOpen: boolean;
  setCommentOpen: React.Dispatch<React.SetStateAction<boolean>>;
  content: {
    exitOptions: string;
    foundersAspiration: string;
    foundersAspirationStatus: 'Founder Confirmed' | 'Inferred from Strategy' | 'Missing Data';
    sixigmaView: string;
    sourceType: 'Company Data' | '6igma Analysis' | 'External Source';
    sourceReference: string;
    lastUpdated: string;
  };
  onSave: (content: any) => void;
}

export function ExitOpportunitiesSection({
  isEditing,
  setIsEditing,
  commentOpen,
  setCommentOpen,
  content,
  onSave
}: ExitOpportunitiesSectionProps) {
  const [editTab, setEditTab] = useState<'write' | 'preview'>('write');
  const [editContent, setEditContent] = useState({
    exitOptions: content.exitOptions,
    foundersAspiration: content.foundersAspiration,
    foundersAspirationStatus: content.foundersAspirationStatus,
    sixigmaView: content.sixigmaView,
    sourceType: content.sourceType,
    sourceReference: content.sourceReference
  });
  const [comment, setComment] = useState('');
  const [editingCard, setEditingCard] = useState<'exitOptions' | 'foundersAspiration' | 'sixigmaView' | null>(null);

  const handleSave = () => {
    onSave(editContent);
    setIsEditing(false);
    setEditingCard(null);
  };

  const handleCancel = () => {
    setEditContent({
      exitOptions: content.exitOptions,
      foundersAspiration: content.foundersAspiration,
      foundersAspirationStatus: content.foundersAspirationStatus,
      sixigmaView: content.sixigmaView,
      sourceType: content.sourceType,
      sourceReference: content.sourceReference
    });
    setIsEditing(false);
    setEditingCard(null);
  };

  const getExitTypeTag = (type: string) => {
    const lowerType = type.toLowerCase();
    if (lowerType.includes('strategic') || lowerType.includes('m&a')) {
      return <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold bg-green-100 text-green-700">Strategic M&A</span>;
    }
    if (lowerType.includes('ecosystem') || lowerType.includes('distribution')) {
      return <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold bg-blue-100 text-blue-700">Ecosystem</span>;
    }
    if (lowerType.includes('technology') || lowerType.includes('product')) {
      return <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold bg-purple-100 text-purple-700">Product/Tech</span>;
    }
    if (lowerType.includes('secondary') || lowerType.includes('liquidity')) {
      return <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold bg-orange-100 text-orange-700">Secondary</span>;
    }
    if (lowerType.includes('ipo') || lowerType.includes('public')) {
      return <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold bg-gray-100 text-gray-700">IPO</span>;
    }
    return null;
  };

  const renderFormattedContent = (text: string) => {
    const lines = text.split('\n');
    let inExitOption = false;
    const elements: React.ReactNode[] = [];
    let currentOption: React.ReactNode[] = [];

    lines.forEach((line, idx) => {
      let processedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      processedLine = processedLine.replace(/\*(.*?)\*/g, '<em>$1</em>');

      // Exit option title (numbered)
      if (line.match(/^\d+\.\s+\*\*/)) {
        if (currentOption.length > 0) {
          elements.push(
            <div key={`option-${elements.length}`} className="bg-gray-50 rounded-lg p-3 border border-gray-100 mb-2">
              {currentOption}
            </div>
          );
          currentOption = [];
        }
        const title = line.replace(/^\d+\.\s+\*\*(.*?)\*\*/, '$1');
        const tag = getExitTypeTag(title);
        currentOption.push(
          <div key={idx} className="flex items-center gap-2 mb-2">
            <h4 className="text-xs font-bold text-gray-900">{title}</h4>
            {tag}
          </div>
        );
        inExitOption = true;
      }
      // Bullet points
      else if (line.match(/^\s*[\*\-]\s+/)) {
        const text = processedLine.replace(/^\s*[\*\-]\s+/, '');
        currentOption.push(
          <div key={idx} className="flex items-start gap-1.5 ml-2 mb-1">
            <span className="text-purple-400 mt-0.5 text-[10px]">▸</span>
            <span className="text-[11px] text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: text }} />
          </div>
        );
      }
      // Section headings
      else if (line.match(/^[A-Z][^:]*:$/)) {
        currentOption.push(
          <h5 key={idx} className="text-[10px] font-bold text-gray-700 uppercase tracking-wide mt-2 mb-1">{line}</h5>
        );
      }
      // Regular paragraphs
      else if (line.trim()) {
        currentOption.push(
          <p key={idx} className="text-[11px] text-gray-700 mb-1.5 leading-relaxed" dangerouslySetInnerHTML={{ __html: processedLine }} />
        );
      }
    });

    if (currentOption.length > 0) {
      elements.push(
        <div key={`option-${elements.length}`} className="bg-gray-50 rounded-lg p-3 border border-gray-100 mb-2">
          {currentOption}
        </div>
      );
    }

    return elements.length > 0 ? elements : <p className="text-xs text-gray-400 italic">No content available</p>;
  };

  const renderSimpleContent = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      let processedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900">$1</strong>');
      processedLine = processedLine.replace(/\*(.*?)\*/g, '<em>$1</em>');

      if (line.match(/^\s*[\*\-]\s+/)) {
        const text = processedLine.replace(/^\s*[\*\-]\s+/, '');
        return (
          <div key={idx} className="flex items-start gap-1.5 ml-1 mb-1">
            <CheckCircle size={10} className="text-purple-400 mt-0.5 flex-shrink-0" />
            <span className="text-[11px] text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: text }} />
          </div>
        );
      }
      if (line.match(/^[A-Z][^:]*:$/)) {
        return <h5 key={idx} className="text-[10px] font-bold text-gray-700 uppercase tracking-wide mt-2 mb-1.5">{line}</h5>;
      }
      if (line.trim()) {
        return (
          <p key={idx} className="text-[11px] text-gray-700 mb-2 leading-relaxed" dangerouslySetInnerHTML={{ __html: processedLine }} />
        );
      }
      return null;
    }).filter(Boolean);
  };

  const getStatusBadge = (status: string) => {
    if (status === 'Founder Confirmed') {
      return <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold bg-green-100 text-green-700">✓ Confirmed</span>;
    }
    if (status === 'Inferred from Strategy') {
      return <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold bg-blue-100 text-blue-700">~ Inferred</span>;
    }
    return <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold bg-gray-100 text-gray-600">Missing Data</span>;
  };

  return (
    <div className="space-y-3 md:space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <section>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-6 bg-[#7030A0] rounded-full" />
          <h2 className="text-lg md:text-xl font-black text-gray-900 tracking-tight">Exit Opportunities</h2>
        </div>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-3 md:gap-4">
          {/* EXIT OPTIONS - Left Column (Wider) */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-4 py-3 bg-gradient-to-r from-purple-50 to-white border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp size={14} className="text-purple-600" />
                <h3 className="text-xs font-bold text-gray-900">Exit Options</h3>
              </div>
              {!editingCard && (
                <button
                  onClick={() => {
                    setIsEditing(true);
                    setEditingCard('exitOptions');
                  }}
                  className="p-1 hover:bg-white/80 rounded"
                >
                  <Edit2 size={12} className="text-gray-400" />
                </button>
              )}
            </div>

            <div className="px-4 py-3">
              {editingCard === 'exitOptions' ? (
                <div className="space-y-3">
                  <div className="flex gap-3 border-b border-gray-200 pb-2">
                    <button
                      onClick={() => setEditTab('write')}
                      className={`pb-1 px-1 text-[10px] font-medium transition-colors ${
                        editTab === 'write' ? 'border-b-2 border-purple-600 text-purple-600' : 'text-gray-500'
                      }`}
                    >
                      Write
                    </button>
                    <button
                      onClick={() => setEditTab('preview')}
                      className={`pb-1 px-1 text-[10px] font-medium transition-colors ${
                        editTab === 'preview' ? 'border-b-2 border-purple-600 text-purple-600' : 'text-gray-500'
                      }`}
                    >
                      Preview
                    </button>
                  </div>

                  {editTab === 'write' ? (
                    <>
                      <textarea
                        value={editContent.exitOptions}
                        onChange={(e) => setEditContent({ ...editContent, exitOptions: e.target.value })}
                        className="w-full p-2.5 text-[11px] border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:outline-none font-mono resize-y"
                        placeholder="Enter exit routes. Use: 1. **Exit Type** for titles, then bullet points (* text)"
                        rows={14}
                      />
                      <p className="text-[9px] text-gray-500">Use **bold** for exit type titles, * for bullets</p>
                    </>
                  ) : (
                    <div className="min-h-[300px] max-h-[400px] overflow-y-auto">
                      {renderFormattedContent(editContent.exitOptions)}
                    </div>
                  )}

                  <div className="flex justify-end gap-2 pt-2 border-t border-gray-200">
                    <button
                      onClick={handleCancel}
                      className="px-3 py-1.5 text-[10px] font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      className="px-3 py-1.5 text-[10px] font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700"
                    >
                      Save
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 max-h-[500px] overflow-y-auto">
                  {renderFormattedContent(content.exitOptions)}
                </div>
              )}
            </div>

            {editingCard !== 'exitOptions' && (
              <div className="px-4 py-2 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
                <div className="text-[9px] text-gray-400">
                  {content.sourceType} • {content.lastUpdated}
                </div>
                <button
                  onClick={() => setCommentOpen(!commentOpen)}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <MessageSquare size={12} className="text-gray-400" />
                </button>
              </div>
            )}
          </div>

          {/* Right Column - Stacked Cards */}
          <div className="space-y-3">
            {/* FOUNDERS' ASPIRATION */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-white border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users size={14} className="text-blue-600" />
                  <h3 className="text-xs font-bold text-gray-900">Founders' Aspiration</h3>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusBadge(content.foundersAspirationStatus)}
                  {!editingCard && (
                    <button
                      onClick={() => {
                        setIsEditing(true);
                        setEditingCard('foundersAspiration');
                      }}
                      className="p-1 hover:bg-white/80 rounded"
                    >
                      <Edit2 size={12} className="text-gray-400" />
                    </button>
                  )}
                </div>
              </div>

              <div className="px-4 py-3">
                {editingCard === 'foundersAspiration' ? (
                  <div className="space-y-3">
                    <div className="flex gap-3 border-b border-gray-200 pb-2">
                      <button
                        onClick={() => setEditTab('write')}
                        className={`pb-1 px-1 text-[10px] font-medium transition-colors ${
                          editTab === 'write' ? 'border-b-2 border-purple-600 text-purple-600' : 'text-gray-500'
                        }`}
                      >
                        Write
                      </button>
                      <button
                        onClick={() => setEditTab('preview')}
                        className={`pb-1 px-1 text-[10px] font-medium transition-colors ${
                          editTab === 'preview' ? 'border-b-2 border-purple-600 text-purple-600' : 'text-gray-500'
                        }`}
                      >
                        Preview
                      </button>
                    </div>

                    {editTab === 'write' ? (
                      <>
                        <textarea
                          value={editContent.foundersAspiration}
                          onChange={(e) => setEditContent({ ...editContent, foundersAspiration: e.target.value })}
                          className="w-full p-2.5 text-[11px] border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:outline-none font-mono resize-y"
                          placeholder="Enter founder aspiration. Use ** for bold, * for bullets"
                          rows={8}
                        />
                        <div>
                          <label className="text-[9px] font-bold text-gray-700 mb-1 block">Status:</label>
                          <select
                            value={editContent.foundersAspirationStatus}
                            onChange={(e) => setEditContent({
                              ...editContent,
                              foundersAspirationStatus: e.target.value as any
                            })}
                            className="text-[10px] border border-gray-300 rounded px-2 py-1"
                          >
                            <option>Founder Confirmed</option>
                            <option>Inferred from Strategy</option>
                            <option>Missing Data</option>
                          </select>
                        </div>
                      </>
                    ) : (
                      <div className="min-h-[150px]">
                        {renderSimpleContent(editContent.foundersAspiration)}
                        <div className="mt-2 text-[9px] text-gray-500">
                          Status: {editContent.foundersAspirationStatus}
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end gap-2 pt-2 border-t border-gray-200">
                      <button
                        onClick={handleCancel}
                        className="px-3 py-1.5 text-[10px] font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSave}
                        className="px-3 py-1.5 text-[10px] font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {renderSimpleContent(content.foundersAspiration)}
                  </div>
                )}
              </div>

              {editingCard !== 'foundersAspiration' && (
                <div className="px-4 py-2 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
                  <div className="text-[9px] text-gray-400">
                    {content.sourceType}
                  </div>
                  <button
                    onClick={() => setCommentOpen(!commentOpen)}
                    className="p-1 hover:bg-gray-100 rounded"
                  >
                    <MessageSquare size={12} className="text-gray-400" />
                  </button>
                </div>
              )}
            </div>

            {/* 6IGMA VIEW */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-4 py-3 bg-gradient-to-r from-purple-50 to-white border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target size={14} className="text-purple-600" />
                  <h3 className="text-xs font-bold text-gray-900">6igma View</h3>
                </div>
                {!editingCard && (
                  <button
                    onClick={() => {
                      setIsEditing(true);
                      setEditingCard('sixigmaView');
                    }}
                    className="p-1 hover:bg-white/80 rounded"
                  >
                    <Edit2 size={12} className="text-gray-400" />
                  </button>
                )}
              </div>

              <div className="px-4 py-3">
                {editingCard === 'sixigmaView' ? (
                  <div className="space-y-3">
                    <div className="flex gap-3 border-b border-gray-200 pb-2">
                      <button
                        onClick={() => setEditTab('write')}
                        className={`pb-1 px-1 text-[10px] font-medium transition-colors ${
                          editTab === 'write' ? 'border-b-2 border-purple-600 text-purple-600' : 'text-gray-500'
                        }`}
                      >
                        Write
                      </button>
                      <button
                        onClick={() => setEditTab('preview')}
                        className={`pb-1 px-1 text-[10px] font-medium transition-colors ${
                          editTab === 'preview' ? 'border-b-2 border-purple-600 text-purple-600' : 'text-gray-500'
                        }`}
                      >
                        Preview
                      </button>
                    </div>

                    {editTab === 'write' ? (
                      <>
                        <textarea
                          value={editContent.sixigmaView}
                          onChange={(e) => setEditContent({ ...editContent, sixigmaView: e.target.value })}
                          className="w-full p-2.5 text-[11px] border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:outline-none font-mono resize-y"
                          placeholder="Enter analyst view. Use ** for bold, * for bullets"
                          rows={10}
                        />
                      </>
                    ) : (
                      <div className="min-h-[180px]">
                        {renderSimpleContent(editContent.sixigmaView)}
                      </div>
                    )}

                    <div className="flex justify-end gap-2 pt-2 border-t border-gray-200">
                      <button
                        onClick={handleCancel}
                        className="px-3 py-1.5 text-[10px] font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSave}
                        className="px-3 py-1.5 text-[10px] font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {renderSimpleContent(content.sixigmaView)}
                  </div>
                )}
              </div>

              {editingCard !== 'sixigmaView' && (
                <div className="px-4 py-2 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
                  <div className="text-[9px] text-gray-400">
                    {content.sourceType}
                  </div>
                  <button
                    onClick={() => setCommentOpen(!commentOpen)}
                    className="p-1 hover:bg-gray-100 rounded"
                  >
                    <MessageSquare size={12} className="text-gray-400" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Comment Box */}
        {commentOpen && !editingCard && (
          <div className="mt-3 bg-white rounded-lg shadow-sm border border-gray-100 p-4 animate-in fade-in slide-in-from-top-2">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full p-2.5 text-xs border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:outline-none"
              placeholder="Type your comment here... Use @mention to notify teammates."
              rows={3}
            />
            <div className="flex justify-end gap-2 mt-2">
              <button
                onClick={() => {
                  setComment('');
                  setCommentOpen(false);
                }}
                className="px-3 py-1.5 text-xs font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  console.log('Comment posted:', comment);
                  setComment('');
                  setCommentOpen(false);
                }}
                className="px-3 py-1.5 text-xs font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700"
              >
                Post Comment
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
