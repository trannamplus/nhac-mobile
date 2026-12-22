# Nhạc Mobile 🎧

App nghe nhạc / xem video cho iPhone (và mọi điện thoại): nhạc trẻ, DJ remix,
rap, lofi, bolero, acoustic, EDM, top hits — tìm bài, trộn bài, lặp danh sách,
yêu thích, lịch sử nghe, hẹn giờ tắt, điều khiển bằng tai nghe.

Đây là **PWA** (web app cài lên màn hình chính như app thật), không phải app
iOS gốc. Lý do nói thẳng ở mục dưới.

## Dùng được gì

- 8 thể loại lọc danh sách có sẵn gồm Nhạc trẻ, DJ, Rap, Lofi, Bolero,
  Acoustic, EDM và Top Hits.
- Gõ tên bài, ca sĩ hoặc thể loại để lọc thư viện, hoặc dán link YouTube.
- Trình phát YouTube chính thức (youtube-nocookie) hiện rõ trên màn hình:
  xem video, nghe nhạc, nút phát/dừng to, bài trước/tiếp, thanh tua,
  âm lượng, trộn bài, lặp danh sách, tốc độ phát 0.75×–1.5×.
- 🤍 Yêu thích: lưu bài đang nghe, lần sau bấm là phát ngay.
- 🕘 Nghe gần đây lưu tối đa 30 bài và cho phép tìm lại từ khóa cũ.
- Đăng nhập bằng Google để dùng thư viện riêng trên máy, hoặc nghe ở chế độ khách.
- 🌙 Hẹn giờ tắt 15/30/60 phút.
- 💡 Giữ màn hình sáng (Wake Lock): nghe liên tục bằng tai nghe mà màn hình
  không tự tắt.
- 🎧 Điều khiển bằng tai nghe khi app đang hiển thị và trình duyệt hỗ trợ.
- Cài lên màn hình chính iPhone, mở toàn màn hình như app.

## Giới hạn phải biết trước (quan trọng)

1. **Tắt màn hình nhạc sẽ dừng.** Phát nền khi tắt màn hình là tính năng của
   **YouTube Premium** trong app YouTube chính thức. App này dùng trình phát
   YouTube chính thức hiển thị trên màn hình; trích xuất âm thanh hay phát
   nền lậu ngoài trình phát chính thức là vi phạm điều khoản YouTube nên
   không làm. Cách nghe liên tục: bật **"Giữ màn hình sáng"** trong app rồi
   đeo tai nghe, hoặc dùng app YouTube + Premium nếu muốn tắt hẳn màn hình.
2. **Bản PWA cài qua Safari**, không cần IPA hay tài khoản nhà phát triển.
3. Một số video chủ kênh không cho phát nhúng sẽ báo lỗi — bấm ⏭ qua bài
   tiếp theo.
4. Cần mạng để phát nhạc (video phát trực tiếp từ YouTube, không tải về máy).

## Bật đăng nhập Google cho trannam.cv

Khi chưa cấu hình, bấm **Đăng nhập bằng Google** để xem hướng dẫn ngay trong
app. Các tính năng nghe nhạc vẫn hoạt động ở chế độ khách.

1. Mở [Google Cloud Console](https://console.cloud.google.com/auth/overview),
   tạo hoặc chọn dự án. Vào **Google Auth Platform → Get started** nếu đây là
   lần đầu thiết lập. Điền tên **Nhạc Mobile**, email hỗ trợ và email liên hệ.
2. Chọn **Audience → External** để dùng Gmail cá nhân. Trong **Branding**,
   thêm `trannam.cv` vào **Authorized domains** và lưu. Nếu dự án ở chế độ
   **Testing**, thêm Gmail dùng thử tại **Audience → Test users → Add users**.
   Chỉ cần thông tin đăng nhập cơ bản, không yêu cầu quyền đọc Gmail.
3. Vào [Clients](https://console.cloud.google.com/auth/clients) → **Create client**
   → **Web application**. Đặt tên cho ứng dụng web. Thêm `https://trannam.cv`
   vào **Authorized JavaScript origins**. Nếu dùng cả www, thêm riêng
   `https://www.trannam.cv`. Đừng thêm đường dẫn hoặc dấu `/` cuối.
   Để trống **Authorized redirect URIs** vì app nhận kết quả qua cửa sổ bật lên.
4. Nhấn **Create**, sao chép **Client ID** kết thúc bằng `.apps.googleusercontent.com`
   vào giữa hai dấu nháy của `window.GOOGLE_CLIENT_ID = "";` trong
   [google-config.js](./google-config.js) cạnh `index.html`. Tệp này công khai.
   Tuyệt đối không dán Client Secret, mật khẩu hoặc khóa API.
5. Đưa cả 7 tệp web đã cấu hình lên hosting HTTPS. Nếu website đã chạy bản
   mới nhất, chỉ cần cập nhật `google-config.js`. Mở lại trang, bấm **Đăng nhập
   bằng Google**, chọn tài khoản và kiểm tra tên cùng ảnh đại diện. Nếu gặp lỗi,
   đối chiếu địa chỉ trang với origin đã khai báo và cho phép cửa sổ bật lên.

App dùng [Google Identity Services](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid).
Phiên đăng nhập kết thúc khi đăng xuất hoặc tải lại trang. Đăng xuất chỉ
đưa app về chế độ khách. Đăng nhập lại trên cùng trình duyệt và tên miền
để xem thư viện của tài khoản. Dữ liệu khách cũ vẫn ở chế độ khách.
Yêu thích và lịch sử nằm trong `localStorage`, không đồng bộ qua Google,
không được mã hóa và có thể mất nếu xóa dữ liệu trang web. Đây là hồ sơ
cục bộ, không dùng để phân quyền máy chủ. App không lưu mật khẩu hay ID token.

## Cài trên iPhone XS Max chạy iOS 18

Nếu bản đã thử có đường dẫn **HTTPS** mở được trên iPhone, dùng luôn đường
dẫn đó. Nếu chưa có, giải nén `nhac-mobile-pwa.zip` và đưa cả 7 tệp lên cùng
một thư mục trên máy chủ web tĩnh có HTTPS. Giữ `index.html` ở đầu thư mục.
Mở đường dẫn web của thư mục, không mở tệp ZIP hoặc `index.html` trong Tệp.

1. Mở đường dẫn HTTPS bằng **Safari** trên iPhone.
2. Chạm **Chia sẻ** (hình vuông có mũi tên lên), cuộn xuống và chọn
   **Thêm vào MH chính** (Thêm vào Màn hình chính).
3. Giữ tên **Nhạc Mobile** rồi chạm **Thêm**.
4. Chạm biểu tượng **Nhạc Mobile** trên Màn hình chính và chọn bài để phát.

Trên máy tính, mở cùng đường dẫn hoặc chọn dự án `nhac-mobile` → **Xem trước**
trong Bé Na. Địa chỉ `localhost` của máy tính chỉ dùng trên chính máy đó.

## Kiểm tra nhanh trên iPhone

1. Mở app, chọn **DJ** rồi chạm một bài. Nếu cần, chạm nút phát trong video.
2. Bấm ⏭ qua bài, 🔀 trộn bài, kéo thanh tua.
3. Bấm 🤍 Yêu thích → bài xuất hiện ở mục Yêu thích, bấm vào phát lại.
4. Bật 💡 Giữ màn hình sáng → màn hình không tự tắt khi nghe.
5. Thử nút dừng/qua bài trên tai nghe.
6. Tìm thử một bài theo tên trong ô tìm kiếm.
7. Khi đã cấu hình Google, đăng nhập, lưu một bài rồi đăng xuất. Kiểm tra
   danh sách khách vẫn như cũ và bài đã lưu xuất hiện khi đăng nhập lại.

## Tạo bản iOS bằng Capacitor sau này

Thư mục `capacitor/` có cấu hình và bản sao 7 tệp web trong `www/`. Chưa cài
gói npm hay tạo dự án Xcode. Nếu sửa app, chép lại 7 tệp web vào `www/` trước
khi đồng bộ.

Trên Mac có Node.js và Xcode, chép thư mục `capacitor/` sang, thay mã mẫu
`com.example.nhacmobile` trong `capacitor.config.json` bằng Bundle ID riêng.
Khi sẵn sàng cài các gói Capacitor, mở Terminal trong thư mục đó và chạy

```sh
npm install @capacitor/core @capacitor/ios
npm install -D @capacitor/cli
npm run ios:add
npm run ios
```

Chỉ chạy `ios:add` lần đầu. Lệnh `npm run ios` đồng bộ web và mở Xcode.
Chọn Team trong **Signing & Capabilities**, thử phát YouTube trên iPhone
trước khi dùng **Product → Archive** để xuất bản đã ký.

Windows ở đây chưa thể tạo IPA cài trực tiếp. Cần Mac/Xcode để build.
Nếu đã có IPA phù hợp, có thể dùng AltStore hoặc SideStore để ký và cài
bằng Apple ID. Hai công cụ này không biên dịch PWA thành IPA.

## Cấu trúc thư mục

- `index.html` — giao diện, trình phát YouTube và đăng nhập Google cho PWA.
- `google-config.js` — nơi dán OAuth Client ID công khai của ứng dụng Web.
- `manifest.webmanifest` — khai báo PWA "Nhạc Mobile".
- `sw.js` — service worker, chỉ cache vỏ app để mở nhanh; không cache
  YouTube/video.
- `icon.svg`, `icon-192.png`, `icon-512.png` — biểu tượng app.
- `nhac-mobile-pwa.zip` — 7 tệp web ở gốc ZIP, sẵn sàng đưa lên host.
- `capacitor/` — khung dự án dành cho bản iOS.
