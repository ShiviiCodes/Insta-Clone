// src/pages/Explore.jsx
import { useSelector } from 'react-redux'
import PostCard from '../components/PostCard'

const Explore = () => {
  const { posts } = useSelector(state => state.posts)

  return (
    <div className="pt-8 pb-20">
      <h1 className="text-2xl font-semibold px-4 mb-6">Explore</h1>
      <div className="grid grid-cols-3 gap-1">
        {posts.map(post => (
          <div key={post.id} className="aspect-square">
            <img src={post.image} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Explore