# Changelog

Mọi thay đổi đáng chú ý của dự án được ghi trong file này.

Định dạng dựa trên [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), và
dự án tuân theo [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.1.0] - 2026-08-17

### Changed

- Chuẩn hóa tiêu đề của toàn bộ 33 component page để chỉ hiển thị tên
  component, không kèm mô tả variant/state.
- Thay icon person và bank mặc định của Avatar bằng Google Material Icons.
- Hàng kiểm thử Rating cố định chỉ hiển thị năm item active với khoảng cách
  đồng nhất cùng nhóm card bên dưới.
- Chuyển tên token Elevation về `shadow-1` đến `shadow-5` để khớp trực tiếp với
  tên effect trong Figma.
- Đổi toàn bộ icon trợ giúp trong Accordion sang màu brand red.

### Removed

- Gỡ mẫu avatar ảnh lỗi và điều khiển `break src` khỏi Avatar page.
- Gỡ các section Controlled và Keyboard focus khỏi Switch page.
- Gỡ section Keyboard focus khỏi Tabs page.
- Gỡ Surface khỏi component sidebar và xóa route `/dev/surface`; component
  nội bộ vẫn được giữ vì Loading page đang sử dụng.
- Xóa các Spacing token lớn hơn 64px khỏi runtime và JSON definition.

## [2.0.0] - 2026-08-17

### Added

- Thêm bộ tài liệu nền: `PROJECT_OVERVIEW.md`, `DESIGN.md` và
  `LESSONS_LEARNED.md`.
- Bổ sung quy trình làm việc chung cho AI coding agent vào `AGENTS.md`.
- Thiết lập knowledge graph cho repository bằng `codebase-memory-mcp`.
- Thêm cấu hình markdownlint phù hợp với cấu trúc tài liệu hiện có.
- Thêm JSON definition cho Color, Typography, Spacing, Radius và Elevation,
  được hiển thị trong tab `Code` của từng trang token.
- Thêm trang Spacing để giải thích base unit 1px và thang khoảng cách khuyến
  nghị.
- Thêm trang Icons trong Foundations, kèm liên kết mở thư viện Google Material
  Symbols & Icons ở tab mới.
- Thêm nhóm Patterns với năm trang Common actions, Navigation, Notifications,
  Overflow content và Status indicators để chờ nội dung chính thức.
- Hiển thị version lấy trực tiếp từ `package.json` ở cuối sidebar.
- Bổ sung chevron Google Material cho các nhóm sidebar collapsible.
- Xuất đầy đủ token JSON và runtime cho Typography, Spacing, Radius và Elevation.

### Changed

- Chuẩn hóa tên project và tên hiển thị thành `Đi HDBank DS`; package npm dùng
  tên kỹ thuật `di-hdbank-ds`.
- Chuyển trang chủ `/` sang Design Tokens tại `/tokens` và tinh gọn sidebar để
  component chỉ hiển thị tên.
- Tách Design Tokens thành năm trang con tại `/tokens/color`,
  `/tokens/typography`, `/tokens/spacing`, `/tokens/radius` và
  `/tokens/elevation`; mỗi trang có tab `Cách dùng` và `Code` theo cấu trúc tham
  khảo từ Carbon.
- Chuyển Foundations, Components và Patterns thành các nhóm sidebar collapsible
  độc quyền; mỗi thời điểm chỉ một nhóm được mở.
- Đưa Patterns lên đầu sidebar.
- Nâng hệ thống lên `2.0.0` và chuyển color vocabulary sang naming có cấu trúc:
  `brand-solid-*`, `neutral-100..1000` và
  `semantic-<hue>-100..1000`.
- Chia Brand thành Solid/Gradient, tách Neutral khỏi Semantic và migrate toàn bộ
  component sang token v2.
- Đổi elevation utility thành `shadow-elevation-100..500`, text shadow thành
  `text-shadow-on-image`, đồng thời khai báo rõ mọi spacing utility đang dùng.

### Removed

- Bỏ trang prototype gallery và mục Prototypes/Gallery khỏi sidebar.
- Xóa triệt để component, dev page và registry entry của Banner, Card, Keyboard
  và OTT.

## [0.1.0] - 2026-08-17

### Added

- Khởi tạo Đi HDBank DS trên Next.js 16, React 19 và Tailwind CSS 4.
- Thêm hệ thống design token lấy từ Figma library Mobile DS Đi-HDBank.
- Thêm gallery cho prototype, trang tra cứu token và các trang kiểm thử
  component.
- Thêm thư viện component UI mobile-first, bao gồm Select Dropdown, OTP/PIN
  Input và Date Picker.
