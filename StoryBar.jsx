// src/components/StoryBar.jsx
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { updateOwnStoryAvatar } from '../store/slices/postSlice'
import { Plus } from 'lucide-react'
import ProfilePictureModal from './ProfilePictureModal'

const StoryBar = () => {
  const { stories } = useSelector(state => state.posts)
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <div className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 px-4 py-4 overflow-x-auto scrollbar-hide">
        <div className="flex gap-4 max-w-[470px] mx-auto">
          {stories.map((story) => (
            <div 
              key={story.id} 
              className="flex flex-col items-center cursor-pointer group relative"
              onClick={() => story.isOwn && setShowModal(true)}
            >
              <div className={`p-0.5 rounded-full transition-all ${story.isOwn ? 'ring-2 ring-offset-2 ring-blue-500' : 'story-circle'}`}>
                <img
                  src={story.avatar}
                  alt={story.username}
                  className="w-16 h-16 rounded-full object-cover border-2 border-white dark:border-zinc-900"
                />
              </div>

              <p className="text-xs mt-1.5 text-zinc-600 dark:text-zinc-400 font-medium truncate w-16 text-center">
                {story.username}
              </p>

              {story.isOwn && (
                <div className="absolute bottom-5 right-1 bg-blue-500 text-white rounded-full p-1 shadow-md">
                  <Plus size={16} strokeWidth={3} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {showModal && <ProfilePictureModal onClose={() => setShowModal(false)} />}
    </>
  )
}

export default StoryBar