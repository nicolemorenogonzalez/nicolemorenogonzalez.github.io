// Nicky's reflections for the Engineering competencies, copied from her CSC 324 reflections document.
// Same fields as development.jsx; see competencies/Reflection.jsx for how they are shown.
// (Quality is not written yet.)

export default {
	'Infrastructure': {
		questions: [
			'What development tools did you use through process to help write code and automate the build/deployment process?',
			'What is one specific problem (e.g., debugging and issue) that you encountered while writing code and how did your tools help or hinder your ability to address that problem?',
		],
		answer: <>
			I used a combination of Xcode, VSCode, and generative AI tools (Claude) for the code write process. Code
			writing is done in VSCode, and thanks to Xcode, we are able to render the project locally using
			simulators; however, public deployment of the app requires doing so through the app store, which is
			tied to a cost of 99 USD annually [1]. We do build automatically in GitHub actions for offline testing
			run. One specific issue that arose while coding was missing the right logic for intuitive ride
			information retrieval in the ride-finding search in the Home screen. See commit 1c77674: after
			searching, tapping swap showed “Des Moines -&gt; Grinnell College” with stale “No rides match” results.
			This issue was caught thanks to manual black-box testing in the Xcode simulator. Claude was
			particularly helpful here because it was able to adjust the code logic automatically based on a rough
			description of what the user should expect when filling out the location search boxes and hitting the
			‘Find a Ride’ button.' However, as a developer, because Claude made the change almost instantly, I
			never worked through that part of the search code line by line myself, so if more students run into
			similar bugs if we do app navigation user study, I would have to relearn how it works before I could
			fix them.
		</>,
		references: ['http://developer.apple.com/programs/'],
	},

	'Self-learning': {
		description: 'Identify a portion of your tech tutorial that you developed.',
		questions: [
			'Describe the technology that the tutorial addresses and how it fits into your project.',
			'Evaluate how useful the tool was in your work. What were its strengths and weaknesses, especially in comparison with other tools you have used.',
			'Identify one particular sticking point to using this technology that you would want your team to know about when adopting the tool and how you resolved it.',
		],
		images: [
			{
				file: 'self-learning-1.png', label: 'Snippet 1', width: 677, height: 455,
				alt: 'PlaceSearch in PlaceField.swift, which imports MapKit and uses MKLocalSearchCompleter to suggest addresses and points of interest as the student types, ranking places near Grinnell first.',
			},
		],
		answer: <>
			I did the tech tutorial with my project partners Sheilla and Koast on an overview of the Swift
			language, and my part was researching the use of Swift on Apple platforms (which our app is). In the
			presentation I mentioned that one of the uses of Swift is that you can call Apple's own frameworks
			which in turn can speed up the App development process (see slide 4 in Deliverables/TechTalk/Swift Tech
			Talk.pptx). Our entire frontend is in Swift and one of the frameworks we used was MapKit (in the file
			PlaceField.swift, see snippet, AI helped write this file), that according to documentation "provides
			text completion to make it easy for users to search for a destination or point of interest" [1]. We
			imported the framework and used MKLocalSearchCompleter to do the location searching, and on the local
			simulators it will actually return the locations that are in Apple Maps for a given partial location
			name. That's important to us in that we want our users to have confidence in the data that we're
			providing them (we don't want to deal with made up or vague locations). The benefit of that is that
			it's very quick to use rather than us having to spend a lot of time building our own location
			completion algorithm. The downside (if there is one) is that the accuracy of the suggestions is
			entirely down to Apple's location data and we have absolutely no idea whether every location that it
			returns is in fact accurate. One thing I would pass on to the team in respect of that tool is that it
			can return multiple locations which have very similar names so the first result may not be the one
			that the user is actually looking for. I dealt with that by just showing a few options rather than
			auto-filling.
		</>,
		references: ['https://developer.apple.com/documentation/mapkit'],
	},

	'Process': {
		questions: [
			'What software engineering practices did your group employ to manage, distribute, and execute on their work?',
			'In your estimation, how well did your group follow through on using these processes throughout the semester?',
			'What, if anything, got in the way of integrating these process into your workflow?',
		],
		answer: <>
			We use version control tools (Git) to periodically record code changes. Then use GitHub as a
			centralized platform to visually manage the status of the Git repository, distribute and perform code
			reviews via PRs. Branches divide the execution of individual features/specific processes (bug fixing).
			Honestly, I think my team used these tools the most around the middle of the semester, with the
			overall use being pretty fair. If you look at our repository commit and closed PR history, you will
			find a lot of chronologized evidence for my assessment. Something that inevitably got in the way of
			these processes is the inexperience of some members at the beginning of the semester. There was an
			instance in which student A worked over a unreviewed code segment from student B. But as time passed,
			after Sprint 1 we didn’t have further issues.
		</>,
	},

	'Collaboration': {
		description: 'Identify four different instances where you participated in collaborative work with your team as identified by specific commits, pull requests, and/or issue numbers on Github. These instances should not simply be “committing code” but situations that required back and forth with your peers, e.g., a substantial bug or a code review. You should have one instance each of (1) filing and/or resolving a bug, (2) filing a pull request, and (3) performing a code review of a pull request.',
		questions: [
			'Identify the work you did in each of these instances.',
			'Describe the difficulties that necessitated communication with your peers in each instance.',
			'Did you encounter any difficulties in collaboration with team during these instances? If so, how did you resolve those difficulties?',
		],
		answer: <>
			For the first instance, I filed bug #97 after having leftovers from a test run that did not complete.
			For instance 2, I filled multiple full requests, but I picked on PR#52 where I revisited some ride
			screens. For instance 3, I also performed multiple code reviews on PRs that were assigned to me but
			will pick on PR #56, where I was going to review the messaging feature. The difficulty with the first
			instance is that it was a backend testing failure, and since I wasn’t involved in the development of
			those tests, I had to delegate the task to Koast to resolve this. In the second, the difficulty was
			that the PR was taking a lot of time to get reviewed, which paused the development flow for some time
			(I know this was filed just before fall break, but the whole team had agreed beforehand to work during
			break); it was hard to reach my partners for this. With the last instance, the difficulty encountered
			during code review was that, originally, the PR’s code was based on an unreviewed large piece of code.
			Subsequently, I had to tell the member who PRed to close and wait for the base code to be reviewed,
			which happened eventually. The only collaboration difficulty that I encountered was in the second
			instance due to the nature of volatile schedules. We solved it by communicating with the instructor
			and modifying the group’s contract to reconfigure expectations.
		</>,
	},
};
