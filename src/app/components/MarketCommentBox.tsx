import React, { useState } from 'react';

export function MarketCommentBox({
  onPost,
  onCancel
}: {
  onPost: (comment: string) => void;
  onCancel: () => void;
}) {
  const [comment, setComment] = useState('');

  return (
    <div className="mt-4 pt-4 border-t border-gray-200 space-y-3 animate-in fade-in slide-in-from-top-2">
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="w-full p-3 text-xs border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:outline-none"
        placeholder="Type your comment here... Use @mention to notify teammates."
        rows={3}
      />
      <div className="flex justify-end gap-2">
        <button
          onClick={onCancel}
          className="px-4 py-2 text-xs font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          onClick={() => {
            onPost(comment);
            setComment('');
          }}
          className="px-4 py-2 text-xs font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-700"
        >
          Post Comment
        </button>
      </div>
    </div>
  );
}
