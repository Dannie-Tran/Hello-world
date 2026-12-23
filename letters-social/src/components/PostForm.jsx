import { useState } from "react";
import { TOPICS } from "../data/posts";
import {
  AUTHOR_MAX,
  AUTHOR_MIN,
  CONTENT_MAX,
  CONTENT_MIN,
  validatePost,
} from "../utils/postUtils";

function PostForm({ onAddPost }) {
  const [author, setAuthor] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [content, setContent] = useState("");
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState("");

  console.log("Render PostForm (Controlled)");

  function handleAuthorChange(e) {
    const nextValue = e.target.value;
    setAuthor(nextValue);
    setStatusMessage("");
    if (errors.author) {
      const result = validatePost({ author: nextValue, content });
      setErrors((prev) => ({ ...prev, author: result.errors.author }));
    }
  }

  function handleContentChange(e) {
    const nextValue = e.target.value;
    setContent(nextValue);
    setStatusMessage("");
    if (errors.content) {
      const result = validatePost({ author, content: nextValue });
      setErrors((prev) => ({ ...prev, content: result.errors.content }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const result = validatePost({ author, content });

    if (!result.isValid) {
      setErrors(result.errors);
      setStatusMessage("");
      return;
    }

    onAddPost({
      author: result.cleanAuthor,
      topic,
      content: result.cleanContent,
    });

    setAuthor("");
    setTopic(TOPICS[0]);
    setContent("");
    setErrors({});
    setStatusMessage(
      result.wasSanitized
        ? "Đã chuẩn hóa dữ liệu (lọc HTML/khoảng trắng thừa) và đăng bài thành công!"
        : "Đã đăng bài viết mới lên bảng tin!"
    );
  }

  function handleReset() {
    setAuthor("");
    setTopic(TOPICS[0]);
    setContent("");
    setErrors({});
    setStatusMessage("");
  }

  const authorLen = author.trim().length;
  const contentLen = content.trim().length;

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <p className="mode-note">
        <strong>Controlled (useState):</strong> React quản lý trực tiếp <code>value</code> và cập nhật qua <code>onChange</code>, theo dõi độ dài theo thời gian thực.
      </p>

      <div className="form-row-two">
        <div className="form-group">
          <div className="label-row">
            <label htmlFor="controlled-author">Tên tác giả</label>
            <span className={authorLen > AUTHOR_MAX ? "char-count over" : "char-count"}>
              {authorLen}/{AUTHOR_MAX}
            </span>
          </div>
          <input
            id="controlled-author"
            type="text"
            value={author}
            onChange={handleAuthorChange}
            placeholder={`VD: Trần Thanh Đạt (${AUTHOR_MIN}-${AUTHOR_MAX} ký tự)`}
            className={errors.author ? "input-error" : ""}
          />
          {errors.author && <p className="field-error">{errors.author}</p>}
        </div>

        <div className="form-group">
          <div className="label-row">
            <label htmlFor="controlled-topic">Chủ đề</label>
          </div>
          <select
            id="controlled-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            {TOPICS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <div className="label-row">
          <label htmlFor="controlled-content">Nội dung bài viết</label>
          <span className={contentLen > CONTENT_MAX ? "char-count over" : "char-count"}>
            {contentLen}/{CONTENT_MAX}
          </span>
        </div>
        <textarea
          id="controlled-content"
          rows={3}
          value={content}
          onChange={handleContentChange}
          placeholder={`Chia sẻ cảm nghĩ của bạn (${CONTENT_MIN}-${CONTENT_MAX} ký tự, bài > 120 ký tự sẽ có nút Xem thêm)...`}
          className={errors.content ? "input-error" : ""}
        />
        {errors.content && <p className="field-error">{errors.content}</p>}
      </div>

      <div className="form-actions">
        <button type="submit">Đăng bài viết</button>
        <button type="button" className="btn-secondary" onClick={handleReset}>
          Xóa nhập
        </button>
      </div>

      {statusMessage && <p className="form-success">{statusMessage}</p>}
    </form>
  );
}

export default PostForm;
