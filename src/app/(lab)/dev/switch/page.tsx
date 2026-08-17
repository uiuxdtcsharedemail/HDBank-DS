import { Switch } from "@/components/ui/switch";

export default function SwitchDevPage() {
  return (
    <main className="mx-auto flex w-full max-w-[900px] flex-col gap-40 px-24 py-40">
      <h1 className="text-title2 font-semibold">Switch</h1>

      <section className="flex flex-col gap-12">
        <h2 className="text-subheadline font-semibold text-neutral-700">
          Every state
        </h2>
        <div className="flex flex-wrap items-center gap-24 rounded-12 bg-neutral-100 p-16">
          <label className="flex flex-col items-center gap-8 text-caption1 text-neutral-600">
            Off
            <Switch aria-label="Off, enabled" />
          </label>
          <label className="flex flex-col items-center gap-8 text-caption1 text-neutral-600">
            On
            <Switch defaultChecked aria-label="On, enabled" />
          </label>
          <label className="flex flex-col items-center gap-8 text-caption1 text-neutral-600">
            Off, disabled
            <Switch disabled aria-label="Off, disabled" />
          </label>
          <label className="flex flex-col items-center gap-8 text-caption1 text-neutral-600">
            On, disabled
            <Switch disabled defaultChecked aria-label="On, disabled" />
          </label>
        </div>
      </section>

      <section className="flex flex-col gap-12">
        <h2 className="text-subheadline font-semibold text-neutral-700">
          Inside a List Item (the Figma-documented usage)
        </h2>
        <div className="flex flex-col gap-1 rounded-12 bg-neutral-100 p-16">
          <div className="flex items-center justify-between gap-16 py-8">
            <span className="text-body text-brand-solid-black">
              Push notifications
            </span>
            <Switch defaultChecked aria-label="Push notifications" />
          </div>
          <div className="flex items-center justify-between gap-16 py-8">
            <span className="text-body text-brand-solid-black">Biometric login</span>
            <Switch aria-label="Biometric login" />
          </div>
          <div className="flex items-center justify-between gap-16 py-8">
            <span className="text-body text-neutral-500">
              Locked feature (disabled)
            </span>
            <Switch disabled aria-label="Locked feature" />
          </div>
        </div>
      </section>

    </main>
  );
}
