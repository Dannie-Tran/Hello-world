const API_URL = "https://jsonplaceholder.typicode.com/posts";

const XMAS_TOPICS = ["Công nghệ", "Chia sẻ", "Học tập"];

export async function getPosts(signal) {
  const response = await fetch(API_URL + "?_limit=5", { signal });
  if (!response.ok) throw new Error("Không tải được bài viết");
  const data = await response.json();

  // Ánh xạ dữ liệu API về đúng cấu trúc PostCard cũ kèm màu sắc Giáng Sinh.
  return data.map((item, idx) => ({
    id: `api-${item.id}`,
    author: `Thành viên Noel ${item.userId}`,
    time: "Từ API",
    topic: XMAS_TOPICS[idx % XMAS_TOPICS.length],
    content: `🎄 [Lời nhắn Giáng Sinh #${item.id}] ${item.body}`,
    likes: 0,
    liked: false,
    comments: [],
  }));
}

export async function sendPost(post) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: post.topic,
      body: post.content,
      userId: 1,
    }),
  });
  if (!response.ok) throw new Error("Gửi bài viết thất bại");
  return response.json();
}
