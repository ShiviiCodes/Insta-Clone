import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { Home, Search, PlusSquare, Heart, User, Bell, Moon, Sun, LogOut } from 'lucide-react'
import { logout } from '../store/slices/authSlice'
import { toggleDarkMode } from '../store/slices/uiSlice'
import CreatePostModal from './CreatePostModal'
import NotificationsPanel from './NotificationsPanel'

const Layout = ({ children }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector(state => state.auth)
  const { darkMode } = useSelector(state => state.ui)
  const [showCreateModal, setShowCreateModal] = useState(false)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <>
      {/* Top Navigation (Instagram style) */}
      <nav className="fixed top-0 left-0 right-0 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 z-50">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-8">
            {/* Logo */}
            <Link to="/" className="text-3xl font-bold tracking-tighter">insta</Link>

            {/* Search */}
            <div className="hidden md:flex items-center bg-zinc-100 dark:bg-zinc-800 rounded-2xl px-4 py-2 w-80">
              <Search size={18} className="text-zinc-400" />
              <input
                type="text"
                placeholder="Search"
                className="ml-3 bg-transparent outline-none text-sm flex-1 placeholder:text-zinc-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-6 text-zinc-700 dark:text-zinc-300">
            <Link to="/" className="hover:text-black dark:hover:text-white transition-colors"><Home size={26} /></Link>
            <button onClick={() => setShowCreateModal(true)} className="hover:text-black dark:hover:text-white transition-colors"><PlusSquare size={26} /></button>
            <button onClick={() => dispatch(toggleNotifications())} className="hover:text-black dark:hover:text-white transition-colors relative"><Bell size={26} /></button>
            <Link to="/profile" className="hover:text-black dark:hover:text-white transition-colors"><User size={26} /></Link>

            {/* Dark mode toggle */}
            <button
              onClick={() => dispatch(toggleDarkMode())}
              className="hover:text-black dark:hover:text-white transition-colors"
            >
              {darkMode ? <Sun size={26} /> : <Moon size={26} />}
            </button>

            {/* Avatar */}
            <img
              src={user?.avatar || "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"}
              alt="You"
              className="w-8 h-8 rounded-full object-cover cursor-pointer border-2 border-white dark:border-zinc-900"
              onClick={() => navigate('/profile')}
            />

            <button
              onClick={handleLogout}
              className="text-xs font-medium px-4 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-2xl transition-colors flex items-center gap-1"
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="pt-14 flex max-w-6xl mx-auto">
        {/* Left Sidebar - Desktop only */}
        <div className="hidden lg:flex w-64 flex-col h-[calc(100vh-56px)] px-6 py-8 border-r border-zinc-200 dark:border-zinc-800 fixed">
          <div className="space-y-6 mt-6">
            <Link to="/" className="flex items-center gap-4 text-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 px-4 py-3 rounded-3xl transition-colors">
              <Home size={28} /> <span>Home</span>
            </Link>
            <Link to="/profile" className="flex items-center gap-4 text-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 px-4 py-3 rounded-3xl transition-colors">
              <User size={28} /> <span>Profile</span>
            </Link>
          </div>

          <div className="mt-auto">
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-4 text-xl text-red-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-4 py-3 rounded-3xl transition-colors"
            >
              <LogOut size={28} /> <span>Log out</span>
            </button>
          </div>
        </div>

        {/* Feed Area */}
        <div className="flex-1 lg:ml-64 max-w-[470px] mx-auto">
          {children}
        </div>

        {/* Right Sidebar (Suggestions + Notifications) */}
        <div className="hidden xl:block w-80 px-6 py-8">
          <NotificationsPanel />
        </div>
      </div>

      {/* Create Post Modal */}
      {showCreateModal && <CreatePostModal onClose={() => setShowCreateModal(false)} />}

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 z-50 h-14 flex items-center justify-around text-zinc-700 dark:text-zinc-300">
        <Link to="/"><Home size={28} /></Link>
        <button onClick={() => setShowCreateModal(true)}><PlusSquare size={28} /></button>
        <Link to="/profile"><User size={28} /></Link>
      </div>
    </>
  )
}

export default Layout