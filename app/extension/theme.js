;(function () {
  try {
    var stored = localStorage.getItem('pg-theme')
    var theme =
      stored === 'cipher' || stored === 'cipher-light'
        ? stored
        : window.matchMedia('(prefers-color-scheme: light)').matches
          ? 'cipher-light'
          : 'cipher'
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.style.colorScheme = theme === 'cipher-light' ? 'light' : 'dark'
  } catch (error) {
    /* keep the default theme */
  }
})()
