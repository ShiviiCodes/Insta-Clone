// src/components/CommentModal.jsx
import { X } from 'lucide-react'

const CommentModal = ({ post, onClose, onAddComment }) => {
  const [commentText, setCommentText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (commentText.trim()) {
      onAddComment(post.id, commentText)
      setCommentText('')
    }
  }

  return (
    <div className="fixed inset-0 bg-black/80 z-[200] flex items-center justify-center p-4">
      <div className="bg-white dark:bg-zinc-900 w-full max-w-lg rounded-3xl overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="font-semibold">Comments</h3>
          <button onClick={onClose}><X size={24} /></button>
        </div>

        <div className="max-h-96 overflow-y-auto p-4 space-y-4">
          {post.comments.length === 0 ? (
            <p className="text-center text-zinc-500 py-8">No comments yet. Be the first!</p>
          ) : (
            post.comments.map(c => (
              <div key={c.id} className="flex gap-3">
                <div className="w-8 h-8 bg-zinc-300 dark:bg-zinc-700 rounded-full"></div>
                <div>
                  <p><span className="font-semibold">{c.username}</span> {c.text}</p>
                </div>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleSubmit} className="border-t p-4 flex gap-3">
          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Add a comment..."
            className="flex-1 bg-zinc-100 dark:bg-zinc-800 rounded-full px-5 py-3 outline-none"
          />
          <button type="submit" className="text-blue-500 font-semibold">Post</button>
        </form>
      </div>
    </div>
  )
}

export default CommentModal