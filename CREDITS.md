# Credits & Attribution / Ghi công & Bản quyền

[English](#english) | [Tiếng Việt](#tiếng-việt)

---

## English

### Original Author & Upstream Project
- **`shalingams/fb-reels-auto-scroll`** by **shalingams** (MIT License)
  - Repository: https://github.com/shalingams/fb-reels-auto-scroll
  - Role: Created the original Chrome extension layout (`manifest.json`, `background.js`, `contentScript.js`, `popup.html`).

### Enhancements & Bilingual Localization
- **Nguyễn Duy Tùng (`Heagon`)**
  - GitHub: https://github.com/Heagon
  - Contributions:
    - Added loop and progress detection (`timeupdate` + periodic polling) for Facebook Reels.
    - Added English and Vietnamese navigation button selectors with `ArrowDown` and `wheel` fallbacks.
    - Added comment-typing protection and background-tab / PiP bridge handling.
    - Added Chrome extension i18n catalogs (`_locales/en`, `_locales/vi`), popup ON/OFF toggle, and `EN | VI` language switcher.
    - Added bilingual documentation (`README.md`, `CREDITS.md`).

### Standards & Platform Documentation
- Chrome Extensions Manifest V3 & `chrome.i18n`: https://developer.chrome.com/docs/extensions/

### Trademark & Non-Commercial Disclaimer
- This project is a **free, open-source, non-commercial** browser extension released under the MIT License.
- **Facebook** and **Reels** are trademarks of **Meta Platforms, Inc.** This repository is not affiliated with, endorsed by, or sponsored by Meta Platforms, Inc.

---

## Tiếng Việt

### Tác giả & Dự án mã nguồn mở gốc
- **`shalingams/fb-reels-auto-scroll`** của tác giả **shalingams** (Giấy phép MIT)
  - Đường dẫn gốc: https://github.com/shalingams/fb-reels-auto-scroll
  - Đóng góp: Xây dựng cấu trúc tiện ích Chrome gốc (`manifest.json`, `background.js`, `contentScript.js`, `popup.html`).

### Nâng cấp & Bản địa hóa song ngữ Anh – Việt
- **Nguyễn Duy Tùng (`Heagon`)**
  - GitHub: https://github.com/Heagon
  - Đóng góp:
    - Bổ sung phát hiện video kết thúc và tự lặp lại (`timeupdate` + kiểm tra định kỳ) cho Facebook Reels.
    - Bổ sung nhận diện nút chuyển tiếp cả tiếng Anh và tiếng Việt cùng phương án dự phòng `ArrowDown` / `wheel`.
    - Thêm bảo vệ không tự lướt khi đang gõ bình luận và xử lý tab nền / cầu nối PiP.
    - Bổ sung bản địa hóa chuẩn Chrome Extension (`_locales/en`, `_locales/vi`), công tắc BẬT/TẮT và nút chuyển ngôn ngữ `VI | EN` trong popup.
    - Soạn tài liệu song ngữ (`README.md`, `CREDITS.md`).

### Tài liệu tham chiếu kỹ thuật
- Chrome Extensions Manifest V3 & `chrome.i18n`: https://developer.chrome.com/docs/extensions/

### Tuyên bố bản quyền thương hiệu & Phi thương mại
- Dự án này là tiện ích trình duyệt **mã nguồn mở, miễn phí và phi thương mại** phát hành theo Giấy phép MIT.
- **Facebook** và **Reels** là thương hiệu đã đăng ký của **Meta Platforms, Inc.** Dự án này hoạt động độc lập, không liên kết, không được tài trợ hay đại diện cho Meta Platforms, Inc.
