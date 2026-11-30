// Nicky's reflections for the Design competencies, copied from her CSC 324 reflections document.
// Same fields as development.jsx; see competencies/Reflection.jsx for how they are shown.
// (Evaluation and Accessible design are not written yet.)

// The course gives these three competencies the same description
const ARTIFACTS = 'Identify relevant artifacts from the human-centered design process that address the following points.';

export default {
	'Needfinding': {
		description: ARTIFACTS,
		questions: [
			'What techniques did you employ to discover users’ needs?',
			'What did you learn about users’ needs from this process that you did not know beforehand?',
		],
		answer: <>
			I employed detailed observation, interview and participatory sketching teqchniques. First, I prompted
			a potential rider app user to navigate a commonly used ride-finding app, Uber. I took notes on what the
			user looks for when trying to put on a request. Where do they go? How long do they take? Do they show
			any confusion or no reaction when navigating the app? Do they ask me any navigation-related question?
			After observation, I asked a set of questions that you can find in our interview script (uploaded to
			repo at Deliverables/Interviews/UniCab Interview Template.pdf). Finally I asked the interviewee to
			create a rough sketch of what they envision to appear on the screen (you can find notes at
			Deliverables/Interviews/Nicky’s Interview.pdf). Something that I did not expect to learn about the
			user’s need is that there shouldn’t be any form of rating system related to a driver. The argument is
			that it may be translated as a metric of the person’s character in unrelated contexts.
		</>,
	},

	'Ideation': {
		description: ARTIFACTS,
		questions: [
			'What techniques did you use to discover solutions to users’ needs?',
			<>From ideation, what are the <em>must have</em> features/components/etc. of your project? Why are they must haves?</>,
		],
		answer: <>
			I used brainstorming and the development of personas techniques. For brainstorming, I developed a mind
			map post-needfinding, to see it, please visit our repository at Deliverables/Brainstorming/Brainstorming
			Post-interview_Nicky.pdf. Also, you can find the persona at Deliverables/Personas/Persona - Nicky
			(1).pdf. The must-haves that were identified were that the app should have a verification step that
			restricts use to only Grinnell College students and a no-number messaging interface. These are
			important because verification adds a safety layer by ensuring everyone in the car is a Grinnell
			student, and the in-app chat protects their privacy.
		</>,
	},

	'Prototyping': {
		description: ARTIFACTS,
		questions: [
			'What design questions did your intend to answer with your prototype(s).',
			'How did you design your prototype(s) and subsequent user studies to address these questions?',
			'What answers to your design questions did your efforts unveil?',
		],
		answer: <>
			The questions that I sought to answer were: Would users find my proposed layout intuitive to navigate?
			Are they ok with the amount of personal information about themselves that is exposed? What information
			do they need to have available about other students to trust their offerings in the app? What are the
			users' main concerns? I designed my prototype by first carrying the procedures outlined in the
			Needfining and Brainstorming reflections with a potential rider app user. After that, I used Canva
			phone app design templates and placed future interactive elements in a way that seemed intuitive to
			me, then adapted the design based on the student's responses (find prototype at
			Deliverables/ProjectPitch/Prototypes/Canva-Prototype-Link.docx,). I based my intuition on how I
			navigate similar apps like Uber and Lyft. I also designed how a ride card would look mostly based on
			the responses the student gave me. To evaluate the prototype, my plan was to conduct a mock app
			interaction with my past interviewee (more details in the evaluation reflection). These were the
			answers I got at the end of the whole process: An Uber-like layout is intuitive to navigate; the
			amount of personal information immediately available to everyone should be limited to name, profile
			picture, class year, and general car information (for drivers); and a main concern is people bailing
			on them. Regarding the last answer, we already mentioned in our prototype presentation that we cannot
			guarantee this won't happen, given that we are not a business.
		</>,
	},
};
