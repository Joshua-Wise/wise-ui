const THEMES = ['light', 'dark', 'system']

/**
 * Describes an app to ThemeProvider. Checks the settings that would otherwise
 * fail quietly, and gives editors completion.
 *
 * @param {object} config
 * @param {string} config.name App name: sidebar, sign-in page, page title
 * @param {string} config.themeStorageKey localStorage key for the user's theme choice, unique per app
 * @param {string} [config.tagline] Line under the name
 * @param {string | import('react').ElementType} [config.icon] Lucide component, or an image URL
 * @param {string | { light: string, dark?: string, foreground?: string }} [config.accent] CSS color(s); blue if left out
 * @param {string} [config.version] Shown at the bottom of the sign-in page
 * @param {string} [config.orgName] Shown next to the version
 * @param {'light' | 'dark' | 'system'} [config.defaultTheme] Defaults to 'system'
 */
export function defineAppConfig(config) {
  for (const key of ['name', 'themeStorageKey']) {
    if (!config[key]) throw new Error(`wise-ui: the app config needs a ${key}`)
  }
  if (config.defaultTheme && !THEMES.includes(config.defaultTheme)) {
    throw new Error(`wise-ui: defaultTheme must be one of ${THEMES.join(', ')}`)
  }
  return config
}
