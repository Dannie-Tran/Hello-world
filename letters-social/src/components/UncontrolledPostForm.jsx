import { useRef, useState } from "react";
import { TOPICS } from "../data/posts";
import {
  AUTHOR_MAX,
  AUTHOR_MIN,
  CONTENT_MAX,
  CONTENT_MIN,
  validatePost,
} from "../utils/postUtils";

function UncontrolledPostForm({ onAddPost, sending = false }) {
  const formRef = useRef(null);
  const authorRef = useRef(null);
  const topicRef = useRef(null);
  const contentRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState("");

  console.log("Render UncontrolledPostForm (useRef)");

  async function handleSubmit(e) {
    e.preventDefault();
    const rawAuthor = authorRef.current?.value ?? "";
    const selectedTopic = topicRef.current?.value ?? TOPICS[0];
    const rawContent = contentRef.current?.value ?? "";
    const result = validatePost({ author: rawAuthor, content: rawContent });

    if (!result.isValid) {
      setErrors(result.errors);
      setStatusMessage("");
      return;
    }

    setErrors({});
    // Chỉ reset Form sau khi gửi POST thành công; nếu lỗi giữ nguyên nội dung để thử lại
    const success = await onAddPost({
      author: result.cleanAuthor,
      topic: selectedTopic,
      content: result.cleanContent,
    });

    if (success) {
      formRef.current?.reset();
      setStatusMessage(
        result.wasSanitized
          ? "Đã chuẩn hóa dữ liệu (useRef) và gửi bài thành công!"
          : "Đã gửi bài viết bằng Uncontrolled Form (useRef)!"
      );
      authorRef.current?.focus();
    }
  }

  function handleReset() {
    formRef.current?.reset();
    setErrors({});
    setStatusMessage("");
  }

  return (
    <form ref={formRef} className="post-form" onSubmit={handleSubmit} noValidate>
      <p className="mode-note">
        <strong>Uncontrolled (useRef):</strong> DOM giữ giá trị input; không re-render khi đang gõ, chỉ đọc <code>ref.current.value</code> lúc bấm đăng.
      </p>

      <div className="form-row-two">
        <div className="form-group">
          <div className="label-row">
            <label htmlFor="uncontrolled-author">Tên tác giả</label>
            <span className="char-count">
              {AUTHOR_MIN}–{AUTHOR_MAX} ký tự
            </span>
          </div>
          <input
            id="uncontrolled-author"
            type="text"
            ref={authorRef}
            defaultValue=""
            disabled={sending}
            placeholder="Nhập tên tác giả (đọc qua useRef)..."
            className={errors.author ? "input-error" : ""}
          />
          {errors.author && <p className="field-error">{errors.author}</p>}
        </div>

        <div className="form-group">
          <div className="label-row">
            <label htmlFor="uncontrolled-topic">Chủ đề</label>
          </div>
          <select
            id="uncontrolled-topic"
            ref={topicRef}
            defaultValue={TOPICS[0]}
            disabled={sending}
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
          <label htmlFor="uncontrolled-content">Nội dung bài viết</label>
          <span className="char-count">
            {CONTENT_MIN}–{CONTENT_MAX} ký tự
          </span>
        </div>
        <textarea
          id="uncontrolled-content"
          rows={3}
          ref={contentRef}
          defaultValue=""
          disabled={sending}
          placeholder="Nhập nội dung bài viết (thử gõ thẻ <b>HTML</b> để kiểm tra lọc)..."
          className={errors.content ? "input-error" : ""}
        />
        {errors.content && <p className="field-error">{errors.content}</p>}
      </div>

      <div className="form-actions">
        <button type="submit" disabled={sending}>
          {sending ? "Đang gửi..." : "Đăng bài viết"}
        </button>
        <button
          type="button"
          className="btn-secondary"
          disabled={sending}
          onClick={handleReset}
        >
          Xóa nhập
        </button>
      </div>

      {statusMessage && <p className="form-success">{statusMessage}</p>}
    </form>
  );
}

export default UncontrolledPostForm;
