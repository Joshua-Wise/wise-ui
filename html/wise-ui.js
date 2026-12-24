/*
 * wise-ui for server-rendered pages: the theme menu, <details> menus and
 * dialogs.
 * Load it with `defer`. Pages work without it, except that the theme
 * choice can't change and data-dialog-open buttons do nothing. See "Apps without React" in README.md.
 *
 * Theme. theme-boot.js, inlined in <head>, sets the `dark` class before
 * the first paint. This file handles the choice afterwards:
 *   <html data-theme-key="my-app-theme" data-default-theme="system">
 *   <button data-theme-option="light">…</button>   (and "dark", "system")
 * The chosen option gets aria-checked="true". While the choice is
 * "system", the page follows the operating system as it changes.
 *
 * Sidebar. A <button data-sidebar-toggle aria-controls="ID"> opens and
 * closes Basecoat's sidebar with that id (needs Basecoat's basecoat.js
 * and sidebar.js).
 *
 * Menus. A <details data-menu> closes when you click outside it, press
 * Escape, or pick an item inside it; opening one closes the others.
 *
 * Dialogs. <button data-dialog-open="ID"> opens the <dialog> with that id
 * as a modal, and <button data-dialog-close> closes the one it is in. A
 * <dialog closedby="any"> also closes on a click outside its box, in
 * browsers that don't do that themselves yet.
 */
(function () {
  'use strict'

  var root = document.documentElement
  var THEMES = ['light', 'dark', 'system']
  var key = root.getAttribute('data-theme-key') || 'theme'
  var dark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null

  function stored() {
    var value = null
    try {
      value = localStorage.getItem(key)
    } catch (e) {
      // Storage blocked: fall back to the default
    }
    if (THEMES.indexOf(value) >= 0) return value
    var fallback = root.getAttribute('data-default-theme')
    return THEMES.indexOf(fallback) >= 0 ? fallback : 'system'
  }

  function apply(choice) {
    var resolved = choice === 'system' ? (dark && dark.matches ? 'dark' : 'light') : choice
    root.classList.toggle('dark', resolved === 'dark')
    var options = document.querySelectorAll('[data-theme-option]')
    for (var i = 0; i < options.length; i++) {
      var on = options[i].getAttribute('data-theme-option') === choice
      options[i].setAttribute('aria-checked', on ? 'true' : 'false')
    }
  }

  function setTheme(choice) {
    try {
      localStorage.setItem(key, choice)
    } catch (e) {
      // Storage blocked: the choice lasts until the page is left
    }
    apply(choice)
  }

  function openMenus() {
    return document.querySelectorAll('details[data-menu][open]')
  }

  function init() {
    apply(stored())
    if (dark) {
      var follow = function () {
        if (stored() === 'system') apply('system')
      }
      if (dark.addEventListener) dark.addEventListener('change', follow)
      else if (dark.addListener) dark.addListener(follow)
    }

    var pressed = null
    document.addEventListener('mousedown', function (event) {
      pressed = event.target
    })

    document.addEventListener('click', function (event) {
      // <button data-sidebar-toggle aria-controls="app-sidebar">: Basecoat's
      // sidebar script gives the sidebar a toggle() but leaves calling it to us
      var trigger = event.target.closest('[data-sidebar-toggle]')
      if (trigger) {
        var sidebar = document.getElementById(trigger.getAttribute('aria-controls'))
        if (sidebar && typeof sidebar.toggle === 'function') sidebar.toggle()
      }
      var opener = event.target.closest('[data-dialog-open]')
      if (opener) {
        var dialog = document.getElementById(opener.getAttribute('data-dialog-open'))
        if (dialog && typeof dialog.showModal === 'function' && !dialog.open) dialog.showModal()
      }
      var closer = event.target.closest('[data-dialog-close]')
      if (closer) {
        var parent = closer.closest('dialog')
        if (parent) parent.close()
      }
      // A click on the <dialog> itself is a click on its backdrop
      // (and so was the press, or it is the end of a drag that began inside)
      if (event.target === pressed && pressed.matches('dialog[closedby="any"]') && pressed.open) pressed.close()
      var option = event.target.closest('[data-theme-option]')
      if (option) {
        event.preventDefault()
        setTheme(option.getAttribute('data-theme-option'))
      }
      var menus = openMenus()
      for (var i = 0; i < menus.length; i++) {
        var menu = menus[i]
        var inside = menu.contains(event.target)
        // An item inside the panel was picked: close the menu as well
        var picked = inside && !menu.querySelector('summary').contains(event.target) &&
          event.target.closest('a, button, [role^="menuitem"]')
        if (!inside || picked) menu.removeAttribute('open')
      }
    })

    // Opening a menu closes the others
    document.addEventListener('toggle', function (event) {
      var menu = event.target
      if (!menu.matches || !menu.matches('details[data-menu]') || !menu.open) return
      var menus = openMenus()
      for (var i = 0; i < menus.length; i++) {
        if (menus[i] !== menu && !menus[i].contains(menu)) menus[i].removeAttribute('open')
      }
    }, true)

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return
      var menus = openMenus()
      for (var i = 0; i < menus.length; i++) {
        menus[i].removeAttribute('open')
        if (menus[i].contains(document.activeElement)) menus[i].querySelector('summary').focus()
      }
    })
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init)
  else init()
})()
