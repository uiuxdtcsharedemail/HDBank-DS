export default function IconsPage() {
  return (
    <main className="min-h-screen bg-brand-solid-white">
      <header className="border-b border-neutral-300 px-24 py-48 md:px-48 md:py-64">
        <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-16">
          <p className="text-overline font-semibold text-brand-solid-red">
            FOUNDATIONS
          </p>
          <h1 className="text-large-title font-semibold text-neutral-1000">
            Icons
          </h1>
          <p className="max-w-[720px] text-body text-neutral-600">
            Toàn bộ icon được sử dụng từ thư viện Google Material của Google.
          </p>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1080px] px-24 py-48 md:px-48 md:py-64">
        <section className="flex max-w-[720px] flex-col gap-16 rounded-12 border border-neutral-300 bg-neutral-100 p-24">
          <div className="flex flex-col gap-4">
            <h2 className="text-title3 font-semibold text-neutral-1000">
              Google Material Symbols &amp; Icons
            </h2>
            <p className="text-body text-neutral-600">
              Mở thư viện chính thức để tìm kiếm và xem danh sách icon hiện có.
            </p>
          </div>
          <a
            href="https://fonts.google.com/icons"
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit rounded-8 bg-brand-solid-red px-16 py-12 text-subheadline font-semibold text-brand-solid-white transition-colors hover:bg-semantic-red-700"
          >
            Xem thư viện Google Material
          </a>
        </section>
      </div>
    </main>
  );
}
