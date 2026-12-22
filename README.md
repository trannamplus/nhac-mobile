# Nhạc Mobile — bản iOS (Capacitor)

App nghe nhạc cho iPhone XS Max / iOS 18: nhạc trẻ, DJ, rap, lofi, bolero bằng trình phát YouTube chính thức, tìm kiếm, yêu thích, hẹn giờ tắt, đăng nhập bằng Google.

## Vì sao app tải từ trannam.cv?

`capacitor.config.json` đặt `server.url` là `https://trannam.cv/project/nhac-mobile/` để:

- Đăng nhập Google giữ đúng origin `trannam.cv` đã khai trong OAuth Client ID.
- Cập nhật giao diện/tính năng trên Bé Na là app nhận ngay, không phải build lại IPA.

Thư mục `www/` là bản sao app web tại thời điểm đóng gói, dùng làm nội dung dự phòng khi build.

## Build IPA bằng GitHub Actions

1. Đẩy code lên nhánh `main` của repo `trannamplus/nhac-mobile`, hoặc vào tab **Actions → Build unsigned IPA → Run workflow**.
2. Workflow chạy trên `macos-latest`: cài Node 20, `npm install`, thêm nền tảng iOS bằng Capacitor nếu chưa có, `cap sync`, build Release bằng Xcode với `CODE_SIGNING_ALLOWED=NO` và đóng gói `NhacMobile-unsigned.ipa`.
3. Build xong, mở lần chạy trong tab Actions và tải artifact **NhacMobile-unsigned-ipa**.

Lưu ý: repo private dùng phút GitHub Actions miễn phí có hạn, máy macOS tính hệ số cao hơn Linux, nên chỉ chạy build khi cần bản IPA mới.

## Cài lên iPhone bằng AltStore / SideStore

IPA này chưa ký nên không cài trực tiếp được. Cách cài:

1. Cài AltStore hoặc SideStore lên iPhone (cần máy tính chạy AltServer lần đầu, hoặc SideStore theo hướng dẫn của nó).
2. Mở AltStore/SideStore, chọn cài file `NhacMobile-unsigned.ipa`, đăng nhập Apple ID của anh để ký app.
3. Trên iPhone vào **Cài đặt → Cài đặt chung → VPN & Quản lý thiết bị** và tin cậy chứng chỉ nhà phát triển của Apple ID đó.
4. Mở app Nhạc Mobile, đăng nhập bằng Google như bản web.

Bản ký bằng Apple ID miễn phí **hết hạn sau 7 ngày**: mở lại AltStore/SideStore để gia hạn (refresh) trước khi hết hạn, dữ liệu yêu thích/lịch sử trên máy vẫn giữ.

## Giới hạn cần biết

- **Phát nền khi tắt màn hình**: YouTube giới hạn tính năng này cho YouTube Premium trong app chính thức. App này dùng trình phát YouTube chính thức, không lách phát nền; tắt màn hình nhạc sẽ dừng. Có nút giữ màn hình sáng khi nghe bằng tai nghe.
- **Đăng nhập Google**: dùng Google Identity Services với OAuth Client ID công khai trong `www/google-config.js`, origin `https://trannam.cv`. Không có Client Secret trong repo.
- App cần mạng và PC nhà đang chạy Bé Na để tải trang từ trannam.cv.
