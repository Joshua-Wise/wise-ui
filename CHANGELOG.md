# Changelog

Versions follow [semver](https://semver.org): removing or changing a prop,
export or CSS variable is a major version (a minor one while on 0.x).

## 0.6.1 (2026-12-25)

- New: TypeScript declarations for every React export (`config`, `hooks/*`,
  `auth/*`, `layout/*`, `components/ui/*`). TypeScript apps can delete their
  local `wise-ui` shim. Nothing changes for JavaScript and plain-HTML apps:
  the declarations are `.d.ts` files beside the source, with no build step.

## 0.6.0 (2026-12-25)

Additions only; apps on 0.5.1 can upgrade without changes.

- New, React: `Alert`, a message tinted by `status`, with an optional icon and
  title. It matches the plain-HTML `wise-alert`.
- New, React: `StatTile`, a label, a number, an optional hint and an optional
  tinted icon. It matches the plain-HTML `wise-stat`.
- New, React: `SectionCard` takes `padCells={false}` to leave the cells of the
  tables inside it alone, for a table with its own cell padding such as a
  calendar grid. The default is unchanged.

## 0.5.1 (2026-12-25)

- **Changed, React:** with the sidebar collapsed to icons, the sign-out button
  shows the user's avatar and turns into the sign-out icon on hover and on
  keyboard focus. Its label and tooltip name the user. One click still signs
  out. On a touch screen it shows the sign-out icon all the time, and with
  reduced motion the swap is instant. The expanded row and the props are
  unchanged.

## 0.5.0 (2026-12-24)

Sign-out is one click.

- **Changed, React:** `UserMenu` is no longer a dropdown. It shows the avatar,
  the name, the email under it, and a sign-out icon button that calls
  `onSignOut`. Same props, so apps need no code changes. With the sidebar
  collapsed to icons only the sign-out button shows, with a tooltip.
- **Changed, React:** when the phone drawer opens, focus goes to the drawer
  itself. It used to go to the first button inside, which would now be
  sign-out.
- **Changed, plain HTML:** the user row is a `<div class="wise-user">` with
  `wise-user-text` and a `wise-sign-out` link or form button, in place of the
  `<details>` menu. The README has the new markup. The old markup still works
  and looks as before, so apps can upgrade the pin first and the markup after.

## 0.4.1 (2026-12-24)

- **Changed, plain HTML:** dialog titles are larger and bolder (`text-lg`,
  semibold), the same as the React `DialogTitle`. Basecoat's default is small
  and medium weight. Applies to `.dialog` and `.alert-dialog`; no markup changes.

## 0.4.0 (2026-12-24)

Apps without React no longer install React. Also a chart color fix and
button tabs.

- **Changed, React apps:** `react`, `react-dom`, `react-router-dom`,
  `lucide-react`, `sonner`, `tw-animate-css`, `radix-ui`, `cmdk` and
  `@tanstack/react-table` are now optional peer dependencies, so `npm install`
  no longer adds them. `radix-ui`, `cmdk` and `@tanstack/react-table` used to
  come with wise-ui; add `radix-ui` to the app, `cmdk` if it uses `CommandMenu`,
  and `@tanstack/react-table` if it uses `DataTable`. The README lists the full
  set.
- Apps that use only `theme.css` and `html/` install about 80 fewer packages:
  wise-ui now brings only `cn` and `class-variance-authority`.
- `tailwindcss` is still a required peer dependency.
- **Changed:** `--chart-1` is the accent (`--brand`) in light mode. It was the
  dark-mode accent in both modes, so the first chart color did not match
  buttons and links in light mode. Charts that use `chart-1` change color in
  light mode when an app upgrades (Doris's dashboard charts do). Dark mode is
  unchanged.
- New, plain HTML: `nav.tabs > button`, tabs that are buttons, for HTMX or a
  script. Same look as Basecoat's link tabs; `aria-current="true"` marks the
  current one.
- README: how to remove the padding Basecoat puts inside a dialog.

## 0.3.0 (2026-12-24)

Additions asked for by the apps that moved to 0.2.0. Nothing was removed or
changed, so apps on 0.2.0 can upgrade without changes.

React:

- New shadcn/ui components: `checkbox`, `label`, `native-select`, `popover`,
  `switch`, `tabs`, `textarea`.
- New: `GoogleSignInLink`, "Sign in with Google" as a link, for apps whose
  server runs the OAuth redirect.

Plain HTML:

- New: `wise-alert` with `data-status`, for success, warning, info and
  destructive alerts on Basecoat's `.alert`.
- New: `wise-stat`, a stat tile with a label, a number, a hint and an icon.
- New: `wise-ui.js` opens and closes `<dialog>` from `data-dialog-open` and
  `data-dialog-close`, and closes a `closedby="any"` dialog on a click outside.
- New: `wise-google-mark`, for Google's "G" in a sign-in link.
- README: link tabs with Basecoat's `nav.tabs`, dialogs, and a note on
  full-width selects. The example pages show all of these.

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
