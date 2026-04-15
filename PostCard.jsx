import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Heart, MessageCircle, Send, Bookmark } from 'lucide-react'
import { toggleLike, addComment } from '../store/slices/postSlice'

const PostCard = ({ post }) => {
  const dispatch = useDispatch()
  const [commentText, setCommentText] = useState('')
  const currentUser = useSelector(state => state.auth.user)

  const handleLike = () => {
    dispatch(toggleLike(post.id))
  }

  const handleAddComment = (e) => {
    e.preventDefault()
    if (!commentText.trim()) return
    dispatch(addComment({ postId: post.id, comment: commentText }))
    setCommentText('')
  }

  return (
    <div className="instagram-post mb-8 mx-auto max-w-[470px]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <img src={post.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
          <div>
            <p className="font-semibold text-sm">{post.username}</p>
          </div>
        </div>
        <button className="text-xl">⋯</button>
      </div>

      {/* Image */}
      <img
        src={post.image}
        alt="post"
        className="w-full aspect-square object-cover"
      />

      {/* Actions */}
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex gap-4">
          <button onClick={handleLike} className="transition-transform active:scale-125">
            <Heart
              size={28}
              className={post.isLiked ? "fill-red-500 text-red-500" : "text-zinc-700 dark:text-zinc-300"}
            />
          </button>
          <MessageCircle size={28} className="text-zinc-700 dark:text-zinc-300" />
          <Send size={28} className="text-zinc-700 dark:text-zinc-300" />
        </div>
        <Bookmark size={28} className="text-zinc-700 dark:text-zinc-300" />
      </div>

      {/* Likes */}
      <div className="px-4 text-sm font-semibold">
        {post.likes.toLocaleString()} likes
      </div>

      {/* Caption */}
      <div className="px-4 text-sm mt-1">
        <span className="font-semibold mr-2">{post.username}</span>
        {post.caption}
      </div>

      {/* Comments */}
      <div className="px-4 mt-2 text-sm text-zinc-500 dark:text-zinc-400">
        {post.comments.length > 0 && (
          <p className="cursor-pointer">View all {post.comments.length} comments</p>
        )}
        {post.comments.slice(0, 2).map((comment) => (
          <div key={comment.id} className="mt-1">
            <span className="font-semibold text-black dark:text-white">{comment.username}</span>{' '}
            {comment.text}
          </div>
        ))}
      </div>

      {/* Add comment */}
      <form onSubmit={handleAddComment} className="px-4 py-3 border-t border-zinc-200 dark:border-zinc-800 mt-2 flex items-center gap-3">
        <input
          type="text"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Add a comment..."
          className="flex-1 bg-transparent outline-none text-sm placeholder:text-zinc-400"
        />
        <button
          type="submit"
          className="text-blue-500 font-semibold text-sm"
          disabled={!commentText.trim()}
        >
          Post
        </button>
      </form>
    </div>
  )
}

export default PostCard