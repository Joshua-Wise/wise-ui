# wise-ui

A shared look for admin dashboards: colors, app frame, sign-in page and
[shadcn/ui](https://ui.shadcn.com) components, for React 19 and Tailwind 4.
Light and dark, one accent color per app. First used by
[Doris](https://github.com/Joshua-Wise/doris-dhcp).

## Install

For a Vite app with `@vitejs/plugin-react` and `@tailwindcss/vite`. Pin a tag:

```json
"dependencies": {
  "wise-ui": "github:Joshua-Wise/wise-ui#v0.1.0"
}
```

`npm install` adds the peer dependencies too. `@react-oauth/google` is optional:
install it only if you use the Google button.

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
| `wise-ui/layout/*` | `BrandMark`, `ConfirmDialog`, `DataTable`, `SearchInput`, `SectionCard`, `StatusBadge`, `ThemeToggle`, `UserMenu` (all default exports) |
| `wise-ui/auth/*` | `AuthLayout`, `GoogleSignInButton` (default exports) |
| `wise-ui/components/ui/*` | shadcn/ui: badge, button, card, command, dialog, dropdown-menu, input, select, separator, sheet, sidebar, skeleton, sonner, table, tooltip |
| `wise-ui/hooks/use-mobile` | `useIsMobile` |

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

## Apps without React

`theme.css` works on its own, for Jinja and other server-rendered apps:

```
https://cdn.jsdelivr.net/gh/Joshua-Wise/wise-ui@v0.1.0/theme.css
```

- **With a Tailwind 4 build** (best): save the file in the app and
  `@import "./theme.css";` after `tailwindcss` and
  [Basecoat](https://basecoatui.com) (shadcn styles for plain HTML), which reads
  the same variables.
- **Linked directly in the page:** only the colors and radius load. Browsers
  ignore the Tailwind parts, so there are no `bg-card` style classes, and body
  colors have to come from your own CSS.

Set `--brand`, `--brand-dark` and optionally `--brand-foreground` on `:root`,
after `theme.css`. Set the `dark` class in a small inline script in `<head>` to
avoid a flash. No app has used this path yet.

## Changing it

- Run `npm run lint`, then try the change in an app: `npm pack` here, and
  `npm install ../wise-ui/wise-ui-<version>.tgz` there.
- Imports inside the package are relative; it has no `@` alias.
- Don't add `build`, `install` or `prepare` scripts. npm would then clone the
  repo and install its dev dependencies in every app.
- No organization names, addresses or hostnames: the repo is public.
- To release: update `CHANGELOG.md`, `version` in `package.json` and the tags in
  this file, commit, then tag `vX.Y.Z`. Never move a tag.

## License

MIT. Dependencies are MIT except `class-variance-authority` (Apache-2.0),
`lucide-react` (ISC) and `tslib` (0BSD), all usable in an MIT project.
