/* ============================================================
   CHAPTER 24 – thiệp sinh nhật cho Trần Minh Đức
   Chỉ cần sửa file này.
   - Ảnh: điền ID ảnh Google Drive (thư mục chia sẻ "Bất kỳ ai có đường liên kết").
     ID nằm trong link https://drive.google.com/file/d/<ID>/view
     Hiện đang dùng ảnh minh họa cắt từ thiệp mẫu (assets/art/ph-*.webp) –
     thay bằng ID ảnh thật là xong.
   - Lưu bút: xem mục guestbook ở cuối file.
   ============================================================ */
window.LOVE = {
  name: "Trần Minh Đức",
  shortName: "Đức",
  birthDate: "2003-02-09",      // năm-tháng-ngày
  chapter: 24,
  from: "Nguyễn Thúy Hà",

  hero: {
    lead: "A New Chapter, A Lifetime With You",
    text: "Cảm ơn anh – Trần Minh Đức, đã luôn ở đây, là động lực, là bình yên, và là chương đẹp nhất trong hành trình của em.",
    note: "24 tuổi rồi... nhưng vẫn muốn cùng anh đi đến thật nhiều nơi",
    wishes: ["Khỏe mạnh hơn", "Hạnh phúc hơn", "Thành công hơn", "Bên nhau lâu hơn"]
  },

  journey: {
    quote: "Có những chặng đường, đi một mình sẽ nhanh hơn, nhưng đi cùng anh thì mới là hạnh phúc...",
    steps: [
      { title: "Lần đầu gặp nhau", date: "", photo: "assets/art/ph-j1.webp", icon: "coffee" },
      { title: "Chính thức bên nhau", date: "", photo: "assets/art/ph-j2.webp", icon: "hands" },
      { title: "Những kỷ niệm đẹp", date: "", photo: "assets/art/ph-j3.webp", icon: "flower" },
      { title: "Cùng nhau đi xa hơn", date: "", photo: "assets/art/ph-j4.webp", icon: "plane" }
    ]
  },

  my24: {
    lead: "Ở tuổi 24, anh là...",
    items: [
      "Một chàng trai mạnh mẽ và ấm áp",
      "Luôn nỗ lực và không ngừng cố gắng",
      "Có nhiều ước mơ và hoài bão",
      "Và đặc biệt... là người em yêu nhất"
    ],
    proud: "Em thật tự hào về anh!"
  },

  thanks:
    "Cảm ơn anh, vì luôn là chính mình, vì mang đến cho em những điều tốt đẹp nhất, vì luôn yêu thương, quan tâm và đồng hành cùng em trong mọi hành trình. Cảm ơn anh, vì đã xuất hiện trong cuộc đời em.",

  wishFor: {
    lead: "Những mong ước cho chặng đường tiếp theo...",
    items: [
      "Cùng nhau đi du lịch khắp nơi",
      "Cùng nhau trưởng thành và thành công",
      "Cùng nhau xây dựng một tổ ấm nhỏ",
      "Và mãi mãi bên nhau"
    ]
  },

  letter: [
    "24 tuổi, mong anh vẫn luôn là chính mình, vẫn nhiệt huyết với những điều anh yêu thích.",
    "Và mong rằng trong những chương mới của cuộc đời, em vẫn sẽ là người được đồng hành cùng anh.",
    "Chúc anh tuổi 24 thật rực rỡ, thật hạnh phúc và luôn bình an nhé!"
  ],

  // Ảnh (ID Google Drive)
  photos: {
    hero: "assets/art/ph-hero.webp",
    my24: "assets/art/ph-my24.webp",
    thank: "assets/art/ph-thank.webp",
    wish: "assets/art/ph-wish.webp"
  },
  // Ảnh trong Gallery – 6 ảnh đầu hiện ngoài trang, bấm "Xem thêm" xem tất cả
  gallery: [
    { id: "assets/art/ph-g1.webp", caption: "Hoàng hôn của chúng mình" },
    { id: "assets/art/ph-g2.webp", caption: "Hoa anh tặng" },
    { id: "assets/art/ph-g3.webp", caption: "Thành phố về đêm" },
    { id: "assets/art/ph-g4.webp", caption: "Bạn gấu nhỏ" },
    { id: "assets/art/ph-g5.webp", caption: "Hai cái bóng" },
    { id: "assets/art/ph-g6.webp", caption: "Bánh sinh nhật" }
  ],

  // Nhạc nền: MV chính thức "The Nights" – Avicii trên YouTube
  music: { youtube: "UtF6Jej8yb4", title: "The Nights – Avicii" },

  // Lưu bút: nối với Google Form + Google Sheet để ai cũng thấy lời nhắn.
  // Chưa điền → lời nhắn chỉ lưu trên máy người viết.
  guestbook: {
    formAction: "https://docs.google.com/forms/d/e/1FAIpQLSeteuxa8Pq_DkEv93M_Ru01_s2ovTVIgoJOL4xXzAyr9ZlkwQ/formResponse",
    nameField: "entry.928900369",     // câu hỏi "Tên"
    messageField: "entry.404403737",  // câu hỏi "Lời nhắn"
    sheetCsv: "https://docs.google.com/spreadsheets/d/1QzJAVkArFd_FR2RNOqlWoymWnx1CW5VBTZloB6HIoaU/gviz/tq?tqx=out:csv",
    seed: [
      { name: "Hà (em)", message: "Chúc anh tuổi 24 thật nhiều sức khỏe, hạnh phúc và thành công! Em luôn ở đây ♡" }
    ]
  }
};
