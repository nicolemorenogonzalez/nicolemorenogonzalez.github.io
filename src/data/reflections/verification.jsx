// Nicky's reflections for the Verification competencies, copied from her CSC 324 reflections document.
// Same fields as development.jsx; see competencies/Reflection.jsx for how they are shown.

export default {
	'Testing strategies': {
		description: 'Identify a component of your project that you were responsible for testing.',
		questions: [
			'According to code coverage tools, what aspects of this component are covered with tests?',
			'What kinds of tests are they?',
			'For code that is not covered by tests, why did you not cover them?',
		],
		images: [
			{
				file: 'testing-strategies-1.png', label: 'SS 1', width: 789, height: 726,
				alt: 'xccov coverage report for HomeService.swift: 82.91% of lines (228 of 275), listed by function. Row 19 myBooking, rows 21 to 26 myUpcomingBookings and its closures, and the closures in rows 11, 30, and 36 are at 0%; the rest are at 100%.',
			},
			{
				file: 'testing-strategies-2.png', label: 'SS 2', width: 791, height: 299,
				alt: "xccov coverage report for HomeService's three files: HomeService+RoundTrips.swift 100% (63 of 63), HomeService.swift 82.91% (228 of 275), and HomeService+ExpiredRequests.swift 96.97% (32 of 33), where only row 3, a closure in myExpiredToday, is at 0%.",
			},
		],
		answer: <>
			I was responsible for testing the service layer created with HomeService.swift since I co-authored
			most of the file with the help of Claude Code. According to the coverage tool xccov run on my computer
			on the offline tests (the same ones our frontend CI runs), 87.06% ((63 + 228 + 32) / (63 + 275 + 33) =
			323/371 lines covered across HomeService's three files, see ss 2) of HomeService's code lines are
			covered by the offline tests. Functionality wise this includes most of what it does with the database:
			posting rides, requesting seats, accepting or declining requests, cancelling, round trips, loading ride
			lists, and database refusal. The tests are offline, are unit tests located in the files
			HomeServiceTests.swift, RoundTripServiceTests.swift and ExpiredRequestsTests.swift. They are also
			subdivided into black-box tests that check what HomeService returns, and white-box tests that check
			requests to the database. For more details of how these execute refer to the advanced verification
			competency. The code not covered by tests is the functions myBooking and myUpcomingBookings and four
			lines (ss 1 rows 19 and 21-26: 11 + 26 + 1 + 1 + 1 + 3 + 1 = 44 lines, plus ss 1 rows 11, 30 and 36 and
			ss 2 row 3: 4 line,44 + 4 = 48 = 371 - 323): three that handle a student having two bookings on the
			same ride and one that shows a blank name if a requester's name is missing. I didn't cover the two
			functions because I simply didn't get to them, the three two-bookings lines because the database
			already doesn't allow two bookings by the same student on one ride, and the blank-name line is a safety
			default that none of my tests set up.
		</>,
	},

	'Testing infrastructure': {
		description: 'Identify relevant components from your development infrastructure (IDE, build, etc.) that you use to test your project.',
		questions: [
			'How have you automated your tests so that they both take “1-click” to run and run automatically as part of build validation.',
			'Describe a specific occurrence in which your testing infrastructure saved you and/or your team work?',
		],
		images: [
			{
				file: 'testing-infrastructure-1.png', label: 'SS 1', width: 1024, height: 509,
				alt: 'GitHub Actions log of the failed Run backend tests step: test_spaces_do_not_count_as_text failed because the database accepted a chat message of only a space, a newline, and a tab (status 201 instead of an error). 2 failed, 170 passed.',
			},
		],
		answer: <>
			We used GitHub actions workflows to set up two main CI rules (one for the frontend, one for the
			backend, the others are lint or just print code coverage). The rules run automatically for PRs to main
			only when the files they are testing have changed (so the backend tests when anything Supabase related
			changes and the frontend tests when the app or the Xcode project changes). You can also run these via
			a' Run Workflow' button in Github Actions. The frontend workflow (which I did) runs on a macOS runner
			with Xcode, builds the app and then runs the offline tests (screen and service) and outputs some text
			with the code coverage stats when it's finished. One of the times a workflow caught a failure was
			backend test run #21 for PR#54 which failed 2 of 172 tests. The second failure (see ss) was in fact a
			bug as it was saying that the database would accept a chat message consisting of nothing but blank
			characters (spaces, a newline and a tab) which would have appeared as an empty chat bubble. A fix was
			therefore added to the database rules to prevent this behaviour which would have been rather annoying.
		</>,
	},

	'Testing technologies': {
		description: 'Identify a portion of your test suite that utilizes advanced testing tools or techniques.',
		questions: [
			'What advanced testing tool or technology did you employ in your code?',
			'What did this tool/technology validate in your program?',
			'How effective was it in this task?',
			'In what contexts did you envision yourself utilizing this tool/technology in the future?',
		],
		answer: <>
			As mentioned in medium-scale abstraction, HomeService.swift is the file the Home screens use to talk to
			the database. Sheilla originally wrote tests for it that run against our shared Supabase project, but
			of course, for that they need the secret keys that keep our database safe, and those tests create
			throwaway accounts in it. For that reason, our frontend CI is deliberately given no keys, so those
			tests skip themselves there and have to be run by hand. This meant we couldn’t test HomeService.swift
			automatically in PRs. To fix that, I authored a database mock test harness named FakeSupabase in
			CodeBase/UniCab/tests/ServiceTests/FakeSupabase.swift with the help of AI. To be clear, I came up with
			the general idea after reading a related page from Medium [1] and laid out the rules for how the fake
			should imitate the real Supabase, and AI translated those ideas into code. The way the harness works is
			that the tests run the actual HomeService and Supabase library, but the fake catches their requests by
			routing to a made-up address. It answers them with made-up data that the test set up and records what
			was sent. With this in place, I told AI to author a new set of offline tests
			(CodeBase/UniCab/tests/ServiceTests/HomeServiceTests.swift, RoundTripServiceTests.swift and
			ExpiredRequestsTests.swift) to validate that HomeService sends the right requests and handles the
			answers correctly. It was effective because these tests don’t need keys or internet and don’t interact
			with the real database. So, they run automatically with no problem in the frontend CI on every PR to
			main. In the future, I see myself using this technique in any other project that involves calling APIs
			(or more calls in this one, like for payments, if I continue to work on it afterwards and can figure
			out more about the liability). The online nature of those calls is what makes them tricky to test.
		</>,
		references: ['https://ankitsinha7355.medium.com/test-harness-in-software-testing-benefits-tools-more-eab523249e23'],
	},
};
