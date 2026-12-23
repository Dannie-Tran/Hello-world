export const TOPICS = ["Học tập", "Công nghệ", "Chia sẻ"];

export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    time: "08:30",
    topic: "Học tập",
    content: "Hôm nay bắt đầu học React!",
    likes: 4,
    liked: false,
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    time: "09:15",
    topic: "Học tập",
    content:
      "Mình vừa tạo Component đầu tiên và tìm hiểu cách truyền dữ liệu từ cha xuống con qua Props. Khi tách nhỏ giao diện thành Header, PostCard, NewsFeed và Footer, mã nguồn trở nên gọn gàng, dễ đọc và dễ nâng cấp hơn rất nhiều ở các buổi thực hành tiếp theo.",
    likes: 7,
    liked: false,
  },
  {
    id: 3,
    author: "Lê Hoài Nam",
    time: "10:00",
    topic: "Công nghệ",
    content: "Props giúp tái sử dụng giao diện cực kỳ tiện lợi trong React.",
    likes: 2,
    liked: false,
  },
  {
    id: 4,
    author: "Phạm Thu Hà",
    time: "11:20",
    topic: "Công nghệ",
    content:
      "State thay đổi thì giao diện tự động cập nhật lại theo dữ liệu mới. Hôm nay mình học thêm Conditional Rendering với câu lệnh if trước return, toán tử ba ngôi (? :) và toán tử && để ẩn hiện biểu mẫu, thu gọn bài viết dài và lọc bài theo chủ đề rất linh hoạt.",
    likes: 9,
    liked: false,
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    time: "13:45",
    topic: "Chia sẻ",
    content: "Cùng xây dựng Letters Social Mini thật chỉn chu nhé mọi người!",
    likes: 3,
    liked: false,
  },
];
