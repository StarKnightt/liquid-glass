import { LiquidGlass } from "@/components/ui/liquid-glass";

export default function Home() {
  return (
    <main className="fixed inset-0">
      <LiquidGlass
        text={["Liquid", "Glass"]}
        subText="Interactive UI Component"
        tagline="Pure WebGL  •  React  •  Tailwind CSS  —  zero dependencies"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center">
        <p className="rounded-full border border-black/5 bg-white/60 px-4 py-1.5 text-[11px] font-medium tracking-wide text-black/40 backdrop-blur-md">
          Move your cursor &nbsp;·&nbsp; Click for ripples
        </p>
      </div>
    </main>
  );
}
