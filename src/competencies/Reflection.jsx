// One competency's reflection, in the same order as the reflections document: the course's description
// and questions, then the screenshots with their labels, then the answer, any screenshots that come after
// it, and any references.
import ExternalLink from '../components/ExternalLink.jsx';

// A labeled screenshot, like "SS 1", with an optional caption after the label
function Screenshot({ file, label, caption, alt, width, height }) {
	return (
		<figure className="reflection-image">
			<figcaption>
				{label}
				{caption && <>: <span className="reflection-caption">{caption}</span></>}
			</figcaption>
			<img src={`./competency-images/${file}`} alt={alt} width={width} height={height} loading="lazy" />
		</figure>
	);
}

export default function Reflection({ description, questions = [], images = [], answer, imagesAfter = [], references = [] }) {
	return (
		<>
			{description && <p>{description}</p>}
			{questions.length > 0 && (
				<ul className="reflection-questions">
					{questions.map((question, i) => <li key={i}>{question}</li>)}
				</ul>
			)}
			{images.map(image => <Screenshot key={image.file} {...image} />)}
			{[answer].flat().map((paragraph, i) => <p key={i}>{paragraph}</p>)}
			{imagesAfter.map(image => <Screenshot key={image.file} {...image} />)}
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
