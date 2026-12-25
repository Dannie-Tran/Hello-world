import { useEffect, useState } from "react";
import Header from "./components/Header";
import PostForm from "./components/PostForm";
import UncontrolledPostForm from "./components/UncontrolledPostForm";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import Snowfall from "./components/Snowfall";
import { TOPICS, initialPosts } from "./data/posts";
import { getPosts, sendPost } from "./services/postService";
import { formatCurrentTime } from "./utils/postUtils";

function mergeApiPosts(currentPosts, apiPosts) {
  const existingIds = new Set(currentPosts.map((post) => post.id));
  const uniqueApiPosts = apiPosts.filter((post) => !existingIds.has(post.id));
  return [...currentPosts, ...uniqueApiPosts];
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem("letters-social-theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
  return "dark";
}

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formMode, setFormMode] = useState("controlled");
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [likedOnly, setLikedOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [reloading, setReloading] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [theme, setTheme] = useState(getInitialTheme);
  const [snowEnabled, setSnowEnabled] = useState(true);

  console.log("Render App");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("letters-social-theme", theme);
    } catch {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }
  }, [theme]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      try {
        setLoading(true);
        setError("");
        const apiPosts = await getPosts(controller.signal);
        setPosts((current) => mergeApiPosts(current, apiPosts));
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadPosts();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    document.title = `Letters Social Mini - ${posts.length} bài viết`;
  }, [posts.length]);

  function handleToggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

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

  async function handleReloadApi() {
    try {
      setReloading(true);
      setError("");
      const apiPosts = await getPosts();
      setPosts((current) => mergeApiPosts(current, apiPosts));
    } catch (err) {
      setError(err.message);
    } finally {
      setReloading(false);
    }
  }

  async function handleAddPost(newPost) {
    try {
      setSending(true);
      setSendError("");
      await sendPost(newPost);
      const localPost = {
        id: `local-${Date.now()}`,
        time: formatCurrentTime(),
        ...newPost,
        likes: 0,
        liked: false,
        comments: [],
      };
      setPosts((current) => [localPost, ...current]);
      setShowForm(false);
      setShowFeed(true);
      setSelectedTopic("Tất cả");
      setLikedOnly(false);
      return true;
    } catch (err) {
      setSendError(err.message);
      return false;
    } finally {
      setSending(false);
    }
  }

  function handleResetFilters() {
    setSelectedTopic("Tất cả");
    setLikedOnly(false);
  }

  const filteredPosts = posts.filter(
    (post) =>
      (selectedTopic === "Tất cả" || post.topic === selectedTopic) &&
      (!likedOnly || post.liked)
  );

  const hasActiveFilter = selectedTopic !== "Tất cả" || likedOnly;
  const apiPostCount = posts.filter((post) =>
    String(post.id).startsWith("api-")
  ).length;
  const localPostCount = posts.length - apiPostCount;

  return (
    <div className="app-layout" data-theme={theme}>
      <Snowfall enabled={snowEnabled} />
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        snowEnabled={snowEnabled}
        onToggleSnow={() => setSnowEnabled((v) => !v)}
      />

      <main className="page">
        <div className="toolbar">
          <div className="toolbar-actions">
            <button
              type="button"
              onClick={() => {
                setSendError("");
                setShowForm((v) => !v);
              }}
            >
              {showForm ? "✕ Đóng biểu mẫu" : "🎄 Tạo bài viết"}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setShowFeed((prev) => !prev)}
            >
              {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
            </button>
            <button
              type="button"
              className="btn-outline"
              disabled={loading || reloading}
              onClick={handleReloadApi}
            >
              {reloading ? "Đang tải lại..." : "Tải lại từ API"}
            </button>
          </div>
          <span className="student-name">🎅 TRẦN THANH ĐẠT</span>
        </div>

        {showForm && (
          <section className="composer-card" aria-label="Biểu mẫu đăng bài viết mới">
            <div className="composer-header">
              <h2>🎁 Tạo bài viết Giáng Sinh</h2>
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

            {sending && (
              <p className="api-status" role="status">
                Đang gửi bài viết...
              </p>
            )}
            {sendError && (
              <p className="api-error" role="alert">
                {sendError}
              </p>
            )}

            {formMode === "controlled" ? (
              <PostForm onAddPost={handleAddPost} sending={sending} />
            ) : (
              <UncontrolledPostForm onAddPost={handleAddPost} sending={sending} />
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

          <div className="source-summary">
            {localPostCount > 0 && (
              <span className="source-chip chip-local">
                Bài cục bộ: {localPostCount}
              </span>
            )}
            {apiPostCount > 0 ? (
              <span className="source-chip chip-api">
                Bài từ API: {apiPostCount}
              </span>
            ) : (
              !loading && (
                <span className="source-chip chip-muted">
                  Chưa có bài từ API
                </span>
              )
            )}
          </div>
        </section>

        {(loading || reloading) && (
          <p className="api-status" role="status">
            {reloading
              ? "❄️ Đang tải lại bài viết từ API..."
              : "❄️ Đang tải bài viết từ API..."}
          </p>
        )}

        {error && (
          <p className="api-error" role="alert">
            {error}. Đang dùng dữ liệu mẫu.
          </p>
        )}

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
