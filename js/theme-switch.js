/* Dark mode switch for the portfolio's theme system.
   Load AFTER js/theme-preference.js, with defer:
   <script src="../../js/theme-switch.js" defer></script>

   It does not store anything itself. It checks the matching
   theme-preference radio and fires a change event, so
   theme-preference.js saves the choice and colors.css switches
   color-scheme exactly as it does for the menu on index.html. */
(() => {
    const input = document.querySelector('.theme-switch__input');
    if (!input) return;

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

    const current = () =>
        document.querySelector('input[name="theme-preference"]:checked')?.value ?? 'system';

    const isDark = () => {
        const value = current();
        return value === 'dark' || (value === 'system' && prefersDark.matches);
    };

    /* Mirror an explicit choice on <html> so landing.css can react to it directly */
    const applyAttribute = () => {
        const value = current();
        if (value === 'light' || value === 'dark') {
            document.documentElement.dataset.theme = value;
        } else {
            delete document.documentElement.dataset.theme;
        }
    };

    const sync = () => {
        applyAttribute();
        input.checked = isDark();
    };

    input.addEventListener('change', () => {
        const radio = document.querySelector(
            'input[name="theme-preference"][value="' + (input.checked ? 'dark' : 'light') + '"]'
        );
        if (!radio) {
            console.warn('theme-switch: no theme-preference radios found. Is js/theme-preference.js loading?');
            return;
        }
        radio.checked = true;
        radio.dispatchEvent(new Event('change', { bubbles: true }));
    });

    /* Keep the switch right if the OS theme changes while on "system" */
    prefersDark.addEventListener('change', sync);
    document.addEventListener('change', (e) => {
        if (e.target.name === 'theme-preference') sync();
    });

    sync();
})();