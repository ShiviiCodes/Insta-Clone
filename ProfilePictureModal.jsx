// src/components/ProfilePictureModal.jsx
import { useState, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { updateOwnStoryAvatar } from '../store/slices/postSlice'
import { X, Upload, Image as ImageIcon } from 'lucide-react'

const ProfilePictureModal = ({ onClose }) => {
  const dispatch = useDispatch()
  const ownStory = useSelector(state => state.posts.stories.find(s => s.isOwn))
  
  const [previewUrl, setPreviewUrl] = useState(ownStory?.avatar || "")
  const [selectedFile, setSelectedFile] = useState(null)
  const fileInputRef = useRef(null)

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Check if it's an image
    if (!file.type.startsWith('image/')) {
      alert("Please select an image file")
      return
    }

    setSelectedFile(file)

    // Create preview
    const reader = new FileReader()
    reader.onload = (event) => {
      setPreviewUrl(event.target.result)
    }
    reader.readAsDataURL(file)
  }

  const handleSave = () => {
    if (previewUrl) {
      dispatch(updateOwnStoryAvatar(previewUrl))
      alert("Profile picture updated successfully! ✅")
      onClose()
    }
  }

  const handleUploadClick = () => {
    fileInputRef.current.click()
  }

  return (
    <div className="fixed inset-0 bg-black/70 z-[200] flex items-center justify-center p-4">
      <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-md overflow-hidden">
        
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">Change Profile Photo</h2>
          <button onClick={onClose}>
            <X size={24} className="text-zinc-400" />
          </button>
        </div>

        {/* Preview Area */}
        <div className="flex flex-col items-center py-10">
          <div className="relative mb-6">
            <img
              src={previewUrl || "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"}
              alt="Preview"
              className="w-36 h-36 rounded-full object-cover border-4 border-white dark:border-zinc-800 shadow-xl"
            />
          </div>

          <button
            onClick={handleUploadClick}
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-2xl font-medium transition-colors"
          >
            <Upload size={20} />
            Choose Photo from Device
          </button>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelect}
            accept="image/*"
            className="hidden"
          />

          <p className="text-xs text-zinc-500 mt-4 text-center">
            Click above to select image from your computer
          </p>
        </div>

        {/* Bottom Buttons */}
        <div className="border-t flex text-center">
          <button
            onClick={onClose}
            className="flex-1 py-4 text-red-500 font-medium border-r dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!previewUrl}
            className="flex-1 py-4 text-blue-500 font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:text-zinc-400"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProfilePictureModal