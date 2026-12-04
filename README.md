# Phần mềm đào tạo Affiliate Vũ Gia

## Chạy phần mềm

Cần Node.js 20 trở lên. Chạy `node server.mjs` rồi mở http://localhost:3000 để sử dụng phần mềm và tạo landing page. Bản tĩnh cũng dùng được trình tạo landing page. Nhập thông tin sản phẩm và link mua hàng HTTPS, kiểm tra bản xem trước rồi tải `landing-page.html` lên hosting.

## Kết nối tài khoản

1. Sao chép `.env.example` thành `.env`. Điền địa chỉ HTTPS công khai của phần mềm vào `APP_ORIGIN` và cấu hình reverse proxy HTTPS chuyển tiếp tới máy chủ Node.js.
2. Trong TikTok Developer Portal, cấu hình Login Kit cho Web và quyền `user.info.basic`. Đăng ký callback `https://<tên-miền>/auth/tiktok/callback` và điền client key, secret vào `.env`.
3. Trong Meta for Developers, cấu hình Facebook Login, quyền `pages_show_list` và callback `https://<tên-miền>/auth/facebook/callback`. Điền App ID và App Secret vào `.env`. Dùng tài khoản có vai trò trong ứng dụng để thử nghiệm hoặc hoàn tất xét duyệt quyền của nền tảng cho người dùng bên ngoài.
4. Chạy `node --env-file=.env server.mjs`. Vào tab **Kết nối tài khoản** để cấp quyền.

TikTok Login Kit lấy tên hồ sơ TikTok và giao diện có nút mở TikTok Studio. Facebook Login lấy hồ sơ Facebook và danh sách Fanpage được cấp quyền. Hồ sơ được giữ trong phiên máy chủ tối đa 8 giờ. Khởi động lại máy chủ sẽ yêu cầu kết nối lại. Token chỉ dùng trong quá trình lấy hồ sơ và danh sách trang. Nút ngắt kết nối xóa hồ sơ khỏi phiên phần mềm.
