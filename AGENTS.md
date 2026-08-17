<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Agent operating guide

## Mục tiêu và phạm vi

- Đây là hướng dẫn chung cho mọi AI coding agent làm việc trong project.
- Agent phải đọc file này trước, sau đó đọc các tài liệu dự án theo thứ tự bên
  dưới.
- Nếu có Main agent và các Sub agent, file này vẫn là quy tắc chung; mỗi vai trò
  có thể có thêm hướng dẫn riêng nhưng không được mâu thuẫn với file này.

## Thứ tự đọc tài liệu

1. Đọc `PROJECT_RULES.md` nếu file này tồn tại.
2. Đọc `PROJECT_OVERVIEW.md` để hiểu phạm vi và kiến trúc.
3. Đọc `DESIGN.md` và source token trước khi thay đổi frontend.
4. Đọc toàn bộ tài liệu trong `PRD/` nếu thư mục này tồn tại và task liên quan.
5. Dùng `codebase-memory-mcp` để đọc cấu trúc, symbol, dependency và call path
   trước khi đọc source trên diện rộng.
6. Tham khảo `LESSONS_LEARNED.md` để không lặp lại lỗi lớn đã xử lý.
7. Cập nhật `CHANGELOG.md` cho thay đổi có ý nghĩa theo Semantic Versioning.

## Ranh giới và quy định

### Luôn thực hiện

- Tôn trọng `DESIGN.md` và source design token. Các style khác chỉ được kế thừa
  hoặc tái sử dụng từ DS.
- Với thay đổi giao diện, tạo demo riêng và gửi ảnh before/after để người dùng
  xác nhận trước khi áp dụng vào source chính.
- Ưu tiên đúng phạm vi người dùng yêu cầu. Nếu thay đổi bắt buộc lan sang nơi
  khác, báo cáo phạm vi tác động, lợi ích và rủi ro để người dùng quyết định.
- Dùng `codebase-memory-mcp` ít nhất một lần để kiểm tra kiến trúc hoặc quan hệ
  giữa các thành phần. Không index lại nếu index hiện tại còn mới và đủ phạm vi.
- Chạy markdownlint cho tài liệu Markdown trước khi hoàn tất.
- Giữ cấu trúc thư mục rõ ràng; code dễ đọc, dễ bảo trì và chạy được sau khi cài
  dependency.
- Chỉ comment cho business rule phức tạp, workaround, giới hạn kỹ thuật hoặc lý
  do triển khai đặc biệt. Không comment điều code đã thể hiện rõ.
- Cập nhật tài liệu liên quan khi thay đổi API, database, architecture hoặc DS.

### Phải hỏi trước

- Requirement trong PRD không rõ hoặc có nhiều cách hiểu làm thay đổi kết quả.
- Thay đổi database schema hoặc file cấu hình production.
- Thay đổi UI component dùng chung có thể ảnh hưởng nhiều màn hình. Trước khi
  hỏi, dùng graph để xác định nơi sử dụng và mô tả phạm vi ảnh hưởng.

### Tuyệt đối không thực hiện

- Không tự ý thay đổi UI ngoài phạm vi, tự suy đoán requirement hoặc thêm feature
  ngoài PRD.
- Không tạo component nếu DS đã có; không duplicate component hoặc business
  logic.
- Không refactor ngoài phạm vi nếu chưa được người dùng đồng ý.
- Không thay đổi logic khi task chỉ sửa lint/format.
- Không commit, hardcode hoặc log secret/token.
- Không bypass authentication hoặc vô hiệu hóa security check để test.

## Quy trình làm việc

1. Đọc tài liệu theo thứ tự ở trên và xác định definition of done.
2. Kiểm tra `index_status`; chỉ chạy `index_repository` khi project chưa có graph
   phù hợp.
3. Ưu tiên `search_graph`, `trace_path` và `get_code_snippet` trước grep hoặc đọc
   file trên diện rộng. Dùng text search cho literal, config và vùng graph parse
   chưa đầy đủ.
4. Thực hiện thay đổi nhỏ nhất đáp ứng requirement.
5. Chạy lint, test và build phù hợp với phạm vi thay đổi.
6. Ghi giải pháp của bug lớn, phức tạp vào `LESSONS_LEARNED.md`.
7. Ghi thay đổi và version theo SemVer vào `CHANGELOG.md`.
8. Với thay đổi UI, chỉ áp dụng sau khi người dùng duyệt demo before/after.

## Phong cách lập trình

- Ưu tiên code dễ đọc hơn code ngắn; rõ ràng hơn “thông minh”.
- Tránh duplicate; áp dụng SOLID khi phù hợp và tuân theo convention hiện có.
- Một hàm nên có một nhiệm vụ, hạn chế side effect và có tên phản ánh domain.
- Ưu tiên tái sử dụng nhưng không tạo abstraction sớm hoặc over-engineering.
- Ưu tiên giải pháp đơn giản, ít dependency, ít re-render; dùng lazy loading và
  cache khi có bằng chứng cần thiết. Không tối ưu sớm.
- Dùng thư viện hiện có; không thêm package mới nếu project đã có giải pháp hoặc
  chỉ để dùng một function nhỏ.
- Validate input và escape output tại các trust boundary phù hợp.

## Làm việc với Sub agent

- Main agent chịu trách nhiệm phân rã công việc, đưa definition of done, điều
  phối thông tin và review chất lượng cuối cùng.
- Chỉ phân chia khi công việc đủ độc lập hoặc cần chuyên môn riêng; ưu tiên chạy
  song song các phần không phụ thuộc nhau.
- Mỗi Sub agent giữ một trách nhiệm, không lấn phạm vi và trả output rõ ràng.
- Vai trò tham khảo: Frontend Developer, Backend Developer, Debug Specialist,
  Testing Specialist, Security Reviewer, Performance Reviewer, Documentation
  Specialist, Architecture Reviewer và Refactoring Specialist.

## Definition of Done

- Requirement được triển khai đầy đủ và đúng phạm vi.
- Không còn compile, lint hoặc test error liên quan.
- Build thành công và không có regression đã biết.
- `CHANGELOG.md` được cập nhật; `LESSONS_LEARNED.md` được cập nhật khi có bài học
  mới đáng lưu lại.
- Tài liệu architecture/API/database/DS được đồng bộ nếu có thay đổi.
- Người dùng đã duyệt trước mọi thay đổi UI.

# Đi HDBank DS

A place to deliver UI/UX prototypes to stakeholders as a web link instead of a Figma file. Components are ported from the Figma library **🌈Mobile - DS Đi-HDBank** (`fileKey: 3wFivMDO6P0heqk4YPLJQF`, team DTC). It is a **mobile** design system — build mobile-first.

## The three things that will bite you

1. **`--spacing: 1px`.** `p-16` is 16px, not 64px. The number in the class IS the pixel value in Figma. Your stock Tailwind muscle memory is wrong here. Stick to multiples of 4.
2. **Tailwind's default theme is gone.** `bg-blue-500`, `text-sm`, `rounded-lg`, `bg-white`, `bg-black` do not exist — the `--color-*`, `--text-*`, `--radius-*`, `--shadow-*` namespaces are reset to `initial` in `src/styles/tokens.css`. Only DS tokens exist.
   **This does NOT fail loudly.** An unknown utility simply generates no CSS — it does not error. The property then falls back, and the fallback can look plausible: `border-black/[0.04]` produced no rule, so `border-color` resolved to `currentColor` and silently inherited the ancestor's text colour. Nothing in the build complained. The reset narrows what you *can* express; only reading computed styles back in the browser proves what you *did* express.
3. **`@theme static`, not `@theme`.** Tailwind v4 tree-shakes theme variables and only emits ones a literal utility class references. A design system must publish its whole vocabulary, so `static` forces them all out. Without it, `var(--color-semantic-purple-600)` silently resolves to nothing.

## The vocabulary

| | tokens |
|---|---|
| color | `brand-solid-{red,orange,yellow,black,white}`, `neutral-100..1000`, `semantic-{hue}-100..1000` (100 = lightest) |
| type | `text-{large-title,title2,title3,body,subheadline,caption1,caption2,overline}` + `font-{regular,medium,semibold,bold}` |
| radius | `rounded-{4,8,12,16,20,24,32,full}` — **multiples of 4, never 0** (a rule stated on the Figma "Corner radius" page) |
| elevation | `shadow-1..5` |
| gradient | `bg-brand-gradient-horizontal`, `bg-brand-gradient-vertical` |

Brand hues are the `/600` step of their semantic ramp — `brand-solid-red` === `semantic-red-600`. Brand black is `#333333`, not pure black. Font is Be Vietnam Pro; always keep the `vietnamese` subset.

## Component conventions

`src/components/ui/button.tsx` is the reference implementation — match its shape.

- Figma **Type** axis → prop `variant` (`type` is taken by the HTML attribute). Figma **Size** → `size`. Figma **Style** → boolean/slot props (`iconLeft`, `iconRight`, `iconOnly`).
- Figma **State** axis → a **`data-state` attribute**, never the `:disabled` pseudo-class. An element is often natively `disabled` (to block interaction) while rendering a *non-disabled* state — `loading` is exactly this. Styling off `:disabled` greys out the loading state, silently.
- Use `cn()` from `src/lib/cn.ts`, never raw `twMerge`. It is configured with this DS's scales; the stock config misfiles `text-body` as a text *colour* and drops it when merged with `text-neutral-600`.
- **Do not guess a state's styling from a sibling's.** Button's five variants each change background a different way; there is no uniform pressed treatment.

## Porting from Figma

The Figma MCP is in **read-only mode**: `setCurrentPageAsync()`, `page.loadAsync()`, `page.children` and `page.findAllWithCriteria()` all fail with *"Operation attempted to modify the file while in read-only mode"*. What works:

1. `get_metadata` (fileKey + page nodeId) — large output lands in a file, not your context; mine it with jq for `<symbol id=… name="Type=…, State=…">`.
2. `use_figma` + `figma.getNodeByIdAsync('<id>')` — direct id reads work, and `findAllWithCriteria` works on a node you fetched by id.
3. Resolve `fillStyleId` / `textStyleId` / `effectStyleId` via `getStyleByIdAsync` — the **style name** ("Neutral/2") tells you the token; the hex alone does not.

Batch node reads into one `use_figma` call: the account allows ~15 Figma calls/min, 200/day.

Tokens live in Styles, not Variables — `getLocalVariableCollectionsAsync()` returns 0. There are no modes, so there is no dark theme to derive.
