export const AUTHOR_MIN = 2;
export const AUTHOR_MAX = 40;
export const CONTENT_MIN = 5;
export const CONTENT_MAX = 280;

/**
 * Khử trùng & chuẩn hóa dữ liệu chuỗi:
 * - Loại bỏ thẻ <script>/<style> cùng nội dung bên trong
 * - Lọc bỏ mọi thẻ HTML thô
 * - Gộp nhiều khoảng trắng liên tiếp thành 1 dấu cách và xóa khoảng trắng 2 đầu
 */
export function sanitizeText(value) {
  return String(value ?? "")
    .replace(/<\s*(script|style)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\/?[^>]+(>|$)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Xác thực dữ liệu biểu mẫu sau khi chuẩn hóa.
 */
export function validatePost({ author, content }) {
  const cleanAuthor = sanitizeText(author);
  const cleanContent = sanitizeText(content);
  const errors = {};

  if (!cleanAuthor) {
    errors.author = "Vui lòng nhập tên tác giả.";
  } else if (cleanAuthor.length < AUTHOR_MIN) {
    errors.author = `Tên tác giả cần ít nhất ${AUTHOR_MIN} ký tự.`;
  } else if (cleanAuthor.length > AUTHOR_MAX) {
    errors.author = `Tên tác giả tối đa ${AUTHOR_MAX} ký tự.`;
  }

  if (!cleanContent) {
    errors.content = "Vui lòng nhập nội dung bài viết.";
  } else if (cleanContent.length < CONTENT_MIN) {
    errors.content = `Nội dung cần ít nhất ${CONTENT_MIN} ký tự.`;
  } else if (cleanContent.length > CONTENT_MAX) {
    errors.content = `Nội dung tối đa ${CONTENT_MAX} ký tự.`;
  }

  const wasSanitized =
    cleanAuthor !== String(author ?? "") ||
    cleanContent !== String(content ?? "");

  return {
    cleanAuthor,
    cleanContent,
    errors,
    isValid: Object.keys(errors).length === 0,
    wasSanitized,
  };
}

export function formatCurrentTime() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}
