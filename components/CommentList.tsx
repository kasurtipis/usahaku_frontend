import { BlogComment } from '@/lib/types';

interface CommentListProps {
  comments: BlogComment[];
}

export default function CommentList({ comments }: CommentListProps) {
  if (!comments || comments.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No comments yet. Be the first to comment!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <div key={comment.id} className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h4 className="font-bold text-lg">{comment.title || 'Comment'}</h4>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>{comment.username}</span>
                <span>•</span>
                <span>{new Date(comment.created_at).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
          
          <p className="text-gray-700 whitespace-pre-wrap">{comment.content}</p>
          
          {comment.email && (
            <div className="mt-4 text-sm text-gray-500">
              Contact: {comment.email}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}