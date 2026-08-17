# Project Overview

## Tóm tắt

Đi HDBank DS là web app dùng để chuyển design system mobile từ Figma
thành component thật và tạo prototype có link riêng cho stakeholder. Dự án ưu
tiên tính đúng của DS và khả năng kiểm chứng trong browser hơn việc dựng mockup
nhanh nhưng tách rời source thật.

Version hiện tại: `2.1.0` theo `package.json`; cùng version được hiển thị ở
cuối sidebar và ghi trong `CHANGELOG.md`.

## Người dùng và luồng chính

- Người dùng mở `/` và được chuyển tới trang Color tại `/tokens/color`.
- Designer/developer dùng năm trang token để kiểm tra definition và JSON code.
- Designer/developer mở `/icons` để truy cập nguồn Google Material icon.
- Các trang `/patterns/*` giữ khung tài liệu cho pattern sẽ được bổ sung sau.
- Developer mở `/dev/<component>` để kiểm tra variant và state của component.
- Component chỉ xuất hiện trong sidebar sau khi được thêm vào registry.

## Công nghệ

| Thành phần | Công nghệ |
| --- | --- |
| Framework | Next.js 16 App Router |
| UI runtime | React 19, TypeScript strict |
| Styling | Tailwind CSS 4 + CSS design tokens |
| Font | Be Vietnam Pro qua `next/font` |
| Class composition | `clsx` + cấu hình riêng cho `tailwind-merge` |
| Code quality | ESLint 9 + `eslint-config-next` |

## Kiến trúc

```text
src/app/                 Redirect, layout và trang dev/tokens/icons/patterns
    ↓
src/components/ui/       Component DS và interaction cục bộ
    ↓
src/lib/cn.ts            Hợp nhất class theo vocabulary riêng của DS

src/components/registry.ts   Manifest cho component sidebar
src/prototypes/registry.ts   Metadata prototype dự phòng, chưa gắn vào UI
src/styles/tokens.css         Nguồn token runtime của ứng dụng
src/tokens/*.json             Definition JSON hiển thị trong tài liệu token
src/patterns/registry.ts      Manifest cho nhóm Patterns trong sidebar
```

Graph snapshot ngày 2026-08-17 ghi nhận 977 nodes, 1.849 edges và ba lớp chính:
`app → components → lib`. `cn()` là shared hotspot lớn nhất; thay đổi helper này
có thể ảnh hưởng trên diện rộng.

## Cấu trúc thư mục

| Đường dẫn | Trách nhiệm |
| --- | --- |
| `src/app/` | App Router, Foundations, Patterns và component dev pages |
| `src/components/ui/` | 35 file component UI của DS |
| `src/components/registry.ts` | Metadata và Figma provenance của component |
| `src/prototypes/` | Kiểu dữ liệu prototype dự phòng, chưa gắn vào UI |
| `src/lib/cn.ts` | Class merge biết color/type/radius/shadow scale của DS |
| `src/styles/tokens.css` | Color, type, spacing, radius, shadow và gradient |
| `src/tokens/` | JSON definition cho năm nhóm token trên trang tài liệu |
| `src/patterns/registry.ts` | Danh sách và slug của năm trang Patterns |
| `.claude/skills/` | Workflow add-component, new-prototype và sync-tokens |
| `public/` | Static assets |

## Nguồn dữ liệu và source of truth

1. Figma library **🌈Mobile - DS Đi-HDBank**, file key
   `3wFivMDO6P0heqk4YPLJQF`, là nguồn thiết kế gốc.
2. Local Paint/Text/Effect Styles trong Figma ánh xạ sang
   `src/styles/tokens.css`. File Figma hiện không dùng Variables hoặc modes.
3. JSON trong `src/tokens/` phản chiếu definition để hiển thị ở tab `Code` và
   phải được đồng bộ cùng thay đổi token runtime.
4. `DESIGN.md` mô tả contract; khi tài liệu và runtime lệch nhau, phải kiểm tra
   source và Figma trước khi sửa.
5. `src/components/registry.ts` là manifest thủ công cho sidebar, không tự sinh
   từ filesystem.

## Lệnh phát triển

```bash
npm install
npm run dev
npm run lint
npm run build
npm start
```

Local development mặc định chạy tại `http://localhost:3000`.

## Trạng thái hiện tại

- Có 35 file component UI và 33 trang `/dev/*`; Surface không còn route riêng
  nhưng component nội bộ vẫn được Loading page sử dụng.
- Trang gallery đã được bỏ; `/` chuyển thẳng tới `/tokens/color`.
- Token explorer được tách thành Color, Typography, Spacing, Radius và
  Elevation; mỗi trang có tab `Cách dùng` và `Code`.
- Foundations có thêm trang Icons liên kết tới Google Material Symbols & Icons.
- Sidebar có ba nhóm collapsible độc quyền theo thứ tự Patterns, Foundations,
  Components; mỗi nhóm có chevron và cuối sidebar hiển thị version hệ thống.
- Color token v2 dùng naming có cấu trúc `brand-solid-*`,
  `neutral-100..1000` và `semantic-<hue>-100..1000`; component đã được
  migrate sang vocabulary mới.
- Patterns có năm trang khung, đang chờ nội dung chính thức.
- Banner, Card, Keyboard và OTT đã được gỡ khỏi source, dev route và registry.
- Figma MCP đang read-only; việc port component cần đọc trực tiếp node ID.
- Knowledge graph dùng `codebase-memory-mcp`; lần index ngày 2026-08-17 ở trạng
  thái `ready`.

## Tài liệu liên quan

- `AGENTS.md`: quy tắc làm việc cho coding agent.
- `DESIGN.md`: rule DS, token và pattern.
- `CHANGELOG.md`: lịch sử version và thay đổi.
- `LESSONS_LEARNED.md`: giải pháp cho vấn đề lớn đã xử lý.
- `README.md`: hướng dẫn ngắn để chạy và sử dụng lab.
