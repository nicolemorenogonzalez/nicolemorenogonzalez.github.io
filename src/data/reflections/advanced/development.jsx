// Nicky's reflections for the advanced Development competencies, copied from her CSC 324 reflections
// document. See data/competencies.js for what each field holds.
import ExternalLink from '../../../components/ExternalLink.jsx';

export default {
	'Code Cleanliness': {
		description: 'automate the process of ensuring code quality via linters and build hooks',
		answer: <>
			I integrated SwiftLint into the project to ensure code quality, with a settings file,
			CodeBase/.swiftlint.yml. Before turning on the check, I fixed the problems already in the code with the
			help of AI. I also created a CI that runs SwiftLint whenever a PR to main changes any Swift files, and
			just for those files. Additionally, I created a second workflow that can be triggered manually to check
			the entire project and identify remaining issues. I used Claude Code to help me write both workflows
			and fix the linter errors. You can find SwiftLint at{' '}
			<ExternalLink href="https://github.com/realm/SwiftLint">https://github.com/realm/SwiftLint</ExternalLink>{' '}
			and our workflow at{' '}
			<ExternalLink href="https://github.com/grinnell-csc324-fall-2026/UniCab/blob/main/.github/workflows/lint.yml">
				https://github.com/grinnell-csc324-fall-2026/UniCab/blob/main/.github/workflows/lint.yml
			</ExternalLink>
		</>,
	},
};
