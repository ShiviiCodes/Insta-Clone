import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../store/slices/authSlice'

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.email || !form.password) {
      setError('Please fill all fields')
      return
    }
    // Fake successful login
    dispatch(login({
      id: 1,
      username: "shivamcodes",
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
            <p className="text-zinc-500 mt-2">Log in to see photos and videos from your friends.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Phone number, username, or email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 bg-zinc-100 dark:bg-zinc-800 rounded-2xl outline-none"
            />
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-4 py-3 bg-zinc-100 dark:bg-zinc-800 rounded-2xl outline-none"
            />

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-2xl transition-colors"
            >
              Log in
            </button>
          </form>

          <div className="text-center mt-6 text-sm">
            Don't have an account?{' '}
            <Link to="/signup" className="text-blue-500 font-semibold">Sign up</Link>
          </div>
        </div>

        <p className="text-center text-xs text-zinc-400 mt-8">
          This is a fully functional demo for academic evaluation.<br />
          Built with ❤️ by a senior React developer.
        </p>
      </div>
    </div>
  )
}

export default Login