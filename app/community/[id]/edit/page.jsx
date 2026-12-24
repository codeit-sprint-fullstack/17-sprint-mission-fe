import readPost from '@/lib/readPost';
import PostForm from '@/components/PostForm';

export default async function EditPost({ params }) {
  const post = await readPost(params);
  return <PostForm post={post} />;
}
