// Nicky's reflections for the advanced Design competencies, copied from her CSC 324 reflections
// document. See data/competencies.js for what each field holds.

export default {
	'Accessible design': {
		description: 'Identify a portion of the user interface that you designed.',
		questions: [
			'How does your design adhere to one or more of the principles of accessible design?',
			'How did you use validation tools (if at all) to ensure that your design was accessible?',
		],
		images: [
			{
				file: 'accessible-design-1.png', label: 'SS 1', width: 577, height: 513,
				alt: 'Terminal output of the accessibility audit tests before the fixes, at commit fc2904a. Issues per screen at default text size: Rider home 16, Ride Details 12, Request a Seat sheet 17, Request sent 12; at large text size: 5, 2, 10, and 6. By type, at default and large text size: contrast failed 11 and 9, text clipped 9 and 9, potentially inaccessible text 14 and 4, Dynamic Type unsupported 2 and 1, plus 17 contrast nearly passed and 4 hit areas too small at default size. Totals: 57 at default text size and 23 at large.',
			},
			{
				file: 'accessible-design-2.png', label: 'SS 2', width: 577, height: 569,
				alt: "Terminal output listing the text each audit issue flagged before the fixes, such as failed contrast on No confirmed rides yet, Find a Ride, and the ride's date and time, clipped text on Grinnell → Pella and Complete request, and hit areas too small on About these times, See all, and Add a note (optional).",
			},
			{
				file: 'accessible-design-3.png', label: 'SS 3', width: 575, height: 485,
				alt: 'Terminal output of the same audit tests after the fixes, on the accessibility branch. Issues per screen at default text size: Rider home 10, Ride Details 10, Request a Seat sheet 16, Request sent 11; at large text size: 3, 0, 7, and 5. By type, at default and large text size: contrast failed 4 and 2, text clipped 9 and 8, potentially inaccessible text 14 and 5, plus 20 contrast nearly passed at default size. Totals: 47 at default text size and 15 at large.',
			},
			{
				file: 'accessible-design-4.png', label: 'SS 4', width: 578, height: 468,
				alt: 'Terminal output listing the text each remaining audit issue flagged after the fixes: failed contrast only on No confirmed rides yet and Find a Ride at large size and on Find a Ride, Grinnell → Pella, the ride time, and Driver: Lynn at default size, along with clipped text, contrast nearly passed, and unlabeled potentially inaccessible text.',
			},
		],
		answer: [
			<>
				I chose to improve accessibility of particular UI states of a potential frequent interaction within
				the app, that is, the process of locating a ride card, clicking on it to see its details, and then
				requesting a seat, all on screens I designed with the help of Claude Code. To achieve the goal, I
				first told AI to run performAccessibilityAudit() (similar to axe-core test engine but for iOS apps)
				on new tests at CodeBase/UniCab/tests/UITests/AccessibilityAuditUITests.swift to check involved
				screens’ (Rider home, Ride Details, the Request a Seat panel and its confirmation) compatibility with
				accessibility guidelines. The results from the first test run were issues around customizable text
				size, figure sizes, color contrast (see example in ss 5) and cut text (see ss 1 and 2). So then, I
				created a new branch named accessibility containing those tests, and Claude corrected code based on
				the audit flags. The fixes went into HomeComponents.swift, TimeLimitField.swift and RequestSeatSheet.swift. I re-ran the
				tests afterwards, and the audit showed a noticeable decrease in flags (57 to 47 at default text
				size, 23 to 15 at large, see ss 1 and ss 3). Those that remain are because, reviewing them with
				Claude (ss 2 and 4), they are mostly warnings or false alarms: 'nearly passed’ contrast warnings,
				disabled buttons (which contrast rules exempt), text that is actually fully visible, and
				translucent backgrounds.
			</>,
			<>
				This idea aligns with the perceptible information principle, since text adapts to the user's
				preferred size, and it’s distinguishable from its background, so information can be perceived by
				users regardless of their vision. Since this is embedded in the screens that everyone uses, I’d say
				it also aligns with the Equitable use principle.
			</>,
		],
		imagesAfter: [
			{
				file: 'accessible-design-5.png', label: 'SS 5', width: 584, height: 614,
				caption: 'Before (left) and After (right) screen state of ‘Request Sent’ after fixing a ‘Contrast failed’ flag. The red box signals the text the audit flagged.',
				alt: "Two iPhone screenshots of the Ride Details screen with the Your request has been sent panel open. Before: the panel is translucent gray and its line 'Lynn needs to accept it before it is confirmed. See it in Pending Requests.' is light gray, outlined by a red box. After: the panel is solid white and the same line is dark and easy to read.",
			},
		],
	},
};
