/*
 * Theme switcher.
 *
 * Every theme is one stylesheet in /css named after its id (ocean -> ocean.css).
 * "default" is main.css on its own. The saved theme is first applied by the inline
 * script in baseof.html, so the page never flashes the wrong colours.
 *
 * To add a theme: create static/css/<id>.css, list it under [[params.themes]] in
 * config.toml, and add a .theme-preview-<id> swatch to main.css.
 */
class ThemeSwitcher {
    constructor() {
        this.switcher = document.querySelector('.theme-switcher');
        this.toggle = document.getElementById('theme-toggle');
        this.dropdown = document.getElementById('theme-dropdown');
        this.options = [...document.querySelectorAll('.theme-option')];

        const loaded = this.loadedStylesheets()[0];
        this.currentTheme = loaded ? loaded.dataset.theme : 'default';

        this.bindEvents();
        this.updateActiveTheme();
    }

    bindEvents() {
        this.toggle.addEventListener('click', () => {
            this.setOpen(!this.dropdown.classList.contains('active'));
        });

        this.options.forEach(option => {
            option.addEventListener('click', () => {
                this.setTheme(option.dataset.theme);
                this.setOpen(false);
                this.toggle.focus();
            });
        });

        document.addEventListener('click', event => {
            if (!this.switcher.contains(event.target)) this.setOpen(false);
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && this.dropdown.classList.contains('active')) {
                this.setOpen(false);
                this.toggle.focus();
            }
        });
    }

    setOpen(open) {
        this.dropdown.classList.toggle('active', open);
        this.toggle.setAttribute('aria-expanded', String(open));
    }

    setTheme(theme) {
        if (theme === this.currentTheme) return;
        this.currentTheme = theme;
        this.swapStylesheet(theme);
        this.storeTheme(theme);
        this.updateActiveTheme();
        document.dispatchEvent(new CustomEvent('themeChange', { detail: { theme } }));
    }

    loadedStylesheets() {
        return [...document.querySelectorAll('link[data-theme]')];
    }

    // The old theme stays in place until the new one has loaded.
    swapStylesheet(theme) {
        const previous = this.loadedStylesheets();
        const finish = () => {
            previous.forEach(link => link.remove());
            const root = document.documentElement;
            [...root.classList].filter(name => name.startsWith('theme-')).forEach(name => root.classList.remove(name));
            if (theme !== 'default') root.classList.add(`theme-${theme}`);
        };

        if (theme === 'default') {
            finish();
            return;
        }

        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = document.getElementById('main-css').href.replace('main.css', `${theme}.css`);
        link.dataset.theme = theme;
        link.onload = finish;
        link.onerror = () => link.remove();
        document.head.appendChild(link);
    }

    updateActiveTheme() {
        this.options.forEach(option => {
            const active = option.dataset.theme === this.currentTheme;
            option.classList.toggle('active', active);
            option.setAttribute('aria-pressed', String(active));
            if (active) document.querySelector('meta[name="theme-color"]').content = option.dataset.color;
        });
    }

    storeTheme(theme) {
        try {
            document.cookie = `theme=${theme}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
            localStorage.setItem('selectedTheme', theme);
        } catch (e) {
            // Storage is blocked. The theme still applies, it just won't be remembered.
        }
    }
}

new ThemeSwitcher();
