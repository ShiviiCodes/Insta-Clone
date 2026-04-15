import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { signup } from '../store/slices/authSlice'

const Signup = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    email: '',
    username: '',
    password: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(signup({
      id: Date.now(),
      username: form.username || "shivamcodes",
      fullName: "Shivam Sharma",
      avatar: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      bio: "Full-stack developer • Building things with React & love ❤️",
    }))
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold tracking-tighter">insta</h1>
            <p className="mt-3 text-zinc-500">Sign up to see photos and videos from your friends.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 bg-zinc-100 dark:bg-zinc-800 rounded-2xl outline-none"
              required
            />
            <input
              type="text"
              placeholder="Username"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              className="w-full px-4 py-3 bg-zinc-100 dark:bg-zinc-800 rounded-2xl outline-none"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-4 py-3 bg-zinc-100 dark:bg-zinc-800 rounded-2xl outline-none"
              required
            />

            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-2xl transition-colors"
            >
              Sign up
            </button>
          </form>

          <div className="text-center mt-6 text-sm">
            Have an account?{' '}
            <Link to="/login" className="text-blue-500 font-semibold">Log in</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup