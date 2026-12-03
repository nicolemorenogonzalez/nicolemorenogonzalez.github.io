// The dark mode switch in the top right corner of the top bar. It is a toggle button, so screen
// readers hear "Dark mode, toggle button, pressed" or "not pressed". The icon shows the mode a
// click switches to: a moon in light mode, a sun in dark mode.

import Icon from './Icon.jsx';
import useTheme from '../hooks/useTheme.js';

export default function ThemeToggle() {
	const [theme, toggle] = useTheme();
	const dark = theme === 'dark';

	return (
		<button className="theme-toggle" type="button" aria-label="Dark mode" aria-pressed={dark} onClick={toggle}>
			<Icon name={dark ? 'sun' : 'moon'} />
		</button>
	);
}
