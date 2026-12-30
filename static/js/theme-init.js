// Runs in <head>: adds the saved theme's stylesheet before the page is painted.
// theme-switcher.js handles every change after that.
(function () {
    const known = document.currentScript.dataset.themes.split(' ');
    let theme = null;
    try {
        theme = localStorage.getItem('selectedTheme');
        if (!theme) {
            const cookie = document.cookie.match(/(?:^|; )theme=([^;]+)/);
            theme = cookie && cookie[1];
        }
    } catch (e) {
        // Storage is blocked: stay on the default theme
    }
    if (!theme || theme === 'default' || !known.includes(theme)) return;

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = document.getElementById('main-css').href.replace('main.css', `${theme}.css`);
    link.dataset.theme = theme;
    document.documentElement.classList.add(`theme-${theme}`);
    document.head.appendChild(link);
})();
