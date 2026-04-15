import { useSelector } from 'react-redux'

const Profile = () => {
  const { user } = useSelector(state => state.auth)
  const { posts } = useSelector(state => state.posts)

  return (
    <div className="max-w-4xl mx-auto px-4 pt-8">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
        <img
          src={user.avatar}
          alt="Profile"
          className="w-36 h-36 md:w-40 md:h-40 rounded-full object-cover border-2 border-zinc-200 dark:border-zinc-700"
        />

        <div className="flex-1">
          <div className="flex items-center gap-6">
            <h1 className="text-3xl font-light">{user.username}</h1>
            <button className="px-6 py-1 border border-zinc-300 dark:border-zinc-700 rounded-xl font-medium text-sm">Edit profile</button>
            <button className="px-4 py-1 bg-zinc-900 dark:bg-white dark:text-black text-white rounded-xl text-sm font-medium">Share profile</button>
          </div>

          <div className="flex gap-8 mt-6 text-sm">
            <div>
              <span className="font-semibold">{posts.length}</span> <span className="text-zinc-500">posts</span>
            </div>
            <div>
              <span className="font-semibold">1,248</span> <span className="text-zinc-500">followers</span>
            </div>
            <div>
              <span className="font-semibold">892</span> <span className="text-zinc-500">following</span>
            </div>
          </div>

          <p className="mt-4 font-medium">{user.fullName}</p>
          <p className="text-zinc-500 text-sm leading-tight max-w-xs">{user.bio}</p>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="mt-12 border-t border-zinc-200 dark:border-zinc-800 pt-8">
        <h2 className="uppercase text-xs tracking-widest mb-6 text-center font-medium text-zinc-500">Posts</h2>
        <div className="grid grid-cols-3 gap-2">
          {posts.map(post => (
            <div key={post.id} className="aspect-square">
              <img
                src={post.image}
                alt=""
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Profile