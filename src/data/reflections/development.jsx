// Nicky's reflections for the Development competencies, copied from her CSC 324 reflections document.
// Each has the course's description and questions, the screenshots (in public/competency-images, with
// width and height at half their pixel size since they are Retina screenshots), the answer, and any
// references. See competencies/Reflection.jsx for how they are shown.
import ExternalLink from '../../components/ExternalLink.jsx';

export default {
	'Medium-scale abstraction': {
		description: 'Choose a part of the project that you (co-)wrote that employs medium-scale abstraction.',
		questions: [
			'What functionality does your code sample abstract away?',
			'How does it mechanically achieve abstraction?',
			'What purpose does this abstraction serve in your larger program?',
		],
		images: [
			{
				file: 'abstraction-1.png', label: 'Snippet 1', width: 716, height: 267,
				alt: 'The postRide method of HomeService. A round trip is posted through the post_round_trip database function, and a one-way ride is inserted as one row of the rides table.',
			},
			{
				file: 'abstraction-2.png', label: 'Snippet 2', width: 712, height: 157,
				alt: 'The current property of the Offer a Ride screen, which builds the NewRide to post and keeps a picked origin or destination only if it still matches its text.',
			},
			{
				file: 'abstraction-3.png', label: 'Snippet 3', width: 617, height: 311,
				alt: 'The post function of the Offer a Ride screen, which checks the NewRide for problems, calls service.postRide, and shows an error message if posting fails.',
			},
		],
		answer: <>
			A part of the project that performs medium-scale abstraction is the HomeService class located in the
			HomeService.swift file in the front end of our repository. The code was written by AI, but told it to
			perform the abstraction the way I’m going to describe it now. Communication-wise what happens is that
			the Home and My Rides screens hand the Supabase client to the HomeService class and use its methods to
			indirectly perform requests. The first snippet shown above of <em>postRide</em> is one of the methods
			implemented inside the class and it abstracts away how a ride is saved in the database from the
			screens. It achieves abstraction by taking the ride from a manageable format defined in frontend (that
			is the NewRide struct instance shown in the second snippet) to a request, keeping hidden the code of
			both the decision of how to store it and the translation into the database’s format. This translation
			is done by conversion methods in NewRide that only HomeService calls. The reason for doing this is that
			many screens' UI code, Offer a Ride for example which calls postRide in the third code snippet, would
			be low maintenance since they won’t depend or care on the way the backend is built. So, adjustments
			would only have to be made inside HomeService and the conversion methods it calls in NewRide, not in
			the screens, for simplicity.
		</>,
	},

	'Medium-scale architecture': {
		description: 'Choose one of the components of your project that you (co-)designed according to its architecture, e.g., front-end versus back-end.',
		questions: [
			'What architectural pattern does your program employ?',
			'What components result from this pattern in your program?',
			'What technologies and/or libraries make-up each of the components?',
		],
		images: [
			{
				file: 'architecture-1.png', label: 'SS 1', width: 734, height: 201,
				alt: "RiderHomeView, the rider's Home screen, which creates its HomeService from the Supabase client and keeps the upcoming bookings and available rides it gets back.",
			},
			{
				file: 'architecture-2.png', label: 'SS 2', width: 865, height: 616,
				alt: 'HomeService.swift lines 281 to 319: myCancelledBookings and availableOffers send requests to Supabase and turn the answers into MyBooking and FeedRide models.',
			},
			{
				file: 'architecture-3.png', label: 'SS 3', width: 748, height: 513,
				alt: "Models.swift on GitHub, lines 38 to 58: FeedRide, a Codable model with the ride's id, creator, post type, origin, destination, departure time, trip type, return time, and seats.",
			},
		],
		answer: <>
			The architecture of the app is a client-server decomposition; the iPhone app is the client, and
			Supabase the server. The model is justified by the fact that most of the app's rules are in Supabase's
			Postgres DB, so the client asks for data, and it answers back. I chose to develop the client side, the
			frontend. The components that result are the rendered screens using SwiftUI, the services using the
			abstraction layer described in the Medium-scale abstraction reflection and the models defined with
			Swift Codable to parse server reponses. The screens I built were the rider's Home screen and ride
			history. For services, I co-developed HomeService using supabase-swift and AI (Supabase's official
			Swift library, network handler), and Sheilla developed MessagingService. I co-developed all the models
			using Claude code. Communication with database happens this way: screen asks for service (ss 1), then
			it sends the request to Supabase with supabase-swift, Supabase answers with JSON, the service translate
			it into Codable models (see translation in ss 2 and models in ss 3) and then send back to the screen to
			display.
		</>,
	},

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
