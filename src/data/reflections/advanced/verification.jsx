// Nicky's reflections for the advanced Verification competencies, copied from her CSC 324 reflections
// document. See data/competencies.js for what each field holds.

export default {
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
			the database. Sheilla originally wrote tests for it that run against our shared Supabase project, but of
			course, for that they need the secret keys that keep our database safe, and those tests create throwaway
			accounts in it, meaning they can fail because of Supabase rather than our code, so we didn't want them
			on every PR. For that reason, our frontend CI for PRs is deliberately given no keys, so those tests skip
			themselves there and have to be run by hand. This meant we couldn’t test HomeService.swift automatically
			in PRs. To fix that, I authored a database mock test harness named FakeSupabase in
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
			(or more calls in this one, like for payments, if I continue to work on it afterwards and can figure out
			more about the liability). The online nature of those calls is what makes them tricky to test.
		</>,
		references: ['https://ankitsinha7355.medium.com/test-harness-in-software-testing-benefits-tools-more-eab523249e23'],
	},
};
