import React, { useState } from 'react';

export function MarketContentEditor({
  cardType,
  initialContent,
  placeholder,
  onSave,
  onCancel,
  minHeight = 264,
  helperText = "Add text, bullet points or simple tables. Preview before saving."
}: {
  cardType: string;
  initialContent: string;
  placeholder: string;
  onSave: (content: string) => void;
  onCancel: () => void;
  minHeight?: number;
  helperText?: string;
}) {
  const [tab, setTab] = useState<'write' | 'preview'>('write');
  const [content, setContent] = useState(initialContent);

  const renderPreview = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      // Headings
      if (line.match(/^#{1,3}\s+/)) {
        const level = line.match(/^(#{1,3})/)?.[1].length || 1;
        const text = line.replace(/^#{1,3}\s+/, '');
        if (level === 1) return <h3 key={idx} className="text-sm font-bold text-gray-900 mt-4 mb-2">{text}</h3>;
        if (level === 2) return <h4 key={idx} className="text-xs font-bold text-gray-900 mt-3 mb-1.5">{text}</h4>;
        return <h5 key={idx} className="text-xs font-bold text-gray-700 mt-2 mb-1">{text}</h5>;
      }
      // Bullet points
      if (line.match(/^\s*[\*\-]\s+/)) {
        const text = line.replace(/^\s*[\*\-]\s+/, '');
        return (
          <div key={idx} className="flex items-start gap-2 ml-4 mb-1">
            <span className="text-gray-400 mt-1">•</span>
            <span className="text-xs text-gray-700">{text}</span>
          </div>
        );
      }
      // Regular paragraphs
      if (line.trim()) {
        return <p key={idx} className="text-xs text-gray-700 mb-2 leading-relaxed">{line}</p>;
      }
      return <div key={idx} className="h-2"></div>;
    });
  };

  return (
    <div className="space-y-3">
      <div className="text-[10px] text-gray-500">{helperText}</div>

      <div className="flex gap-4 border-b border-gray-200">
        <button
          onClick={() => setTab('write')}
          className={`pb-2 px-1 text-xs font-medium transition-colors ${
            tab === 'write' ? 'border-b-2 border-purple-600 text-purple-600' : 'text-gray-500'
          }`}
        >
          Write
        </button>
        <button
          onClick={() => setTab('preview')}
          className={`pb-2 px-1 text-xs font-medium transition-colors ${
            tab === 'preview' ? 'border-b-2 border-purple-600 text-purple-600' : 'text-gray-500'
          }`}
        >
          Preview
        </button>
      </div>

      {tab === 'write' ? (
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{ minHeight: `${minHeight}px` }}
          className="w-full p-3 text-xs border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:outline-none font-mono resize-y"
          placeholder={placeholder}
        />
      ) : (
        <div style={{ minHeight: `${minHeight}px` }} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
          {content ? renderPreview(content) : <p className="text-xs text-gray-400">Nothing to preview yet.</p>}
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-gray-200">
        <div className="flex items-center gap-3">
          <select className="text-xs border border-gray-300 rounded-lg px-2 py-1.5">
            <option>Company Data</option>
            <option>6igma Note</option>
            <option>External Source</option>
          </select>
          <input
            type="text"
            placeholder="Source reference (optional)"
            className="text-xs border border-gray-300 rounded-lg px-2 py-1.5 w-48"
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-xs font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={() => onSave(content)}
            className="px-4 py-2 text-xs font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
