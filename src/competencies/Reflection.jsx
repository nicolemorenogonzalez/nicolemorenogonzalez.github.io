// One competency's reflection, in the same order as the reflections document: the course's description
// and questions, then the screenshots with their labels, then the answer and any references.
import ExternalLink from '../components/ExternalLink.jsx';

export default function Reflection({ description, questions = [], images = [], answer, references = [] }) {
	return (
		<>
			{description && <p>{description}</p>}
			{questions.length > 0 && (
				<ul className="reflection-questions">
					{questions.map((question, i) => <li key={i}>{question}</li>)}
				</ul>
			)}
			{images.map(({ file, label, alt, width, height }) => (
				<figure key={file} className="reflection-image">
					<figcaption>{label}</figcaption>
					<img src={`./competency-images/${file}`} alt={alt} width={width} height={height} loading="lazy" />
				</figure>
			))}
			{[answer].flat().map((paragraph, i) => <p key={i}>{paragraph}</p>)}
			{references.length > 0 && (
				<ul className="reflection-references">
					{references.map((href, i) => (
						<li key={href}>[{i + 1}] <ExternalLink href={href}>{href}</ExternalLink></li>
					))}
				</ul>
			)}
		</>
	);
}
