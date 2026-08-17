# Design System Rules

## Phạm vi

Tài liệu này ghi contract hiện có của Đi HDBank DS trong code. Figma
library **🌈Mobile - DS Đi-HDBank** là nguồn thiết kế gốc; source token và
component là runtime implementation. Pattern nghiệp vụ sẽ được bổ sung khi có
thông tin từ người dùng, không tự suy diễn.

## Nguyên tắc nền tảng

- Mobile-first; desktop chỉ mở rộng layout khi requirement yêu cầu.
- Chỉ dùng token DS. Không dùng palette, type scale hoặc radius mặc định của
  Tailwind.
- Không tạo component mới nếu DS đã có component đáp ứng.
- Không đoán state từ component hoặc variant khác; đối chiếu đúng node Figma.
- Mọi UI change phải có demo và ảnh before/after, sau đó được người dùng duyệt
  trước khi apply vào source chính.
- Computed styles trong browser là bằng chứng cuối cho CSS đã render.

## Source of truth

| Mức | Nguồn | Vai trò |
| --- | --- | --- |
| 1 | Figma local Paint/Text/Effect Styles | Định nghĩa thiết kế gốc |
| 2 | `src/styles/tokens.css` | Token runtime và Tailwind vocabulary |
| 3 | `src/tokens/*.json` | Definition JSON dùng trong tài liệu token |
| 4 | `src/components/ui/` | Component behavior và state contract |
| 5 | `src/app/(lab)/dev/` | Ma trận kiểm thử trực quan |
| 6 | Tài liệu này | Quy tắc sử dụng và bảo trì |

Nếu các nguồn lệch nhau, không sửa hàng loạt theo phỏng đoán. Phải xác định
Figma/source nào đúng, đánh giá phạm vi ảnh hưởng và cập nhật các lớp liên quan.

## Design tokens

Token được chia thành năm nhóm tài liệu: Color, Typography, Spacing, Radius và
Elevation. Mỗi nhóm có tab `Cách dùng` và `Code`; tab Code chỉ hiển thị JSON
definition, không đưa code phụ thuộc web hoặc app vào contract token.

`src/styles/tokens.css` là runtime vocabulary. `src/tokens/*.json` là bản biểu
diễn JSON phục vụ tra cứu và phải được cập nhật cùng commit khi giá trị runtime
thay đổi.

### Color

- Brand Solid: `brand-solid-red`, `brand-solid-orange`,
  `brand-solid-yellow`, `brand-solid-black`, `brand-solid-white`.
- Brand Gradient: `brand-gradient-horizontal` và
  `brand-gradient-vertical`.
- Neutral: `neutral-100` đến `neutral-1000`.
- Semantic: `semantic-<hue>-<intensity>`; hue gồm red, orange, yellow, green,
  blue và purple; intensity từ 100 nhạt nhất đến 1000 đậm nhất.
- Brand red/orange/yellow trùng bậc `600` của semantic ramp tương ứng.
- Brand black là `#333333`, không phải `#000000`.
- `press-overlay` chỉ dành cho treatment pressing đã xác minh của primary
  Button, không phải pressed token dùng chung.

Tên Color token luôn theo thứ tự `vai-trò → hue → cường-độ`. Cấu trúc này giúp
AI chọn token bằng ý nghĩa thay vì phải đoán từ số hoặc giá trị hex.

### Typography

- Font: Be Vietnam Pro, subset `latin` và `vietnamese`.
- Size: `large-title` 32px, `title2` 24px, `title3` 20px, `body` 16px,
  `subheadline` 14px, `caption1` 12px, `caption2` 11px, `overline` 12px.
- Weight compose riêng: `regular` 400, `medium` 500, `semibold` 600, `bold` 700.
- Không bake weight vào size token.

### Spacing

`--spacing` bằng `1px`, vì vậy số trong utility chính là pixel: `p-16` =
16px, `gap-8` = 8px. Thang token được công bố dừng tại `spacing-64`; ưu tiên
bội số của 4 cho thiết kế mới và không tạo Spacing token lớn hơn 64px.

### Radius

Các giá trị hợp lệ: 4, 8, 12, 16, 20, 24, 32 và full. Không dùng radius 0 và
không dùng `rounded-none`.

### Elevation và gradient

- Elevation: `shadow-1` đến `shadow-5` theo độ cao
  tăng dần.
- Brand gradient utility: `bg-brand-gradient-horizontal` và
  `bg-brand-gradient-vertical`.
- `text-shadow-on-image` dành cho text trắng trên ảnh.

### Icons

- Nguồn icon chuẩn là
  [Google Material Symbols & Icons](https://fonts.google.com/icons).
- Trang `/icons` phải giữ liên kết tới thư viện chính thức và mở liên kết trong
  tab mới.

## Quy tắc Tailwind

- Giữ `@theme static`; bỏ `static` sẽ làm token không được literal class tham
  chiếu biến mất khỏi runtime.
- Các namespace default `color`, `text`, `radius`, `shadow` phải tiếp tục reset
  về `initial`.
- Dùng `cn()` từ `src/lib/cn.ts`, không gọi trực tiếp `twMerge`.
- Utility không tồn tại có thể thất bại âm thầm; kiểm tra computed styles.
- Không hand-edit giá trị token nếu chưa đối chiếu Figma; workflow chuẩn là
  `/sync-tokens` trong Claude Code.

## Contract của component

- `src/components/ui/button.tsx` là reference implementation về cấu trúc.
- Figma `Type` map sang prop `variant`, `Size` map sang `size`, và `Style` map
  sang boolean/slot prop rõ nghĩa.
- Visual state dùng `data-state`; native `disabled` chỉ kiểm soát interaction.
- Component phải hỗ trợ accessibility phù hợp với native semantics và keyboard.
- Component mới phải có dev page thể hiện đủ variant × state và entry trong
  `src/components/registry.ts`.
- Registry giữ `figmaNode` và note provenance; không tự suy metadata từ tên file.

## Validation UI

1. Dựng demo tách khỏi source áp dụng cuối cùng.
2. Chụp before và after ở viewport phù hợp.
3. Kiểm tra interaction, keyboard và state.
4. Đọc computed styles cho color, typography, spacing, radius và shadow quan
   trọng; so sánh với Figma.
5. Chỉ apply vào source chính sau khi người dùng xác nhận.
6. Chạy lint và build sau khi apply.

## Known constraints từ Figma

- MCP hiện read-only; ưu tiên metadata và direct node ID reads.
- Token nằm trong Styles, không phải Variables; hiện không có modes hoặc dark
  theme.
- Style có `remote: true` có thể là contamination từ thư viện ngoài.
- `Shadow/Small` và một collection `Colors` ngoại lai đã từng xuất hiện do
  copy-paste; không coi chúng là token DS nếu chưa xác minh.
- Switchers có dấu hiệu là iOS system switch được reskin chưa hoàn chỉnh; không
  suy diễn thêm variant từ đó.

## Design patterns cần bổ sung

Nhóm Patterns trong sidebar có năm trang đang chờ thông tin chính thức:

- Common actions.
- Navigation.
- Notifications.
- Overflow content.
- Status indicators.

Khi bổ sung pattern, mỗi mục cần có: mục tiêu, khi nào dùng/không dùng, anatomy,
state, interaction, accessibility, token/component liên quan và ví dụ đúng/sai.
