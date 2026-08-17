export function PatternPage({ title }: { title: string }) {
  return (
    <main className="min-h-screen bg-brand-solid-white">
      <header className="border-b border-neutral-300 px-24 py-48 md:px-48 md:py-64">
        <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-16">
          <p className="text-overline font-semibold text-brand-solid-red">PATTERNS</p>
          <h1 className="text-large-title font-semibold text-neutral-1000">
            {title}
          </h1>
          <p className="max-w-[720px] text-body text-neutral-600">
            Nội dung hướng dẫn chi tiết cho pattern này sẽ được bổ sung sau.
          </p>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1080px] px-24 py-48 md:px-48 md:py-64">
        <section className="flex max-w-[720px] flex-col gap-8">
          <h2 className="text-title3 font-semibold text-neutral-1000">
            Nội dung đang được chuẩn bị
          </h2>
          <p className="text-body text-neutral-600">
            Rule, cách dùng, ví dụ và các lưu ý liên quan sẽ được cập nhật khi có
            thông tin chính thức.
          </p>
        </section>
      </div>
    </main>
  );
}
