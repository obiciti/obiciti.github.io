# Khung Web Portfolio — Nhập môn Công nghệ số (HUS)

Khung website tĩnh chuẩn **HTML5 + CSS3 + Vanilla JS** (không cần cài đặt môi trường), thiết kế theo phong cách **Editorial Minimal** với tông màu `#713B4B`, `#A65F70`, `#DDAEAD`, `#F7EEE5`, họa tiết undertone dots, mesh gradient nhẹ và bộ font Serif tiếng Việt thanh nhã (`Cormorant Garamond`, `Lora`, `Be Vietnam Pro`).

---

## 1. Cấu trúc thư mục dự án

```text
Portfolio/
├── index.html                  # Trang 1: Giới thiệu bản thân, mục tiêu học tập & mục tiêu Portfolio
├── projects.html               # Trang 2: Tổng hợp 6 dự án / bài tập thành phần
├── reflection.html             # Trang 3: Tổng kết trải nghiệm, kỹ năng, điểm tâm đắc & thách thức
├── projects/                   # 6 trang chi tiết được "đo ni đóng giày" cho đặc thù từng bài
│   ├── bai-1.html              # Bài 1 (Mục 1.4): Cây thư mục tối ưu & Quy tắc đặt tên tệp
│   ├── bai-2.html              # Bài 2 (Mục 2.4): Toán tử tìm kiếm nâng cao & Bảng đánh giá nguồn tin
│   ├── bai-3.html              # Bài 3 (Mục 3.4): So sánh Prompt ban đầu vs Prompt cải tiến
│   ├── bai-4.html              # Bài 4 (Mục 4.4): Minh chứng công cụ hợp tác trực tuyến nhóm
│   ├── bai-5.html              # Bài 5 (Mục 5.4): Khung trưng bày sản phẩm sáng tạo nội dung số + AI
│   └── bai-6.html              # Bài 6 (Mục 6.4): Bộ nguyên tắc sử dụng AI có trách nhiệm & trích dẫn
└── assets/
    ├── css/
    │   ├── variables.css       # Biến màu sắc, gradient, font chữ
    │   ├── base.css            # Reset, typography, họa tiết undertone dots nền
    │   ├── layout.css          # Header, điều hướng, breadcrumb, footer, button
    │   └── components.css      # Khung giữ chỗ ảnh (.media-slot), bảng biểu, thẻ bài tập, lightbox
    ├── js/
    │   └── main.js             # Menu mobile, hiệu ứng cuộn, nút Sao chép, Lightbox phóng to ảnh
    ├── images/                 # Đặt ảnh chân dung và ảnh chụp màn hình minh chứng của bạn vào đây
    │   └── placeholder-sample.svg
    └── docs/                   # Đặt các file PDF báo cáo đính kèm của bạn vào đây
```

---

## 2. Cách chèn nội dung & hình ảnh thật của bạn

1. **Xem ngay trên trình duyệt**: Nhấp đúp trực tiếp vào file `index.html` để mở bằng Chrome/Edge/Safari.
2. **Thay nội dung chữ**:
   - Tìm các cụm trong ngoặc vuông `[...]` và các đoạn `Lorem ipsum...` để thay bằng thông tin thật của bạn.
   - Sau khi điền xong nội dung thật, bạn có thể xóa các dòng `<span class="placeholder-note">[...]</span>` để trang sạch sẽ tuyệt đối.
3. **Chèn ảnh minh họa vào các ô giữ chỗ (`.media-slot`)**:
   - Copy ảnh của bạn vào thư mục `assets/images/` (ví dụ `bai1-folder.png`).
   - Trong mỗi khung `<div class="media-slot ...">`, đã có sẵn một dòng `<img>` được comment sẵn:
     ```html
     <div class="media-slot media-slot--wide">
       <img src="../assets/images/bai1-folder.png" alt="Cấu trúc thư mục thực tế" class="slot-image" />
     </div>
     ```
   - Chỉ cần bỏ dấu comment `<!-- ... -->` ở thẻ `<img>` (và có thể xóa 3 dòng icon/label/hint bên dưới nó). Khi click vào ảnh trên web, **Lightbox phóng to** sẽ tự động hoạt động!
4. **Đính kèm file PDF hoặc Link ngoài**:
   - Đặt file PDF vào `assets/docs/` rồi gắn đường dẫn vào thẻ `<a href="../assets/docs/ten-file.pdf" target="_blank" class="attachment-item">`.

---

## 3. Đưa website lên mạng miễn phí (Deploy lấy link nộp bài)

- **Cách nhanh nhất (30 giây)**: Truy cập Netlify Drop hoặc GitHub Pages, kéo thả toàn bộ thư mục `Portfolio` lên để nhận ngay đường link website cá nhân công khai.
