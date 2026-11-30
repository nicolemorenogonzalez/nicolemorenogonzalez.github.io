// The Mastered Competencies page: a dropdown of competencies and the reflection for the one selected.

import { useState } from 'react';
import { COMPETENCIES, DEFAULT_COMPETENCY } from '../data/competencies.js';
import Reflection from './Reflection.jsx';
import './CompetenciesPage.css';

export default function CompetenciesPage() {
	const [selected, setSelected] = useState(DEFAULT_COMPETENCY);
	const { reflection } = COMPETENCIES.find(({ name }) => name === selected);

	return (
		<main id="main">
			<h1>Nicky&rsquo;s Mastered Competencies in the Crafting of the UniCab Project</h1>

			<div className="competency-picker">
				<label htmlFor="competency">Select Competency</label>
				<select id="competency" value={selected} onChange={event => setSelected(event.target.value)}>
					{COMPETENCIES.map(({ name, label }) => <option key={name} value={name}>{label}</option>)}
				</select>
			</div>

			<section className="competency-box" aria-labelledby="competency-name">
				{/* Only the name is announced when another competency is chosen, not the whole reflection */}
				<h2 id="competency-name" aria-live="polite">{selected}</h2>
				{reflection && <Reflection {...reflection} />}
			</section>
		</main>
	);
}
