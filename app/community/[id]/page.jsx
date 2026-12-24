import Image from 'next/image';
import Link from 'next/link';
import { getArticleComments } from '@/lib/api';
import readPost from '@/lib/readPost';
import { Author, Likes } from '@/components/PostInfo';
import ItemMenu from '@/components/ItemMenu';
import { CommentForm, Comment } from '@/components/Comments';

export default async function PostDetail({ params }) {
  const post = await readPost(params);
  const comments = await getArticleComments(post.id);

  return (
    <article className="detail">
      <div className="row-top">
        <h1>{post.title}</h1>
        <ItemMenu postId={post.id} />
      </div>
      <div className="byline">
        <Author item={post} size={40} />
        <Likes count={post.likeCount} />
      </div>
      <p className="body-text">{post.content}</p>
      <section className="replies">
        <h2>댓글달기</h2>
        <CommentForm postId={post.id} />
        {comments.map(item => (
          <Comment postId={post.id} item={item} key={item.id}>
            <Author item={item} comment />
          </Comment>
        ))}
        {!comments.length && (
          <div className="no-comments">
            <Image src="/images/img_reply_empty.png" alt="" width={140} height={140} unoptimized />
            아직 댓글이 없어요,<br />지금 댓글을 달아보세요!
          </div>
        )}
      </section>
      <Link className="back button" href="/community">
        목록으로 돌아가기
        <Image src="/images/ic_back.png" alt="" width={24} height={24} unoptimized />
      </Link>
    </article>
  );
}
