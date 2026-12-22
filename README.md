# Auto Scroll Facebook Reels (English & Vietnamese)

[English](#english) | [Tiếng Việt](#tiếng-việt)

---

## English

**Auto Scroll Facebook Reels** is a lightweight, free, open-source Manifest V3 browser extension for **Google Chrome**, **Microsoft Edge**, and **Cốc Cốc**. It automatically advances to the next Facebook Reel when the current video finishes playing or loops — with full support for both **English** and **Vietnamese** Facebook web interfaces and a built-in **EN | VI** popup switcher.

### Features

- **End & Loop Detection:** Detects both native `ended` events and programmatic video loops (`timeupdate` + `setInterval`) so videos reliably advance even when Facebook loops them.
- **English & Vietnamese Facebook Support:** Matches navigation labels in both languages (`Next Card`, `Next video`, `Next reel`, `Thẻ tiếp theo`, `Video tiếp theo`, `Thước phim tiếp theo`, `Reel tiếp theo`) and falls back to `ArrowDown` or `wheel` scroll if needed.
- **Background Tab & PiP Continuity:** Continues tracking playback via `timeupdate` when the tab is hidden or using Picture-in-Picture (PiP), with best-effort PiP bridge handoff between Reels.
- **Comment-Typing Guard:** Automatically pauses auto-advance while you are typing in an input, textarea, or editable comment box on the active tab.
- **Bilingual Popup UI (`_locales/en`, `_locales/vi`):** Includes a quick ON/OFF toggle and a one-click `EN | VI` language switcher saved in `chrome.storage.local`.
- **Clean & Private:** Zero external requests, no ads, no usage limits, works on both `https://www.facebook.com/*` and `https://web.facebook.com/*`.

### Installation (Chrome / Edge / Cốc Cốc)

1. Download or clone this repository:
   ```bash
   git clone https://github.com/Heagon/fb-reels-auto-scroll.git
   ```
   *(Or click **Code → Download ZIP** and extract it to a folder.)*
2. Open your browser extensions page:
   - **Chrome:** `chrome://extensions/`
   - **Edge:** `edge://extensions/`
   - **Cốc Cốc:** `coccoc://extensions/`
3. Turn on **Developer mode** (top-right corner).
4. Click **Load unpacked** and select the extracted `fb-reels-auto-scroll` folder.

### Usage

1. Open [Facebook Reels](https://www.facebook.com/reels).
2. Click the extension icon in your toolbar to turn auto-scroll **ON / OFF** or switch the popup language between **EN** and **VI**.
3. Reload (`F5`) any already-open Facebook tab after installing or updating the extension.

> **Note:** Chromium-based browsers may block switching Picture-in-Picture (PiP) automatically to a newly mounted `<video>` element without a user click. The Reels tab in the background still advances to the next video; PiP handoff behavior depends on the browser.

### Project Structure

- `manifest.json` — Manifest V3 configuration with `default_locale: "en"`.
- `contentScript.js` — Active video detection, loop/end tracking, EN/VI Next button matching, background/PiP handling.
- `background.js` — Lightweight service worker for extension lifecycle events.
- `popup.html` & `popup.js` — Dark-mode popup with ON/OFF switch and `EN | VI` language toggle.
- `_locales/en/messages.json` & `_locales/vi/messages.json` — Chrome extension i18n message catalogs.
- `CREDITS.md` — Attribution, upstream links, and trademark disclaimer.
- `LICENSE` — MIT License.

### Credits

- Based on the open-source project **`shalingams/fb-reels-auto-scroll`** by **shalingams**: https://github.com/shalingams/fb-reels-auto-scroll
- Enhancements and English/Vietnamese localization by **Nguyễn Duy Tùng (`Heagon`)**: https://github.com/Heagon
- Full attribution and trademark notice: see [CREDITS.md](./CREDITS.md).

### License

Licensed under the [MIT License](./LICENSE).

---

## Tiếng Việt

**Auto Scroll Facebook Reels** là tiện ích mở rộng mã nguồn mở, miễn phí vĩnh viễn (chuẩn Manifest V3) dành cho **Cốc Cốc**, **Google Chrome** và **Microsoft Edge**. Tiện ích tự động lướt sang Facebook Reel tiếp theo khi video hiện tại kết thúc hoặc tự lặp lại, hỗ trợ đầy đủ cả giao diện Facebook **tiếng Việt** và **tiếng Anh**, kèm nút đổi ngôn ngữ **VI | EN** ngay trong popup.

### Tính năng

- **Nhận diện cả kết thúc lẫn vòng lặp:** Bắt đồng thời sự kiện `ended`, `timeupdate` và kiểm tra tiến độ định kỳ nên vẫn tự chuyển bài ngay cả khi Facebook tự lặp lại video.
- **Hỗ trợ cả Facebook tiếng Việt & tiếng Anh:** Nhận diện nút chuyển tiếp ở cả hai ngôn ngữ (`Thẻ tiếp theo`, `Video tiếp theo`, `Thước phim tiếp theo`, `Reel tiếp theo`, `Next Card`, `Next video`, `Next reel`), tự dự phòng bằng phím `ArrowDown` hoặc sự kiện cuộn `wheel` nếu không thấy nút.
- **Hoạt động cả khi chuyển tab / dùng PiP:** Theo dõi tiến độ qua `timeupdate` ngay cả khi tab nằm ở nền và thử chuyển tiếp cửa sổ Picture-in-Picture (PiP) bằng video giữ chỗ (`bridgeVideo`).
- **Tạm dừng khi gõ bình luận:** Không tự lướt khi bạn đang nhập nội dung trong ô bình luận hoặc ô tìm kiếm trên tab đang xem.
- **Giao diện song ngữ (`_locales/vi`, `_locales/en`):** Có công tắc **BẬT / TẮT** gọn nhẹ và nút đổi ngôn ngữ **VI | EN** lưu tự động trong `chrome.storage.local`.
- **Sạch & miễn phí vĩnh viễn:** Không quảng cáo, không giới hạn lượt, không gửi dữ liệu ra bên ngoài; hỗ trợ cả `https://www.facebook.com/*` lẫn `https://web.facebook.com/*`.

### Cách cài đặt (Cốc Cốc / Chrome / Edge)

1. Tải hoặc clone repository này về máy:
   ```bash
   git clone https://github.com/Heagon/fb-reels-auto-scroll.git
   ```
   *(Hoặc bấm **Code → Download ZIP** rồi giải nén ra một thư mục.)*
2. Mở trang quản lý tiện ích:
   - **Cốc Cốc:** `coccoc://extensions/`
   - **Chrome:** `chrome://extensions/`
   - **Edge:** `edge://extensions/`
3. Bật **Chế độ cho nhà phát triển** (*Developer mode*) ở góc trên bên phải.
4. Bấm **Tải tiện ích đã giải nén** (*Load unpacked*) rồi chọn thư mục `fb-reels-auto-scroll`.

### Cách sử dụng

1. Mở [Facebook Reels](https://www.facebook.com/reels) (bấm **F5** nếu tab đã mở sẵn trước đó).
2. Bấm vào biểu tượng tiện ích trên thanh công cụ để **BẬT / TẮT** tự động lướt hoặc đổi ngôn ngữ giao diện giữa **VI** và **EN**.

> **Lưu ý:** Một số trình duyệt nhân Chromium có thể chặn tự động chuyển cửa sổ Picture-in-Picture (PiP) sang thẻ `<video>` mới nếu không có thao tác bấm trực tiếp từ người dùng. Khi đó tab Facebook Reels ở nền vẫn tự nhảy sang video tiếp theo, còn việc giữ/đổi khung hình PiP phụ thuộc vào cơ chế của trình duyệt.

### Cấu trúc thư mục

- `manifest.json` — Cấu hình Manifest V3 với `default_locale: "en"`.
- `contentScript.js` — Script chính phát hiện video đang xem, bắt kết thúc/lặp, tìm nút chuyển EN/VI và xử lý tab nền/PiP.
- `background.js` — Service worker gọn nhẹ cho vòng đời tiện ích.
- `popup.html` & `popup.js` — Giao diện popup nền tối kèm công tắc BẬT/TẮT và nút chuyển ngôn ngữ `VI | EN`.
- `_locales/en/messages.json` & `_locales/vi/messages.json` — Tệp bản địa hóa đa ngôn ngữ chuẩn Chrome Extension.
- `CREDITS.md` — Ghi công tác giả gốc, đường dẫn nguồn mở và tuyên bố bản quyền.
- `LICENSE` — Giấy phép MIT.

### Ghi công & Bản quyền

- Dựa trên dự án mã nguồn mở gốc **`shalingams/fb-reels-auto-scroll`** của tác giả **shalingams**: https://github.com/shalingams/fb-reels-auto-scroll
- Bản nâng cấp và hỗ trợ song ngữ Anh – Việt thực hiện bởi **Nguyễn Duy Tùng (`Heagon`)**: https://github.com/Heagon
- Chi tiết ghi công và tuyên bố thương hiệu: xem [CREDITS.md](./CREDITS.md).

### Giấy phép

Phát hành theo [Giấy phép MIT](./LICENSE).
