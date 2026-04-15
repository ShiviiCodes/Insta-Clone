import { useSelector, useDispatch } from 'react-redux'
import { toggleNotifications } from '../store/slices/uiSlice'
import { X } from 'lucide-react'

const NotificationsPanel = () => {
  const dispatch = useDispatch()
  const { showNotifications } = useSelector(state => state.ui)

  const notifications = [
    { id: 1, text: "travelwithsam liked your photo", time: "2m" },
    { id: 2, text: "foodie_shivam started following you", time: "15m" },
    { id: 3, text: "Your post got 124 new likes", time: "1h" },
  ]

  if (!showNotifications) return null

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-xl border border-zinc-200 dark:border-zinc-800 w-80 p-4 absolute right-8 top-20">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold">Notifications</h3>
        <button onClick={() => dispatch(toggleNotifications())}><X size={20} /></button>
      </div>
      <div className="space-y-4">
        {notifications.map(n => (
          <div key={n.id} className="flex gap-3 text-sm">
            <div className="w-8 h-8 bg-zinc-200 dark:bg-zinc-700 rounded-full"></div>
            <div className="flex-1">
              <p>{n.text}</p>
              <p className="text-xs text-zinc-400">{n.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default NotificationsPanel