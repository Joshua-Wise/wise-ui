# wise-ui

A shared look for admin dashboards: colors, app frame, sign-in page and
[shadcn/ui](https://ui.shadcn.com) components, for React 19 and Tailwind 4,
with a plain-HTML version for server-rendered apps.
Light and dark, one accent color per app. First used by
[Doris](https://github.com/Joshua-Wise/doris-dhcp).

## Install

For a Vite app with `@vitejs/plugin-react` and `@tailwindcss/vite`. Pin a tag:

```json
"dependencies": {
  "wise-ui": "github:Joshua-Wise/wise-ui#v0.6.1",
  "lucide-react": "^1.94.0",
  "radix-ui": "^1.9.1",
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-router-dom": "^7.13.1",
  "sonner": "^2.0.8"
},
"devDependencies": {
  "tailwindcss": "^4.2.1",
  "tw-animate-css": "^1.5.0"
}
```

List the React packages in the app: since 0.4.0 they are optional peer
dependencies, so `npm install` no longer adds them for you (apps without React
then install none of them). Three more are needed only for one piece each:

| Package | Needed for |
| --- | --- |
| `cmdk` | `CommandMenu`, `components/ui/command` |
| `@tanstack/react-table` | `DataTable` |
| `@react-oauth/google` | `GoogleSignInButton` |

A missing one shows up as a build error naming the package.

In the app's stylesheet (`src/index.css`):

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "wise-ui/theme.css";
@source "../node_modules/wise-ui/src";
```

The `@source` line is required. Tailwind skips `node_modules` on its own, and
the components would be missing styles. The path is relative to the stylesheet.

The package ships its source; the app's Vite compiles it.

## Use

```jsx
// app.config.js
import { ServerIcon } from 'lucide-react'
import { defineAppConfig } from 'wise-ui/config'

export default defineAppConfig({
  name: 'My App',
  icon: ServerIcon,
  accent: { light: 'oklch(0.52 0.12 195)', dark: 'oklch(0.7 0.12 195)' },
  themeStorageKey: 'my-app-theme',
})
```

```jsx
// main.jsx, inside your router
<ThemeProvider config={appConfig}>
  <AppShell
    navGroups={[{ label: 'Main', items: [{ to: '/', label: 'Home', icon: HomeIcon, end: true }] }]}
    headerActions={<ThemeToggle />}
  >
    <Page>
      <PageHeader title="Home" />
      <SectionCard title="Servers">…</SectionCard>
    </Page>
  </AppShell>
</ThemeProvider>
```

| Import | |
|---|---|
| `wise-ui/config` | `defineAppConfig` |
| `wise-ui/layout/ThemeProvider` | `ThemeProvider`, `useTheme`, `useAppConfig` |
| `wise-ui/layout/AppShell` | Sidebar, header and page frame. Its props are described in the file |
| `wise-ui/layout/PageHeader` | `PageHeader` (default), `Page` |
| `wise-ui/layout/CommandMenu` | `CommandMenu` (default, Cmd/Ctrl+K), `SearchButton` |
| `wise-ui/layout/*` | `Alert`, `BrandMark`, `ConfirmDialog`, `DataTable`, `SearchInput`, `SectionCard`, `StatTile`, `StatusBadge`, `ThemeToggle`, `UserMenu` (all default exports) |
| `wise-ui/auth/*` | `AuthLayout`, `GoogleSignInButton`, `GoogleSignInLink` (default exports) |
| `wise-ui/components/ui/*` | shadcn/ui: badge, button, card, checkbox, command, dialog, dropdown-menu, input, label, native-select, popover, select, separator, sheet, sidebar, skeleton, sonner, switch, table, tabs, textarea, tooltip |
| `wise-ui/hooks/use-mobile` | `useIsMobile` |

## TypeScript

Every import has type declarations, so a TypeScript app needs no shim. They
are plain `.d.ts` files next to the source, found through `exports`; there is
no build step, and JavaScript apps are unaffected. Set `moduleResolution` to
`bundler` (Vite's default template does).

```ts
import type { AppConfig } from 'wise-ui/config'
import type { NavGroup } from 'wise-ui/layout/AppShell'
import type { ButtonProps } from 'wise-ui/components/ui/button'
```

Components built on Radix, cmdk, sonner or TanStack Table take their props
from those packages' own types.

## Alerts and stat tiles

`Alert` is a message in a box. `status` is `success`, `warning`, `destructive`
or `info`, the same words as `StatusBadge`; without one it is a plain card.
`icon` (a Lucide component) and `title` are optional. A destructive alert has
`role="alert"`, the others `role="status"`.

```jsx
import Alert from 'wise-ui/layout/Alert'

<Alert status="warning" icon={TriangleAlertIcon} title="db-01 is at 85% disk">
  Free some space before the next backup.
</Alert>
```

`StatTile` is one number on a card. `hint` is text or any node, such as a
trend; `icon` and its `status` tint (the four above, or `primary` for the
accent) are optional.

```jsx
import StatTile from 'wise-ui/layout/StatTile'

<StatTile label="Servers" value={5} hint="2 added this month" icon={ServerIcon} status="primary" />
```

## App config

One object describes the app. The shell, sign-in page and page title read it;
your own components can too, with `useAppConfig()`.

| Setting | |
|---|---|
| `name` | Required. App name in the sidebar, sign-in page and page title |
| `themeStorageKey` | Required. localStorage key for the user's theme choice; unique per app |
| `tagline` | Line under the name |
| `icon` | A Lucide component, shown on an accent tile, or an image URL (such as an imported SVG), shown as is |
| `accent` | A CSS color, or `{ light, dark, foreground }`. Without it the app is blue |
| `version` | Shown at the bottom of the sign-in page |
| `orgName` | Shown next to the version. Take it from a build variable such as `VITE_ORG_NAME`, never hard-code it |
| `defaultTheme` | `light`, `dark` or `system` (default) |

The favicon is the exception: it stays in the app's `index.html`.

**Accent.** It drives `--primary`, `--sidebar-primary`, `--ring`,
`--sidebar-ring`, `--chart-1` and the sign-in glow. Links use it as a text
color, so it has to be readable on both backgrounds: give a deeper `light` and
a brighter `dark` shade. Avoid red, amber and green, which look like status
colors. If the accent is close to another `--chart-*` color, change that one
in the app's stylesheet, after the imports.

Text on the accent is picked automatically: near-white, or near-black when the
accent's OKLCH lightness is above 0.65. That gives at least 3:1 contrast, not
always the 4.5:1 small text should have. Set `foreground` to choose it
yourself; it applies in both themes. The automatic pick needs Chrome 119,
Safari 18, Firefox 128 or newer.

## Theme rules

`theme.css` is the only place colors, radius and fonts are defined.

**Contract.** shadcn/ui's standard variables, plus `--success`, `--warning` and
`--info` (each with `-foreground`). Style with the matching classes:
`bg-card`, `text-muted-foreground`, `border-border`, `text-success`,
`bg-warning/10`. Never use raw palette classes (`slate-500`, `blue-600`) or hex.
Pick a status color by meaning, and use `StatusBadge` for status pills.

**Light and dark.** `:root` is light; a `dark` class on `<html>` switches to
dark. `ThemeProvider` sets it from the user's light/dark/system choice.

**Icons.** Lucide only: 16px inline, 20px in navigation, default stroke width.

## Sign-in page

`AuthLayout` is the full-page sign-in screen: dot grid, accent glow, card,
footer. Children are the sign-in controls: Google button, API key form, errors.
Two optional props replace what the app config gives: `tagline`, and `footer`
(text or a node).

`GoogleSignInButton` (`onSuccess`, `onError`) is Google's button sized to its
container and matched to light or dark. Use it instead of `GoogleLogin`, which
shows a white box on dark pages. It needs a `GoogleOAuthProvider` above it.

```jsx
<AuthLayout tagline="Sign in to continue">
  <GoogleSignInButton onSuccess={login} onError={showError} />
</AuthLayout>
```

`GoogleSignInLink` (`href`) is for apps whose server runs the OAuth redirect:
a link styled as a button, with Google's mark. It needs no provider and no
`@react-oauth/google`.

```jsx
<AuthLayout>
  <GoogleSignInLink href={`/api/auth/login?next=${encodeURIComponent(next)}`} />
</AuthLayout>
```

## Apps without React

For server-rendered apps (Jinja, Go templates, Fastify + HTMX). The `html/`
folder has the same frame and sign-in screen as plain CSS classes and two small
scripts, on top of [Basecoat](https://basecoatui.com) (shadcn styles for plain
HTML, MIT). [`html/example.html`](html/example.html) and [`example-sign-in.html`](html/example-sign-in.html) show every piece.

### Install

Pin a tag, and add Tailwind and Basecoat. Nothing else is needed: React and the
other packages the React components use are optional, and npm leaves them out.

```json
"devDependencies": {
  "wise-ui": "github:Joshua-Wise/wise-ui#v0.6.1",
  "basecoat-css": "^1.5.1",
  "tailwindcss": "^4.3.5",
  "@tailwindcss/cli": "^4.3.5"
}
```

The app's stylesheet, built with
`tailwindcss -i src/styles.css -o public/app.css --minify`:

```css
@import "tailwindcss";
@import "basecoat-css";
@import "wise-ui/theme.css";
@import "wise-ui/html/shell.css";
@source "./";  /* your templates */

:root {
  --brand: oklch(0.541 0.247 293.009);      /* light background */
  --brand-dark: oklch(0.606 0.25 292.717);  /* dark background */
}
```

No `@source` for wise-ui is needed: `shell.css` uses only its own classes.

Copy these into the app's static folder at build time:
`node_modules/basecoat-css/dist/js/basecoat.min.js`,
`node_modules/basecoat-css/dist/js/sidebar.min.js` and
`node_modules/wise-ui/html/wise-ui.js`.

### Theme

Inline `html/theme-boot.js` in `<head>`, before the stylesheet, so the page
never flashes the wrong theme. It reads the saved choice (`light`, `dark` or
`system`) and sets the `dark` class. With a CSP, allow it by hash rather than
`unsafe-inline`:

```
script-src 'self' 'sha256-1HlB3J/79FIryJlmE6TKTK0gjC/GtwCuYapYD8njDBE='
```

The hash is for the file exactly as shipped (no trailing newline). If you paste
it into a template, compute the hash from what you serve, and add a test that
the two match.

`<html>` configures both scripts:

```html
<html lang="en" data-theme-key="myapp-theme" data-default-theme="system">
<head>
  <script>/* contents of wise-ui/html/theme-boot.js */</script>
  <link rel="stylesheet" href="/static/app.css">
  <script src="/static/basecoat.min.js" defer></script>
  <script src="/static/sidebar.min.js" defer></script>
  <script src="/static/wise-ui.js" defer></script>
</head>
```

`data-theme-key` is the localStorage key (default `theme`); keep an existing
key so people's choice carries over. `data-default-theme` applies until they
pick one.

### Frame

Basecoat's sidebar plus `wise-*` classes. The element after the sidebar gets
its margin.

```html
<aside class="sidebar wise-sidebar" id="app-sidebar" data-side="left" aria-hidden="false">
  <nav aria-label="Main">
    <header>
      <a href="/" class="wise-brand">
        <span class="wise-brand-mark size-8"><svg><!-- Lucide icon --></svg></span>
        <span><span class="wise-brand-name">Example App</span>
              <span class="wise-brand-tagline">Admin</span></span>
      </a>
    </header>
    <section>
      <div role="group" aria-labelledby="nav-main">
        <h3 id="nav-main">Main</h3>
        <ul>
          <li><a href="/" aria-current="page"><svg>…</svg><span>Dashboard</span></a></li>
        </ul>
      </div>
    </section>
    <footer><!-- the user and sign-out --></footer>
  </nav>
</aside>
<div>
  <header class="wise-header">
    <button type="button" class="btn" data-variant="ghost" data-size="icon"
            data-sidebar-toggle aria-controls="app-sidebar" aria-label="Toggle sidebar">…</button>
    <span class="wise-header-title">Example App</span>
    <div class="wise-header-actions"><!-- theme menu --></div>
  </header>
  <main class="wise-page">
    <div class="wise-page-header">
      <div><h1>Dashboard</h1><p>Optional description.</p></div>
      <!-- optional actions, e.g. a button -->
    </div>
    …
  </main>
</div>
```

`data-sidebar-toggle` opens and closes the sidebar named by `aria-controls`.
On phones the sidebar is a drawer, hidden until `sidebar.min.js` runs.

| Class | React equivalent |
| --- | --- |
| `wise-sidebar`, `wise-brand*` | `AppSidebar` |
| `wise-header` | `AppHeader` |
| `wise-page`, `wise-page-header` | `PageLayout`, `PageHeader` |
| `wise-section-card` | `SectionCard` |
| `wise-status` + `data-status="success\|warning\|destructive\|info"` | `StatusBadge` |
| `alert wise-alert` + `data-status` | `Alert` |
| `wise-stat`, `wise-stat-label`, `-value`, `-hint`, `-icon` | `StatTile` |
| `wise-user`, `wise-user-text`, `wise-sign-out`, `wise-avatar` | `UserMenu` |
| `auth-layout wise-auth` and friends | `AuthLayout` |

### Menus

`<details>` opens and closes without a script. `wise-ui.js` adds the rest:
it closes on an outside click, on Escape (focus goes back to the button) and
after a pick, and opening one menu closes the others.

```html
<details class="wise-menu" data-menu>
  <summary class="btn" data-variant="ghost" data-size="icon" aria-label="Theme">…</summary>
  <div class="wise-menu-panel" role="menu">
    <button type="button" role="menuitemradio" data-theme-option="light">Light</button>
    <button type="button" role="menuitemradio" data-theme-option="dark">Dark</button>
    <button type="button" role="menuitemradio" data-theme-option="system">System</button>
  </div>
</details>
```

`data-theme-option` buttons save the choice, set the `dark` class and
`aria-checked`, and follow the system while the choice is `system`. Panels
open below and to the left; `data-side="top"` and `data-align="start"` change
that.

### The user and sign-out

At the foot of the sidebar: avatar, name, email and a sign-out icon. One click
signs out; there is no menu. The second line of `wise-user-text` is optional.

```html
<footer>
  <div class="wise-user">
    <span class="wise-avatar">AR</span>
    <span class="wise-user-text">
      <span>Alex Rivera</span>
      <span>alex@example.com</span>
    </span>
    <a class="wise-sign-out" href="/logout" aria-label="Sign out" data-tooltip="Sign out" data-align="end">
      <svg><!-- Lucide log-out --></svg>
    </a>
  </div>
</footer>
```

To sign out with a POST, use a form in place of the link:

```html
<form method="post" action="/logout">
  <button class="wise-sign-out" aria-label="Sign out" data-tooltip="Sign out" data-align="end"><svg>…</svg></button>
</form>
```

Before 0.5.0 this was a menu. To upgrade, replace the whole
`<details class="wise-menu" data-menu>` in the sidebar footer, the one whose
`<summary>` has `wise-user`, with the `<div class="wise-user">` above. The old
markup keeps working and looking the same until you do.

### Alerts, stat tiles, tabs

Basecoat's `.alert` is neutral or destructive. Add `wise-alert` and a
`data-status` for the other meanings; the whole alert takes the color.

```html
<div class="alert wise-alert" data-status="success">
  <svg><!-- Lucide icon, optional --></svg>
  <h2>Saved</h2>
  <section>The new settings are live.</section>
</div>
```

A stat tile. The hint and the icon are optional; the icon's `data-status` is
`success`, `warning`, `destructive`, `info` or `primary` (the accent).

```html
<div class="wise-stat">
  <div>
    <p class="wise-stat-label">Servers</p>
    <strong class="wise-stat-value">5</strong>
    <p class="wise-stat-hint">2 added this month</p>
  </div>
  <span class="wise-stat-icon" data-status="primary"><svg>…</svg></span>
</div>
```

For tabs that are links (filters, HTMX tabs, pages), use Basecoat's
`nav.tabs`. It needs no script, and `aria-current="page"` marks the current
one. `data-variant="line"` on the `<nav>` gives the underlined kind.

```html
<nav class="tabs" aria-label="Server filter">
  <a href="?role=all" aria-current="page">All</a>
  <a href="?role=web">Web</a>
</nav>
```

Tabs can be buttons too, for HTMX (`hx-get`) or a script. They look the same;
mark the current one with `aria-current="true"`, from the server or by moving
the attribute when a tab is clicked.

```html
<nav class="tabs" data-variant="line" aria-label="Period">
  <button type="button" hx-get="/stats?period=day" hx-target="#stats" aria-current="true">Day</button>
  <button type="button" hx-get="/stats?period=week" hx-target="#stats">Week</button>
</nav>
```

### Dialogs

Basecoat styles a native `<dialog class="dialog">`. `wise-ui.js` opens and
closes it from markup, so a page under a strict CSP needs no inline handlers:
`data-dialog-open="ID"` on a button opens that dialog as a modal, and
`data-dialog-close` closes the dialog the button is in. Escape closes it too.
Add `closedby="any"` to also close on a click outside the box.

```html
<button class="btn" data-variant="destructive" data-dialog-open="delete-dialog">Delete</button>

<dialog class="dialog" id="delete-dialog" closedby="any" aria-labelledby="delete-title">
  <div>
    <header>
      <h2 id="delete-title">Delete backup-01?</h2>
      <p>This can't be undone.</p>
    </header>
    <footer>
      <button type="button" class="btn" data-variant="outline" data-dialog-close>Cancel</button>
      <form method="post" action="/servers/backup-01/delete"><button class="btn" data-variant="destructive">Delete</button></form>
    </footer>
  </div>
</dialog>
```

Basecoat gives the box inside the dialog (the `<div>` above) padding (`p-6`), a
gap between its children (`gap-6`) and a width (`sm:max-w-md`). For content
that brings its own frame, such as a card or a full-width table, add
`p-0 gap-0` to that `<div>`, and `sm:max-w-lg` or wider if it needs the room.

### Forms

Basecoat's `select` is as wide as its content, also inside a `.field`. Add
`w-full` to make it match the inputs around it.

### Sign-in page

```html
<div class="auth-layout wise-auth">
  <div class="auth-layout-card wise-auth-card">
    <div class="auth-layout-icon wise-auth-mark"><svg>…</svg></div>
    <h1>Example App</h1>
    <p>Sign in to continue.</p>
    <div class="wise-auth-body">
      <a class="btn w-full" data-variant="outline" data-size="lg" href="/auth/google">
        <svg class="wise-google-mark" viewBox="0 0 48 48" aria-hidden="true"><!-- Google's "G" --></svg>
        Sign in with Google
      </a>
    </div>
  </div>
  <p class="wise-auth-footer">v1.0.0</p>
</div>
```

Google's "G" is a brand mark, so it is not in Lucide and keeps its own colors.
Copy the `<svg class="wise-google-mark">` from
[`example-sign-in.html`](html/example-sign-in.html).

### Only the colors

`theme.css` also loads straight from a CDN, with no build:

```
https://cdn.jsdelivr.net/gh/Joshua-Wise/wise-ui@v0.6.1/theme.css
```

Only the colors and radius load: browsers ignore the Tailwind parts, so there
are no `bg-card` style classes, and body colors have to come from your own CSS.

## Changing it

- Run `npm run lint`, then try the change in an app: `npm pack` here, and
  `npm install ../wise-ui/wise-ui-<version>.tgz` there.
- Imports inside the package are relative; it has no `@` alias.
- A change to a component's props or exports needs the same change in its
  `.d.ts`, and a new export needs a line in `test/types/exports.tsx`.
  `npm run lint` type-checks that file in strict mode.
- Don't add `build`, `install` or `prepare` scripts. npm would then clone the
  repo and install its dev dependencies in every app.
- No organization names, addresses or hostnames: the repo is public.
- To release: update `CHANGELOG.md`, `version` in `package.json` and the tags in
  this file, commit, then tag `vX.Y.Z`. Never move a tag.

## License

MIT. Dependencies are MIT except `class-variance-authority` (Apache-2.0),
`lucide-react` (ISC) and `tslib` (0BSD), all usable in an MIT project.
