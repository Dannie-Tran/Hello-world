import { useEffect, useState } from "react";
import Header from "./components/Header";
import PostForm from "./components/PostForm";
import UncontrolledPostForm from "./components/UncontrolledPostForm";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { TOPICS, initialPosts } from "./data/posts";
import { formatCurrentTime } from "./utils/postUtils";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formMode, setFormMode] = useState("controlled");
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [likedOnly, setLikedOnly] = useState(false);

  console.log("Render App");

  function handleLike(id) {
    setPosts((current) =>
      current.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.likes + (post.liked ? -1 : 1),
            }
          : post
      )
    );
  }

  function handleAddPost({ author, topic, content }) {
    const newPost = {
      id: Date.now(),
      author,
      time: formatCurrentTime(),
      topic,
      content,
      likes: 0,
      liked: false,
    };
    setPosts((prev) => [newPost, ...prev]);
  }

  function handleResetFilters() {
    setSelectedTopic("Tất cả");
    setLikedOnly(false);
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  const filteredPosts = posts.filter(
    (post) =>
      (selectedTopic === "Tất cả" || post.topic === selectedTopic) &&
      (!likedOnly || post.liked)
  );

  const hasActiveFilter = selectedTopic !== "Tất cả" || likedOnly;

  return (
    <div className="app-layout">
      <Header />
      <main className="page">
        <div className="toolbar">
          <div className="toolbar-actions">
            <button type="button" onClick={() => setShowForm((v) => !v)}>
              {showForm ? "Đóng biểu mẫu" : "Tạo bài viết"}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setShowFeed((prev) => !prev)}
            >
              {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
            </button>
          </div>
          <span className="student-name">TRẦN THANH ĐẠT</span>
        </div>

        {showForm && (
          <section className="composer-card" aria-label="Biểu mẫu đăng bài viết mới">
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
          </section>
        )}

        <section className="filter-bar" aria-label="Bộ lọc bài viết">
          <div className="filter-controls">
            <div className="topic-filter-group">
              <label htmlFor="topic-filter">Chủ đề:</label>
              <select
                id="topic-filter"
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
              >
                <option value="Tất cả">Tất cả</option>
                {TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>

            <label className="liked-filter">
              <input
                type="checkbox"
                checked={likedOnly}
                onChange={(e) => setLikedOnly(e.target.checked)}
              />
              Chỉ xem bài đã thích
            </label>
          </div>

          <div className="filter-meta">
            <span className="filter-counter">
              Đang hiển thị {filteredPosts.length}/{posts.length} bài viết
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                className="btn-reset-filter"
                onClick={handleResetFilters}
              >
                Xóa bộ lọc
              </button>
            )}
          </div>
        </section>

        {showFeed ? (
          <NewsFeed posts={filteredPosts} onLike={handleLike} />
        ) : (
          <div className="feed-hidden-box">
            <p>Bảng tin đang được ẩn (NewsFeed đã unmount).</p>
            <span>
              Mở Console (F12) để quan sát log cleanup, bấm &ldquo;Hiện bảng tin&rdquo; để mount lại.
            </span>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
