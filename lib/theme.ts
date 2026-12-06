export type Theme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'theme'

// runs inline in <head> before first paint so a saved light choice never
// flashes dark first; kept as a string because it can't wait for React.
// Dark is the default — light only when the visitor has picked it.
export const THEME_INIT_SCRIPT = `(function(){var t='dark';try{if(localStorage.getItem('${THEME_STORAGE_KEY}')==='light')t='light'}catch(e){}document.documentElement.dataset.theme=t})()`

export const getTheme = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

/** flip (or set) the theme with a short colour cross-fade, and remember it */
export function setTheme(next: Theme = getTheme() === 'dark' ? 'light' : 'dark') {
  const root = document.documentElement
  root.classList.add('theme-switching')
  root.dataset.theme = next
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next)
  } catch {
    // private mode etc. — the choice just won't persist
  }
  window.setTimeout(() => root.classList.remove('theme-switching'), 550)
}
