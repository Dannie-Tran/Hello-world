import { useEffect, useState } from "react";
import Header from "./components/Header";
import PostForm from "./components/PostForm";
import UncontrolledPostForm from "./components/UncontrolledPostForm";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";
import { formatCurrentTime } from "./utils/postUtils";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [formMode, setFormMode] = useState("controlled");
  console.log("Render App");

  function handleLike(id) {
    setPosts(prev => prev.map(post =>
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    ));
  }

  function handleAddPost({ author, content }) {
    const newPost = {
      id: Date.now(),
      author,
      time: formatCurrentTime(),
      content,
      likes: 0,
    };
    setPosts(prev => [newPost, ...prev]);
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  return (
    <div className="app-layout">
      <Header />
      <main className="page">
        <div className="toolbar">
          <button type="button" onClick={() => setShowFeed(prev => !prev)}>
            {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
          </button>
          <span className="student-name">TRẦN THANH ĐẠT</span>
          <span className="post-counter">Tổng: {posts.length} bài viết</span>
        </div>

        <div className="content-grid">
          <aside className="composer-card" aria-label="Biểu mẫu đăng bài viết mới">
            <div className="composer-header">
              <h2>Tạo bài viết mới</h2>
              <div className="mode-switch" role="tablist" aria-label="Chế độ biểu mẫu">
                <button
                  type="button"
                  role="tab"
                  aria-selected={formMode === "controlled"}
                  className={formMode === "controlled" ? "tab-btn active" : "tab-btn"}
                  onClick={() => setFormMode("controlled")}
                >
                  Controlled
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={formMode === "uncontrolled"}
                  className={formMode === "uncontrolled" ? "tab-btn active" : "tab-btn"}
                  onClick={() => setFormMode("uncontrolled")}
                >
                  Uncontrolled
                </button>
              </div>
            </div>

            {formMode === "controlled" ? (
              <PostForm onAddPost={handleAddPost} />
            ) : (
              <UncontrolledPostForm onAddPost={handleAddPost} />
            )}
          </aside>

          <div className="feed-column">
            {showFeed ? (
              <NewsFeed posts={posts} onLike={handleLike} />
            ) : (
              <div className="feed-hidden-box">
                <p>Bảng tin đang được ẩn (NewsFeed đã unmount).</p>
                <span>Mở Console (F12) để quan sát log cleanup, bấm &ldquo;Hiện bảng tin&rdquo; để mount lại.</span>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
export default App;
