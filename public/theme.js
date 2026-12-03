// Light or dark mode for every page. index.html and competencies.html load this at the top, before
// the page draws, so it never flashes the wrong colors.
// The site follows the visitor's device setting, and switches along with it while the page is open.
// A click on the dark mode switch (see src/hooks/useTheme.js) wins until the browser is closed. It
// is kept in a cookie with no expiry date, which every tab can read (so the competencies page,
// opened in a new tab, matches) and which the browser deletes when it quits.
(() => {
	const device = matchMedia('(prefers-color-scheme: dark)');
	const root = document.documentElement;

	const clicked = document.cookie.match(/(?:^|; )theme=(light|dark)/);
	root.dataset.theme = clicked ? clicked[1] : device.matches ? 'dark' : 'light';

	// The device switched modes: follow it, replacing any earlier click
	device.addEventListener('change', () => {
		document.cookie = 'theme=; path=/; max-age=0; SameSite=Lax';
		root.dataset.theme = device.matches ? 'dark' : 'light';
	});
})();
