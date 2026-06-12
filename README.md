# Liquid Glass

An Apple-style liquid glass lens for React. A glass droplet follows your cursor, refracting and magnifying everything beneath it — with chromatic aberration, frosted edges, droplet squash-and-stretch physics, and click ripples.

**Every line of the effect is written from scratch in raw WebGL2.** No three.js, no shader libraries, no runtime dependencies. One file, copy it and own it.

**[Live demo →](https://starknightt.github.io/liquid-glass/)**

## Preview

https://github.com/user-attachments/assets/88729608-3700-4672-addb-dc8a867207f5


Try the [live demo](https://starknightt.github.io/liquid-glass/) — move your cursor around, click for ripples, then take your hands off and watch it drift on its own.

Or run it locally:

```bash
git clone https://github.com/StarKnightt/liquid-glass.git
cd liquid-glass
npm install
npm run dev
```

## Tech Stack

- **Raw WebGL2** — hand-written GLSL shaders, a single fullscreen pass, one draw call per frame
- **React 19** — client component with hooks
- **Next.js 16** — App Router (demo site)
- **Tailwind CSS v4** — styling (demo site)
- **TypeScript** — fully typed props
- **shadcn/ui** — project structure and conventions

## Installation

### One-command install (recommended)

```bash
npx shadcn@latest add https://starknightt.github.io/liquid-glass/r/liquid-glass.json
```

This copies the component directly into your `components/ui/` folder. Zero npm dependencies.

### Manual install

Copy [`liquid-glass.tsx`](src/components/ui/liquid-glass.tsx) into your project:

```
src/components/ui/liquid-glass.tsx
```

That single file is the entire effect.

## Usage

```tsx
import { LiquidGlass } from "@/components/ui/liquid-glass";

export default function Page() {
  return (
    <main className="fixed inset-0">
      <LiquidGlass
        text={["Liquid", "Glass"]}
        subText="Interactive UI Component"
        tagline="Pure WebGL  •  React  •  Tailwind CSS"
      />
    </main>
  );
}
```

The component fills its parent, so give the parent a size (`fixed inset-0`, `h-svh`, etc.).

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `text` | `string[]` | `undefined` | Main heading lines. Each string renders on its own line. |
| `subText` | `string` | `undefined` | Small uppercase label above the heading. |
| `tagline` | `string` | `undefined` | Caption below the heading. |
| `backgroundColor` | `string` | `"#fafafa"` | Background color. Dark colors switch the accent blending automatically. |
| `textColor` | `string` | `"#1d1d1f"` | Text color for all type elements. |
| `accentColors` | `string[]` | 4 soft pastels | Drifting color blobs behind the content. Pass `[]` to disable. |
| `lensRadius` | `number` | `120` | Lens radius in CSS pixels. |
| `magnification` | `number` | `1.12` | How much the lens magnifies. `1` disables. |
| `refraction` | `number` | `0.55` | Edge bending strength, `0`–`1`. |
| `frost` | `number` | `0.18` | Frosted blur amount, `0`–`1`. |
| `className` | `string` | `undefined` | Extra classes for the wrapper. |

All props are optional.

## Examples

### Dark mode

```tsx
<LiquidGlass
  text={["Hello", "World"]}
  subText="Dark Theme"
  tagline="Sleek and minimal"
  backgroundColor="#0a0a0a"
  textColor="#ffffff"
/>
```

### Big clear lens, no frost

```tsx
<LiquidGlass
  text={["Portfolio"]}
  subText="John Doe"
  lensRadius={170}
  magnification={1.2}
  frost={0}
/>
```

### No accent colors, pure monochrome

```tsx
<LiquidGlass text={["Launch", "Soon"]} subText="Coming 2026" accentColors={[]} />
```

## How It Works

1. The typography is rendered onto an offscreen 2D canvas at native pixel ratio and uploaded as a WebGL texture
2. A single fragment shader draws everything: drifting pastel accents, the page content, and the lens
3. The lens is a signed-distance-field dome — its 3D normal drives refraction, magnification, chromatic aberration, a specular highlight, fresnel rim light, and a drop shadow
4. A spring simulation on the CPU gives the lens its liquid feel: it lags behind the cursor, stretches in the direction of motion, and wobbles like a droplet when it stops
5. Clicks spawn travelling ripple wave packets that distort the whole page
6. When idle, the lens drifts on a slow Lissajous path so the scene never looks frozen

No libraries involved — the entire effect is ~250 lines of TypeScript and ~150 lines of GLSL, all in this repo, all MIT.

## Customization

The shader constants are easy to tweak inside `liquid-glass.tsx`:

```glsl
float wave = sin(x * 6.2831) * exp(-x * x * 3.0);  // ripple shape
float spec = pow(ndh, 90.0) * 0.9;                  // highlight tightness
glass = mix(vec3(lum), glass, 1.18);                // saturation pop
```

And the feel constants in the frame loop:

```ts
vx += (tx - px) * 130 * dt;   // spring stiffness — higher = snappier
vx *= Math.exp(-14 * dt);     // damping — lower = more overshoot
```

## Browser Support

Works in all modern browsers that support WebGL2:

- Chrome / Edge 56+
- Firefox 51+
- Safari 15+
- Mobile Safari / Chrome on iOS and Android

If WebGL2 is unavailable, the component gracefully falls back to static typography. Honors `prefers-reduced-motion`.

## License

MIT — free for personal and commercial use.
