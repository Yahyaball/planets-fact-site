# Frontend Mentor - Planets fact site solution

![Vue.js](https://img.shields.io/badge/vue.js-%2335495e.svg?style=for-the-badge&logo=vuedotjs&logoColor=%234FC08D)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![VueUse](https://img.shields.io/badge/vueuse-%2335495e.svg?style=for-the-badge&logo=vueuse&logoColor=%234FC08D)
![Frontend Mentor](https://img.shields.io/badge/Frontend_Mentor-%233F54A3.svg?style=for-the-badge&logo=frontendmentor&logoColor=white)

This is a solution to the [Planets fact site challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/planets-fact-site-gazqN8w_f). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- View each planet page and toggle between "Overview", "Internal Structure", and "Surface Geology"
- Navigate between all eight planets from the mobile menu or tablet/desktop navigation bar
- Use the controls with a keyboard, with reduced motion respected and decorative imagery hidden from assistive tech

### Screenshots

| Device  | Viewport | Screenshot                                       |
| ------- | -------- | ------------------------------------------------ |
| Mobile  | 375px    | ![Mobile screenshot](./screenshots/mobile.png)   |
| Tablet  | 768px    | ![Tablet screenshot](./screenshots/tablet.png)   |
| Desktop | 1440px   | ![Desktop screenshot](./screenshots/desktop.png) |

### Links

- Solution URL: [GitHub repository](https://github.com/Yahyaball/planets-fact-site)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties via Tailwind CSS 4 `@theme` and `@utility`
- Flexbox and fluid `clamp()` sizing
- Mobile-first workflow
- [Vue 3](https://vuejs.org/) - Vapor mode (`createVaporApp`, `<script setup vapor>`)
- [Vue Router 5](https://router.vuejs.org/) - data-driven routes and `vue-router/experimental/vapor` components
- [TypeScript](https://www.typescriptlang.org/) - typed props, data inference, and `VaporComponent` declarations
- [Vite 8](https://vite.dev/) - build tool and `import.meta.glob` asset discovery
- [Tailwind CSS 4](https://tailwindcss.com/) - styling, design tokens, and typographic presets
- [VueUse](https://vueuse.org/) - `useMediaQuery`, `useScrollLock`, `onKeyStroke`
- [vite-plugin-svg-sfc](https://github.com/jpkleemans/vite-plugin-svg-sfc) - SVGs as Vapor components (`?component`)

### What I learned

#### 1. Vapor mode is a different runtime, not just a compiler flag

The app boots with `createVaporApp()` so the Virtual DOM runtime never ships. Because `createRouter()` does not register VDOM components in a Vapor app, the experimental Vapor `<RouterLink>` and `<RouterView>` are registered manually:

```ts
import { createVaporApp, type VaporComponent } from 'vue'
import { RouterLink, RouterView } from 'vue-router/experimental/vapor'

const app = createVaporApp(App as unknown as VaporComponent)

app.use(router)
app.component('RouterLink', RouterLink)
app.component('RouterView', RouterView)
app.mount('#app')
```

Vapor supports template-only SFCs and `<script setup>`, so every template uses `<script setup lang="ts" vapor>`. `App.vue` keeps its state composables in a standard script block alongside the Vapor template block. The smaller API surface is the trade-off: Options API patterns, `getCurrentInstance()`, and VDOM-only features are not available. Vue Router's Vapor components are still experimental, so the Router version and Vapor registration need to be checked together on every build.

#### 2. One view and one JSON file can drive all eight planet routes

Instead of duplicating eight page components, `planetData` generates the routes and each route passes its planet object as a prop:

```ts
const planetRoutes = planetData.map((p) => ({
  path: `/${p.name.toLowerCase()}`,
  name: p.name,
  component: PlanetView,
  meta: { title: p.name },
  props: { p },
}))
```

A catch-all route renders the 404 page, and `/` redirects to Earth. Route metadata drives `document.title` during navigation. Keeping one `PlanetView` also means the selected information tab stays in local state when switching planets, which is a deliberate UX decision rather than accidental state reuse.

#### 3. JSON-driven images need explicit Vite glob handling

`data.json` stores paths rather than imported modules, so `import.meta.glob` builds filename-to-module maps at compile time. SVGs are imported eagerly as Vapor components with `?component`; geology PNGs are imported as URLs:

```ts
const planetSvgModules = import.meta.glob<VaporComponent>('/src/assets/images/*.svg', {
  eager: true,
  query: '?component',
  import: 'default',
})

const filename = (path: string) => path.slice(path.lastIndexOf('/') + 1)
```

`vite-plugin-svg-sfc` is configured with `responsive: false` and SVGO's `removeDimensions`, so the SVG's intrinsic dimensions do not fight the Tailwind `clamp()` width classes. That keeps each planet's size responsive without per-planet image components.

#### 4. Tailwind only sees complete class strings

Planet colors, active underlines, and image widths live in a typed `planetStyle` lookup. The underline deliberately repeats the full static utility class:

```ts
Mercury: {
  color: 'bg-sky-400',
  underline: 'after:bg-sky-400',
  size: 'w-[clamp(6.938rem,2.584rem+18.575vw,11.5rem)] lg:w-[clamp(12.875rem,-0.048rem+20.192vw,18.125rem)]',
}
```

An earlier version assembled classes like `` `after:bg-${color}` `` at runtime. That looked correct in the template but produced no CSS because Tailwind scans source files for complete class names. Moving the complete strings into `planetStyle.ts` and verifying the generated `after:bg-*` rules in the build output fixed the missing active indicators.

#### 5. Mobile navigation needs scroll, `inert`, and focus choreography

The mobile drawer combines several small behaviors: VueUse's `useScrollLock(document.documentElement)` stops page scrolling, the app wrapper gets `:inert="isMobileMenuOpen"` so background content leaves the tab order, and the drawer closes on route changes and link clicks. The Escape handler is guarded so it only acts while the menu is open, then returns focus to the toggle:

```ts
onKeyStroke('Escape', (e) => {
  if (!props.open) return
  e.preventDefault()
  emit('update:open', false)
  hamburgerButton.value?.focus()
})
```

The drawer also uses `translateX` transitions only when `prefers-reduced-motion: no-preference`, so reduced-motion users get an instant open/close.

The information controls use the same principle of matching semantics to behavior. They originally used `role="tab"`/`aria-selected` without arrow-key navigation or roving tabindex, which is an incomplete tab pattern. They now form a labeled group of `aria-pressed` toggle buttons. Decorative planet artwork and icon SVGs are `aria-hidden="true"`, and redundant `aria-live` regions were removed. The remaining accessibility work is tracked below.

#### 6. Transitions are keyed to state and disabled at the source

The active view drives both the image and the transition name. Switching to "Internal Structure" keys the image to `internal` and uses `wipe-left`; switching back uses `wipe-right`. The direction computed from the tab decides which CSS clip-path animation plays, and the `Transition` wraps only the image layer so the surrounding text and buttons do not move. The geology overlay uses its own scale transition and a `linear()` easing curve.

Each transition is defined inside a reduced-motion media query rather than being shortened after the fact:

```css
@media (prefers-reduced-motion: no-preference) {
  transition: clip-path 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: clip-path;
}
```

With reduced motion enabled, state changes happen immediately and no transform, opacity, or clip-path animation runs.

### Continued development

- **Complete keyboard/tab behavior** — either add arrow-key navigation, roving tabindex, and `tabpanel` wiring for a full WAI-ARIA tabs pattern, or keep the simpler pressed-button group and document it. Add explicit `:focus-visible` styles and test them on the dark palette.
- **Accessibility polish** — increase the mobile hamburger hit area and improve its contrast, and test the scroll lock on a real iOS device. Add automated `axe` checks in CI so ARIA and contrast regressions are caught.
- **Deployment** — add a host-specific SPA rewrite/fallback for `createWebHistory` (plus Vite `base` if hosting under a subpath), then replace the placeholder live site URL.
- **Automated tests** — cover route generation, the 404 fallback, pressed-state switching, mobile menu focus return, and scroll locking with Vitest and Playwright.
- **Persist view state** — mirror the selected information view in the URL or storage if deep-linking to a planet's structure or geology view is useful.
- **Nuxt version** — rebuild the same data-driven planet site in Nuxt to compare file-based routing, SSR/SSG, and metadata handling against this Vapor SPA.

### Useful resources

- [Vue 3 docs](https://vuejs.org/) - Composition API, `<script setup>`, and component fundamentals.
- [Vue Router: Vapor Mode](https://router.vuejs.org/experimental/vapor) - How Vapor apps register `RouterLink` and `RouterView`.
- [VueUse](https://vueuse.org/) - `useMediaQuery`, `useScrollLock`, and `onKeyStroke` removed boilerplate from the responsive and menu behavior.
- [Tailwind CSS 4: `@theme`](https://tailwindcss.com/docs/theme) - Design tokens without a config file.
- [Vite: Glob Import](https://vite.dev/guide/features.html#glob-import) - Building filename-to-asset maps with `import.meta.glob`.
- [vite-plugin-svg-sfc](https://github.com/jpkleemans/vite-plugin-svg-sfc) - Importing SVGs as Vapor components.
- [MDN: `prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) - Gating transitions at the definition level.
- [MDN: `inert`](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inert) - Removing background content from interaction while the menu is open.
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/) - When a tab pattern is warranted and what it requires.
- [web.dev: Learn Accessibility](https://web.dev/learn/accessibility/introduction) - A structured starting point beyond this project.

### AI Collaboration

**Tool:** [opencode](https://opencode.ai) (DeepSeek V4 Flash Free) as a paired mentor.

**How I used it:**

- **Concept coaching** — how Vue Vapor mode differs from the virtual-DOM build, why Vite needs explicit `?component` and `?url` glob handling, and why runtime-built Tailwind classes do not generate CSS.
- **Debugging loops** — traced missing active underlines to Tailwind's static class scan, fixed the 404 page's nested link/button, and tightened mobile scroll locking, Escape handling, and focus return.
- **Audits** — reviewed component boundaries, route structure, and accessibility semantics including toggle-group labels, `aria-pressed`, decorative SVG handling, and reduced-motion behavior.
- **Verification** — re-ran `vue-tsc` and production builds, inspected generated CSS for the `after:bg-*` and `aria-pressed` variants, and captured README screenshots from the production build.

**What worked:**

- **Reproduce before fixing.** Inspecting the rendered page and generated CSS beat guessing at ARIA or styling fixes.
- **One instruction → one checkpoint.** Every change stayed small enough to type-check and verify before moving on.
- **Learner does the typing.** Hints and trade-offs came from the AI; the code was written by me, so I can explain every component.
- **Document scope honestly.** Deferring a full tabs pattern and automated accessibility checks is better than shipping half-implemented keyboard behavior.

**What didn't:**

- Assuming dynamic Tailwind class strings would compile — they fail silently and leave no trace in the CSS bundle.
- Treating ARIA roles as a rename — using `role="tab"` without arrow-key and roving-focus support creates a promise the UI does not keep.
- Relying on a desktop browser for touch behavior — iOS scroll locking still needs a real-device pass.

**Rule of thumb I'd keep:** treat AI output as a _hypothesis_. TypeScript, a production build, generated CSS, and a real device are the judges.

## Author

- Frontend Mentor - [@Yahyaball](https://www.frontendmentor.io/profile/Yahyaball)
