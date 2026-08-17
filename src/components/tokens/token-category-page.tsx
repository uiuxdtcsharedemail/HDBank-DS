import Link from "next/link";
import type { ReactNode } from "react";
import colorTokens from "@/tokens/color.json";
import elevationTokens from "@/tokens/elevation.json";
import radiusTokens from "@/tokens/radius.json";
import spacingTokens from "@/tokens/spacing.json";
import typographyTokens from "@/tokens/typography.json";
import { cn } from "@/lib/cn";

export const TOKEN_CATEGORIES = [
  "color",
  "typography",
  "spacing",
  "radius",
  "elevation",
] as const;

export type TokenCategory = (typeof TOKEN_CATEGORIES)[number];
export type TokenTab = "usage" | "code";

const CATEGORY_META: Record<
  TokenCategory,
  { title: string; description: string; file: string; data: object }
> = {
  color: {
    title: "Color",
    description:
      "Bảng màu tạo tính nhất quán cho thương hiệu, nội dung và trạng thái giao diện.",
    file: "color.json",
    data: colorTokens,
  },
  typography: {
    title: "Typography",
    description:
      "Hệ chữ Be Vietnam Pro với thang kích thước, độ đậm và nhịp đọc thống nhất.",
    file: "typography.json",
    data: typographyTokens,
  },
  spacing: {
    title: "Spacing",
    description:
      "Khoảng cách dùng cùng đơn vị với Figma để giữ nhịp điệu và căn chỉnh nhất quán.",
    file: "spacing.json",
    data: spacingTokens,
  },
  radius: {
    title: "Radius",
    description:
      "Bo góc theo bội số của 4 để các bề mặt và control cùng một ngôn ngữ hình khối.",
    file: "radius.json",
    data: radiusTokens,
  },
  elevation: {
    title: "Elevation",
    description:
      "Hệ đổ bóng biểu đạt thứ bậc bề mặt từ thấp đến cao mà không làm nặng giao diện.",
    file: "elevation.json",
    data: elevationTokens,
  },
};

export function TokenCategoryPage({
  category,
  tab,
}: {
  category: TokenCategory;
  tab: TokenTab;
}) {
  const meta = CATEGORY_META[category];

  return (
    <main className="min-h-screen bg-brand-solid-white">
      <header className="border-b border-neutral-300 px-24 pt-48 md:px-48 md:pt-64">
        <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-16">
          <p className="text-overline font-semibold text-brand-solid-red">
            DESIGN TOKENS
          </p>
          <h1 className="text-large-title font-semibold text-neutral-1000">
            {meta.title}
          </h1>
          <p className="max-w-[720px] text-body text-neutral-600">
            {meta.description}
          </p>
          <nav aria-label={`${meta.title} token tabs`} className="mt-16 flex gap-4">
            <TabLink
              href={`/tokens/${category}`}
              active={tab === "usage"}
              label="Cách dùng"
            />
            <TabLink
              href={`/tokens/${category}?tab=code`}
              active={tab === "code"}
              label="Code"
            />
          </nav>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1080px] px-24 py-48 md:px-48 md:py-64">
        {tab === "code" ? (
          <CodeView file={meta.file} data={meta.data} />
        ) : (
          <UsageView category={category} />
        )}
      </div>
    </main>
  );
}

function TabLink({
  href,
  active,
  label,
}: {
  href: string;
  active: boolean;
  label: string;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "border-b-2 px-16 py-12 text-subheadline font-semibold transition-colors",
        active
          ? "border-brand-solid-red text-brand-solid-red"
          : "border-transparent text-neutral-600 hover:border-neutral-400 hover:text-neutral-900",
      )}
    >
      {label}
    </Link>
  );
}

function CodeView({ file, data }: { file: string; data: object }) {
  return (
    <section aria-labelledby="code-title" className="flex flex-col gap-16">
      <div className="flex flex-col gap-4">
        <h2 id="code-title" className="text-title3 font-semibold text-neutral-1000">
          Định nghĩa JSON
        </h2>
        <p className="text-caption1 text-neutral-600">
          Toàn bộ token của nhóm này; không chứa code phụ thuộc web hoặc app.
        </p>
      </div>
      <div className="overflow-hidden rounded-12 border border-neutral-300 bg-neutral-1000 shadow-1">
        <div className="flex items-center justify-between border-b border-neutral-800 px-16 py-12">
          <span className="text-caption1 font-medium text-neutral-300">{file}</span>
          <span className="text-caption2 text-neutral-500">JSON</span>
        </div>
        <pre className="max-h-[720px] overflow-auto p-20 text-caption1 leading-[1.7] text-neutral-200">
          <code>{JSON.stringify(data, null, 2)}</code>
        </pre>
      </div>
    </section>
  );
}

function UsageView({ category }: { category: TokenCategory }) {
  switch (category) {
    case "color":
      return <ColorUsage />;
    case "typography":
      return <TypographyUsage />;
    case "spacing":
      return <SpacingUsage />;
    case "radius":
      return <RadiusUsage />;
    case "elevation":
      return <ElevationUsage />;
  }
}

function Section({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-20">
      <div className="flex max-w-[720px] flex-col gap-4">
        <h2 className="text-title3 font-semibold text-neutral-1000">{title}</h2>
        {note ? <p className="text-caption1 text-neutral-600">{note}</p> : null}
      </div>
      {children}
    </section>
  );
}

function ColorUsage() {
  return (
    <div className="flex flex-col gap-56">
      <Section
        title="Brand"
        note="Tên token luôn nêu rõ nhóm brand, kiểu solid hoặc gradient và hướng gradient."
      >
        <div className="flex flex-col gap-32">
          <div className="flex flex-col gap-12">
            <h3 className="text-body font-semibold text-neutral-900">Solid</h3>
            <div className="grid grid-cols-2 gap-16 sm:grid-cols-3 lg:grid-cols-5">
              {Object.entries(colorTokens.brand.solid).map(([name, value]) => (
                <TokenSwatch key={name} name={name} value={value} />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-12">
            <h3 className="text-body font-semibold text-neutral-900">Gradient</h3>
            <div className="grid gap-20 lg:grid-cols-2">
              {Object.entries(colorTokens.brand.gradient).map(([name, value]) => (
                <div key={name} className="flex min-w-0 flex-col gap-8">
                  <div
                    className="h-96 rounded-12 border border-neutral-300"
                    style={{ backgroundImage: value }}
                  />
                  <span className="text-caption1 font-medium text-neutral-900">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section title="Neutral" note="Thang xám từ neutral-100 đến neutral-1000.">
        <TokenRamp values={colorTokens.neutral} />
      </Section>

      <Section
        title="Semantic"
        note="Mỗi token nêu rõ vai trò semantic, hue và cường độ từ 100 đến 1000."
      >
        <div className="flex flex-col gap-24">
          {Object.entries(colorTokens.semantic).map(([hue, values]) => (
            <div key={hue} className="flex flex-col gap-8">
              <h3 className="text-caption1 font-semibold capitalize text-neutral-900">
                {hue}
              </h3>
              <TokenRamp values={values} />
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function TokenRamp({ values }: { values: Record<string, string> }) {
  return (
    <div className="grid auto-cols-[132px] grid-flow-col gap-8 overflow-x-auto pb-4">
      {Object.entries(values).map(([name, value]) => (
        <div key={name} className="flex min-w-0 flex-col gap-6">
          <div
            className="h-64 rounded-8 border border-neutral-300"
            style={{ backgroundColor: value }}
          />
          <span className="break-words text-caption2 font-medium text-neutral-700">
            {name}
          </span>
        </div>
      ))}
    </div>
  );
}

function TokenSwatch({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-8">
      <div
        className="aspect-square rounded-12 border border-neutral-300 shadow-1"
        style={{ backgroundColor: value }}
      />
      <div className="flex min-w-0 flex-col gap-2">
        <span className="truncate text-caption1 font-medium text-neutral-900">
          {name}
        </span>
        <span className="text-caption2 text-neutral-500">{value}</span>
      </div>
    </div>
  );
}

function TypographyUsage() {
  return (
    <div className="flex flex-col gap-56">
      <Section
        title="Type scale"
        note="28 style trong Figma được gom thành 8 size; weight được compose riêng."
      >
        <div className="divide-y divide-neutral-300 border-y border-neutral-300">
          {Object.entries(typographyTokens.scale).map(([name, spec]) => (
            <div key={name} className="grid gap-12 py-20 lg:grid-cols-[180px_1fr]">
              <div className="flex flex-col gap-2">
                <span className="text-caption1 font-semibold text-neutral-900">
                  {name}
                </span>
                <span className="text-caption2 text-neutral-500">
                  {spec.fontSize} / {spec.lineHeight} / {spec.letterSpacing}
                </span>
              </div>
              <p
                className="font-medium text-neutral-1000"
                style={{
                  fontSize: spec.fontSize,
                  lineHeight: spec.lineHeight,
                  letterSpacing: spec.letterSpacing,
                }}
              >
                Chuyển tiền nhanh 24/7
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Font weight" note="Dùng weight theo vai trò, không bake vào size token.">
        <div className="grid gap-16 sm:grid-cols-2">
          {Object.entries(typographyTokens.weight).map(([name, value]) => (
            <div key={name} className="rounded-12 border border-neutral-300 p-20">
              <p className="text-body text-neutral-1000" style={{ fontWeight: value }}>
                {name}
              </p>
              <p className="mt-4 text-caption2 text-neutral-500">{value}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function SpacingUsage() {
  return (
    <Section
      title="Spacing scale"
      note="Số trong utility chính là pixel. Ưu tiên bội số của 4; 2px chỉ dùng cho chi tiết nhỏ."
    >
      <div className="divide-y divide-neutral-300 border-y border-neutral-300">
        {Object.entries(spacingTokens.scale).map(([name, value]) => (
          <div key={name} className="grid grid-cols-[72px_1fr] items-center gap-16 py-12">
            <span className="text-caption1 font-medium text-neutral-800">{name}</span>
            <div className="flex items-center gap-12">
              <div
                className="h-16 rounded-4 bg-brand-solid-red"
                style={{ width: `max(2px, ${value})` }}
              />
              <span className="text-caption2 text-neutral-500">{value}</span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function RadiusUsage() {
  return (
    <Section
      title="Corner radius"
      note="Dùng bội số của 4 và không dùng radius 0; full dành cho pill hoặc hình tròn."
    >
      <div className="grid grid-cols-2 gap-20 sm:grid-cols-3 lg:grid-cols-4">
        {Object.entries(radiusTokens.radius).map(([name, value]) => (
          <div key={name} className="flex flex-col gap-8">
            <div
              className="aspect-square border border-neutral-400 bg-neutral-100"
              style={{ borderRadius: value }}
            />
            <span className="text-caption1 font-medium text-neutral-800">
              {name}
            </span>
            <span className="text-caption2 text-neutral-500">{value}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

function ElevationUsage() {
  return (
    <div className="flex flex-col gap-56">
      <Section title="Shadow levels" note="Thứ tự từ bề mặt thấp nhất đến cao nhất.">
        <div className="grid grid-cols-2 gap-24 sm:grid-cols-3 lg:grid-cols-5">
          {Object.entries(elevationTokens.shadow).map(([name, value]) => (
            <div key={name} className="flex flex-col gap-12">
              <div
                className="aspect-square rounded-12 bg-brand-solid-white"
                style={{ boxShadow: value }}
              />
              <span className="text-caption1 font-medium text-neutral-800">
                {name}
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Text shadow" note="Chỉ dùng cho text trắng đặt trên hình ảnh.">
        <div className="rounded-12 bg-brand-gradient-horizontal p-24">
          <p className="text-title2 font-semibold text-brand-solid-white text-shadow-on-image">
            Đi HDBank DS
          </p>
        </div>
      </Section>
    </div>
  );
}
