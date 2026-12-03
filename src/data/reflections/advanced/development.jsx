// Nicky's reflections for the advanced Development competencies, copied from her CSC 324 reflections
// document. See data/competencies.js for what each field holds.
import ExternalLink from '../../../components/ExternalLink.jsx';

export default {
	'Code Cleanliness': {
		description: 'automate the process of ensuring code quality via linters and build hooks',
		answer: [
			<>
				I integrated SwiftLint into the project to ensure code quality, with a settings file,
				CodeBase/.swiftlint.yml. Before turning on the check, I fixed the problems already in the code with
				the help of AI. I also created a CI that runs SwiftLint whenever a PR to main changes any Swift files,
				and just for those files. Additionally, I created a second workflow that can be triggered manually to
				check the entire project and identify remaining issues. I used Claude Code to help me write both
				workflows and fix the linter errors. You can find SwiftLint at{' '}
				<ExternalLink href="https://github.com/realm/SwiftLint">https://github.com/realm/SwiftLint</ExternalLink>{' '}
				and our workflow at{' '}
				<ExternalLink href="https://github.com/grinnell-csc324-fall-2026/UniCab/blob/main/.github/workflows/lint.yml">
					https://github.com/grinnell-csc324-fall-2026/UniCab/blob/main/.github/workflows/lint.yml
				</ExternalLink>
			</>,
			<>
				In addition to linting, per the suggestion of Professor Osera and with the help of Claude, I added a
				pre-commit githook in our project that autoformats the Swift files being committed during their
				commit stage. The rules the hook is based on settings at CodeBase/.swift-format, and the formatter it
				uses (swift-format) comes already with Xcode. Below is an image of how the tool works. On the left is
				the old state of the file, and on the right is the state right after simply entering the commit.
			</>,
		],
		imagesAfter: [
			{
				file: 'code-cleanliness-1.png', label: 'SS 1', width: 1024, height: 593,
				alt: 'VS Code comparing RidersAndExpiredDrawTests.swift before and after a commit. On the left, long lines such as the @Test titles and Booking(...) calls run past the edge of the editor. On the right, the hook has split them across several lines. The terminal below shows git commit -m "See if hook works" printing "Formatted with swift-format: CodeBase/UniCab/tests/ScreenTests/RidersAndExpiredDrawTests.swift" and "1 file changed, 31 insertions(+), 15 deletions(-)".',
			},
		],
	},
};
