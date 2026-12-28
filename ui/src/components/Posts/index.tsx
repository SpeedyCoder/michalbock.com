import { Link } from '@/components/ui/link'
import { posts, type Post } from './posts'

export function Posts() {
  return (
    <div className="flex justify-center">
      <div className="w-full text-left md:w-auto">
        <h1 className="mt-10 mb-5 text-4xl font-semibold">Posts</h1>
        <ul className="flex flex-col gap-4 md:gap-0">
          {posts.map((post) => (
            <PostLink key={post.url} post={post} />
          ))}
        </ul>
      </div>
    </div>
  )
}

function PostLink({ post }: { post: Post }) {
  return (
    <li className="flex flex-col justify-between text-xl md:flex-row md:gap-4">
      <span>{post.date}</span>
      <Link href={post.url} className="font-bold">
        {post.title}
      </Link>
    </li>
  )
}
