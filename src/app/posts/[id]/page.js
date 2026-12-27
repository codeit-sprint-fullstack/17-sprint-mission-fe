import PostDetail from "@/components/posts/PostDetail";
import CommentList from "@/components/postsComments/CommentList";
import "@/style/board.css";

export default function PageId() {
  return (
    <div className="board-page">
      <PostDetail />
      <CommentList />
    </div>
  );
}
