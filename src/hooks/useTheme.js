// Light or dark mode, for the dark mode switch. public/theme.js picks the mode as the page loads and
// follows the device setting after that; toggle() overrides it until the browser is closed.

import { useEffect, useState } from 'react';

const root = document.documentElement;

export default function useTheme() {
	const [theme, setTheme] = useState(root.dataset.theme);

	// Keeps the switch showing the right mode, including when public/theme.js follows a device change
	useEffect(() => {
		const observer = new MutationObserver(() => setTheme(root.dataset.theme));
		observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
		return () => observer.disconnect();
	}, []);

	const toggle = () => {
		const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
		// The cookie public/theme.js reads. With no expiry date, it lasts until the browser is closed.
		document.cookie = `theme=${next}; path=/; SameSite=Lax`;
		root.dataset.theme = next;
	};

	return [theme, toggle];
}
