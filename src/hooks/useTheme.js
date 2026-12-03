// Light or dark mode. The page starts in the mode the script at the top of index.html picked
// (the visitor's saved choice, or else their device's setting); toggle() switches it and
// remembers the choice for their next visit.

import { useState } from 'react';

const THEME_KEY = 'theme';   // the same key the script in index.html and competencies.html reads

export default function useTheme() {
	const [theme, setTheme] = useState(document.documentElement.dataset.theme);

	const toggle = () => {
		const next = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.dataset.theme = next;
		try { localStorage.setItem(THEME_KEY, next); } catch { /* storage blocked: the choice lasts until reload */ }
		setTheme(next);
	};

	return [theme, toggle];
}
