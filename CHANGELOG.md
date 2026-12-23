# Changelog

Versions follow [semver](https://semver.org): removing or changing a prop,
export or CSS variable is a major version (a minor one while on 0.x).

## 0.2.0 (2026-12-23)

Adds the plain-HTML version, for server-rendered apps on Tailwind and
[Basecoat](https://basecoatui.com). Nothing in the React part changed, so apps
on 0.1.0 can upgrade without changes or stay where they are.

- New: `html/theme-boot.js`, the inline script that sets the `dark` class
  before the first paint. Its CSP hash is in the README.
- New: `html/wise-ui.js`: the light/dark/system menu, the sidebar toggle, and
  closing `<details>` menus on an outside click, Escape or a pick.
- New: `html/shell.css`: the sidebar, header, page, section card, status
  badge, menus, user button and sign-in screen as `wise-*` classes on top of
  Basecoat.
- New: `html/example.html` and `html/example-sign-in.html`, every piece on two pages.
- The README's "Apps without React" section is rewritten around these.

## 0.1.0 (2026-12-22)

- First version, moved out of [Doris](https://github.com/Joshua-Wise/doris-dhcp):
  `theme.css`, the layout components, the sign-in page and Google button,
  shadcn/ui primitives and `useIsMobile`.
- New: `defineAppConfig` checks the app config.
