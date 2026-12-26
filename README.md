# Trang Sách — PWA GitHub Pages (bản gọn)

## Đăng lên GitHub

1. Giải nén ZIP. Tất cả tệp nằm ngang hàng, không có thư mục con.
2. Trên GitHub, tạo repository (ví dụ trang-sach). Chọn Add file → Upload files.
3. Chọn toàn bộ các tệp vừa giải nén rồi tải lên thư mục gốc của repository. Nếu hệ thống ẩn tệp .nojekyll, trên Mac nhấn Command + Shift + dấu chấm để hiện tệp ẩn. Không tải cả tệp ZIP lên.
4. Commit changes. Vào Settings → Pages → Deploy from a branch → main → /(root) → Save.
5. Mở địa chỉ GitHub Pages khi triển khai xong.

Nếu cập nhật repository cũ: sao lưu dữ liệu trước rồi ghi đè các tệp cùng tên. Các thư mục covers và pdfjs cũ không còn được bản gọn sử dụng; có thể giữ lại hoặc xóa sau khi kiểm tra bản mới.

## Cài PWA và dùng offline

- iPhone/iPad: Safari → Chia sẻ → Thêm vào màn hình chính.
- Chrome/Edge: nút Cài ứng dụng hoặc menu trình duyệt.
- Đợi ứng dụng báo Sẵn sàng ngoại tuyến. Một số giọng đọc của thiết bị cần mạng.

Bản này giữ giao diện và các chức năng của ứng dụng trước: EPUB/TXT/PDF, ảnh bìa gốc, kệ sách, ghi chú, sao lưu, nghe sách, bộ đếm, lật trang/cuộn dọc EPUB/TXT. PDF dùng trình xem PDF riêng. Mã giao diện, CSS và ảnh bìa mẫu nằm trong index.html. Các tệp pdf-* là thư viện xử lý ảnh bìa PDF và tài nguyên của nó; giữ tất cả tệp đi kèm. Giấy phép nằm trong LICENSE-PDFJS.txt.

## Dữ liệu sách

Sách đã nhập và ghi chú lưu trên trình duyệt. Nếu đổi địa chỉ website, dùng Sao lưu & khôi phục trên trang cũ, rồi khôi phục tệp đó trên trang GitHub. Không tải sách cá nhân hoặc bản sao lưu lên repository công khai. ZIP chỉ chứa mã ứng dụng và hình ảnh minh họa; không chứa dữ liệu người dùng.

Khi sửa mã sau này, đổi phiên bản CACHE trong sw.js để cập nhật chế độ ngoại tuyến.
