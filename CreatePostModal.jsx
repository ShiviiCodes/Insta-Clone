import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { X } from 'lucide-react'
import { addPost } from '../store/slices/postSlice'

const CreatePostModal = ({ onClose }) => {
  const dispatch = useDispatch()
  const [caption, setCaption] = useState('')
  const [imageUrl, setImageUrl] = useState('https://picsum.photos/id/1015/800/800') // default

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!caption.trim()) return

    dispatch(addPost({
      username: "shivamcodes",
      avatar: "https://i.pravatar.cc/150?img=64",
      image: imageUrl,
      caption: caption,
    }))

    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/70 z-[100] flex items-center justify-center">
      <div className="bg-white dark:bg-zinc-900 rounded-3xl max-w-lg w-full mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center border-b px-6 py-4">
          <h2 className="font-semibold text-lg">Create new post</h2>
          <button onClick={onClose}><X size={24} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Image preview */}
          <div className="aspect-square bg-zinc-100 dark:bg-zinc-800 rounded-2xl overflow-hidden">
            <img src={imageUrl} alt="" className="w-full h-full object-cover" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Caption</label>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              rows="3"
              className="w-full rounded-2xl border border-zinc-300 dark:border-zinc-700 p-4 outline-none resize-none"
              placeholder="Write a caption..."
            />
          </div>

          {/* Fake image URL changer for demo */}
          <div>
            <label className="block text-sm font-medium mb-2">Demo Image (you can change)</label>
            <select
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full rounded-2xl border border-zinc-300 dark:border-zinc-700 p-4 outline-none"
            >
              <option value="https://picsum.photos/id/1015/800/800">Mountain Sunset</option>
              <option value="https://picsum.photos/id/292/800/800">Biryani Platter</option>
              <option value="https://picsum.photos/id/201/800/800">Code Screen</option>
              <option value="https://picsum.photos/id/1005/800/800">City Night</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 rounded-3xl transition-colors"
          >
            Share Post
          </button>
        </form>
      </div>
    </div>
  )
}

export default CreatePostModal