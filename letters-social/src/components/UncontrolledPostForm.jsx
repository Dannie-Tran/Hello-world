import { useRef, useState } from "react";
import { TOPICS } from "../data/posts";
import {
  AUTHOR_MAX,
  AUTHOR_MIN,
  CONTENT_MAX,
  CONTENT_MIN,
  validatePost,
} from "../utils/postUtils";

function UncontrolledPostForm({ onAddPost }) {
  const authorRef = useRef(null);
  const topicRef = useRef(null);
  const contentRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState("");

  console.log("Render UncontrolledPostForm (useRef)");

  function handleSubmit(e) {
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

    onAddPost({
      author: result.cleanAuthor,
      topic: selectedTopic,
      content: result.cleanContent,
    });

    e.currentTarget.reset();
    setErrors({});
    setStatusMessage(
      result.wasSanitized
        ? "Đã chuẩn hóa dữ liệu (useRef) và đăng bài thành công!"
        : "Đã đăng bài viết bằng Uncontrolled Form (useRef)!"
    );
    authorRef.current?.focus();
  }

  function handleReset() {
    if (authorRef.current) authorRef.current.value = "";
    if (topicRef.current) topicRef.current.value = TOPICS[0];
    if (contentRef.current) contentRef.current.value = "";
    setErrors({});
    setStatusMessage("");
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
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
            placeholder="Nhập tên tác giả (đọc qua useRef)..."
            className={errors.author ? "input-error" : ""}
          />
          {errors.author && <p className="field-error">{errors.author}</p>}
        </div>

        <div className="form-group">
          <div className="label-row">
            <label htmlFor="uncontrolled-topic">Chủ đề</label>
          </div>
          <select id="uncontrolled-topic" ref={topicRef} defaultValue={TOPICS[0]}>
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
          placeholder="Nhập nội dung bài viết (thử gõ thẻ <b>HTML</b> để kiểm tra lọc)..."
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

export default UncontrolledPostForm;
