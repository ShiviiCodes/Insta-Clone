import StoryBar from '../components/StoryBar'
import PostCard from '../components/PostCard'
import { useSelector } from 'react-redux'

const Home = () => {
  const { posts } = useSelector(state => state.posts)

  return (
    <div className="pt-6 pb-20">
      <StoryBar />

      <div className="max-w-[470px] mx-auto px-4">
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  )
}

export default Home