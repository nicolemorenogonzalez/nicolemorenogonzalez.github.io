// The competencies offered on the Mastered Competencies page, based on the CSC 324 portfolio guidelines
// (https://osera.cs.grinnell.edu/csc324/portfolios/).
import REQUIRED_DEVELOPMENT from './reflections/required/development.jsx';
import REQUIRED_VERIFICATION from './reflections/required/verification.jsx';
import REQUIRED_DESIGN from './reflections/required/design.jsx';
import REQUIRED_ENGINEERING from './reflections/required/engineering.jsx';
import ADVANCED_DEVELOPMENT from './reflections/advanced/development.jsx';
import ADVANCED_VERIFICATION from './reflections/advanced/verification.jsx';
import ADVANCED_DESIGN from './reflections/advanced/design.jsx';
import ADVANCED_ENGINEERING from './reflections/advanced/engineering.jsx';

// Each written reflection, by competency name (competencies without one show only their name).
// The files are split like the reflections document: required, then advanced, each by course area.
// A reflection can have:
//   description  the course's description of the competency
//   questions    the course's questions, as a list
//   images       { file, label, caption, alt, width, height } screenshots in public/competency-images.
//                caption is optional. width and height are the size to show it at, which is half the
//                pixel size for Retina screenshots
//   answer       Nicky's written answer, or a list of paragraphs when it has more than one
//   imagesAfter  screenshots shown after the answer, in the same form as images
//   references   the addresses cited in the answer as [1], [2], ...
// competencies/Reflection.jsx shows them in that order.
const REFLECTIONS = {
	...REQUIRED_DEVELOPMENT, ...REQUIRED_VERIFICATION, ...REQUIRED_DESIGN, ...REQUIRED_ENGINEERING,
	...ADVANCED_DEVELOPMENT, ...ADVANCED_VERIFICATION, ...ADVANCED_DESIGN, ...ADVANCED_ENGINEERING,
};

// What the dropdown lists, in this order, labeled like "Process - Required"
const LIST = [
	['Medium-scale abstraction', 'Required'], ['Medium-scale architecture', 'Required'],
	['Testing strategies', 'Required'], ['Testing infrastructure', 'Required'],
	['Needfinding', 'Required'], ['Ideation', 'Required'], ['Prototyping', 'Required'], ['Evaluation', 'Required'],
	['Infrastructure', 'Required'], ['Self-learning', 'Required'], ['Process', 'Required'], ['Collaboration', 'Required'],
	['Code Cleanliness', 'Advanced'],
	['Testing technologies', 'Advanced'],
	['Accessible design', 'Advanced'],
	['Quality', 'Advanced'],
];

export const COMPETENCIES = LIST.map(([name, level]) => (
	{ name, label: `${name} - ${level}`, reflection: REFLECTIONS[name] }
));

export const DEFAULT_COMPETENCY = 'Medium-scale abstraction';
