import { useRef, useState } from "react";
import { sanitizeText } from "../utils/postUtils";

function Footer() {
  const feedbackRef = useRef(null);
  const [feedbackNotice, setFeedbackNotice] = useState("");
  const [feedbackError, setFeedbackError] = useState("");

  function handleFeedbackSubmit(e) {
    e.preventDefault();
    const cleaned = sanitizeText(feedbackRef.current?.value ?? "");

    if (!cleaned) {
      setFeedbackError("Vui lòng nhập nội dung góp ý trước khi gửi.");
      setFeedbackNotice("");
      return;
    }

    setFeedbackError("");
    setFeedbackNotice(`Cảm ơn góp ý của bạn: "${cleaned}"`);
    e.currentTarget.reset();
  }

  return (
    <footer className="footer">
      <div className="footer-inner">
        <form className="footer-feedback" onSubmit={handleFeedbackSubmit} noValidate>
          <label htmlFor="footer-feedback-input">Góp ý nhanh:</label>
          <input
            id="footer-feedback-input"
            type="text"
            ref={feedbackRef}
            placeholder="Nhập góp ý cho Letters Social Mini..."
          />
          <button type="submit">Gửi góp ý</button>
        </form>
        {feedbackError && <p className="field-error footer-msg">{feedbackError}</p>}
        {feedbackNotice && <p className="form-success footer-msg">{feedbackNotice}</p>}
        <p className="footer-copy">© 2026 | Letters Social Mini — TRẦN THANH ĐẠT</p>
      </div>
    </footer>
  );
}

export default Footer;
