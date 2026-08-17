# Lessons Learned

File này lưu các vấn đề lớn đã có bằng chứng trong source hoặc lịch sử dự án,
cùng giải pháp đã kiểm chứng. Không dùng file này để ghi phỏng đoán hoặc lỗi nhỏ.

## 2026-08-17 — Tailwind utility không hợp lệ có thể thất bại âm thầm

### Vấn đề

Tailwind default theme đã bị reset để chỉ cho phép token DS. Utility như
`bg-blue-500`, `rounded-lg` hoặc `border-black/[0.04]` có thể không sinh CSS mà
không báo build error. Giao diện vẫn có thể trông hợp lý vì browser dùng fallback
hoặc inherited value.

### Giải pháp

- Chỉ dùng vocabulary trong `src/styles/tokens.css`.
- Giữ `@theme static` để mọi token được xuất ra runtime.
- Đọc computed styles trong browser và đối chiếu với Figma; không chỉ dựa vào
  screenshot hoặc build thành công.

### Phòng ngừa

Khi thêm token hoặc utility mới, cập nhật `DESIGN.md`, token explorer và cấu hình
merge class nếu cần.

## 2026-08-17 — Class merge mặc định hiểu sai type token

### Vấn đề

`tailwind-merge` mặc định có thể phân loại `text-body` như text color và loại bỏ
nó khi merge cùng `text-neutral-600`. Kết quả là font size biến mất mà không có
error.

### Giải pháp

Dùng duy nhất `cn()` trong `src/lib/cn.ts`. Helper này khai báo riêng color,
font-size, radius, shadow, weight và custom utilities của DS.

### Phòng ngừa

Không import hoặc gọi trực tiếp `twMerge` trong component. Khi mở rộng token
namespace, cập nhật cấu hình trong `cn.ts` và kiểm tra regression.

## 2026-08-17 — Native disabled không đồng nghĩa với visual disabled

### Vấn đề

Component có thể cần native `disabled` để chặn tương tác nhưng vẫn hiển thị một
state khác, ví dụ Button ở state `loading`. Style bằng `:disabled` làm state
loading bị chuyển sang màu disabled.

### Giải pháp

Biểu diễn visual state bằng `data-state` và style theo attribute đó. Native
`disabled` chỉ kiểm soát khả năng tương tác.

### Phòng ngừa

Đối chiếu từng state với Figma; không suy ra treatment chung từ sibling variant.

## 2026-08-17 — Figma source ở chế độ read-only và token nằm trong Styles

### Vấn đề

Các thao tác như đổi current page, đọc `page.children` hoặc quét toàn page có thể
thất bại trong Figma MCP read-only. Đồng thời file DS không có Variables hoặc
modes, nên cố đọc variable collection không cho dữ liệu token.

### Giải pháp

- Dùng metadata để tìm node ID rồi đọc trực tiếp bằng `getNodeByIdAsync`.
- Resolve `fillStyleId`, `textStyleId`, `effectStyleId` bằng `getStyleByIdAsync`.
- Dùng tên local style để ánh xạ token; kiểm tra `remote: true` vì có thể là style
  ngoại lai do copy-paste.

### Phòng ngừa

Batch nhiều node read trong một lần gọi, không suy diễn dark theme khi source
không có mode, và luôn lưu Figma provenance trong component registry.

## Template cho bài học mới

```markdown
## YYYY-MM-DD — Tên vấn đề

### Vấn đề

Mô tả triệu chứng, tác động và điều kiện tái hiện.

### Nguyên nhân gốc

Nêu nguyên nhân đã được xác minh.

### Giải pháp

Nêu thay đổi đã giải quyết vấn đề và cách xác minh.

### Phòng ngừa

Nêu guardrail, test hoặc tài liệu cần duy trì.
```
