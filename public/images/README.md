# Hướng dẫn thay ảnh thật vào Portfolio THANHPHAT

1. **Ảnh giới thiệu (Hero Portrait — tỉ lệ 3:4 đẹp nhất):**
   - Bỏ ảnh vào thư mục này với tên ví dụ: `avatar.jpg` (đường dẫn `public/images/avatar.jpg`).
   - Mở `src/data/portfolioData.ts` và đổi dòng `avatarImage: ''` thành:
     ```ts
     avatarImage: './images/avatar.jpg',
     ```

2. **Ảnh chụp màn hình các sản phẩm (Projects — tỉ lệ 16:10 đẹp nhất):**
   - Bỏ ảnh vào `public/images/projects/` (ví dụ `parking-1.jpg`, `parking-2.jpg`, `gas.jpg`, `smartmeet.jpg`, `ngochien.jpg`, `birthday.jpg`).
   - Trong `src/data/portfolioData.ts`, thêm `image: './images/projects/...'` (và `secondaryImage` cho dự án `01` dạng 2 ảnh song song) vào từng mục trong mảng `PROJECTS`.

