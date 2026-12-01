import { useState } from 'react';
import { BookOpen, Box, ClipboardList, Table2 } from 'lucide-react';
import type { InstallationMethodId } from '../data/itcBt19';
import {
  generatePracticeExercise,
  type ExerciseDifficulty,
  type ExerciseMaterialPreference,
} from '../engine/exerciseGenerator';
import { CalculationProcedure } from './CalculationProcedure';
import { EMPTY_ANSWERS, ExerciseAnswerFields } from './ExerciseAnswerFields';
import { ExerciseControls, ExerciseStatement } from './ExercisePrompt';
import { ReferenceTablesPanel } from './ReferenceTablesPanel';

export function PracticeSection({ onViewMethod }: { onViewMethod: (method: InstallationMethodId) => void }) {
  const [difficulty, setDifficulty] = useState<ExerciseDifficulty>('intermedi');
  const [materialPref, setMaterialPref] = useState<ExerciseMaterialPreference>('random');
  const [exercise, setExercise] = useState(() => generatePracticeExercise('intermedi', 'random'));
  const [answers, setAnswers] = useState(EMPTY_ANSWERS);
  const { input } = exercise;

  function newExercise(nextDifficulty: ExerciseDifficulty, nextMaterial: ExerciseMaterialPreference) {
    setDifficulty(nextDifficulty);
    setMaterialPref(nextMaterial);
    setExercise(generatePracticeExercise(nextDifficulty, nextMaterial));
    setAnswers(EMPTY_ANSWERS);
  }

  return (
    <div>
      <div className="section-hero">
        <div>
          <h1 className="section-title">Exercicis de càlcul de seccions</h1>
          <p className="section-lead">
            Tria la dificultat i el material. Dimensiona el conductor seguint la guia pas a pas i les taules de referència.
          </p>
        </div>
        <div className="practice-actions">
          <a className="btn btn-outline" href="#procediment-pas-a-pas"><BookOpen size={16} /> Guia pas a pas</a>
          <a className="btn btn-outline" href="#taules-de-referencia"><Table2 size={16} /> Taules de consulta</a>
        </div>
      </div>

      <ExerciseControls difficulty={difficulty} materialPref={materialPref} onNewExercise={newExercise} />

      <div className="grid-2 practice-workspace">
        <ExerciseStatement exercise={exercise} showGroupingDetails>
          <div className="practice-actions practice-method">
            <button type="button" className="btn btn-outline btn-sm" onClick={() => onViewMethod(input.method)}>
              <Box size={15} /> Veure el muntatge en 3D
            </button>
          </div>
        </ExerciseStatement>

        <section className="card" aria-labelledby="practice-answers-title">
          <div className="card-header">
            <h2 className="card-title" id="practice-answers-title">
              <ClipboardList size={17} color="var(--blue)" /> Els teus càlculs
            </h2>
          </div>
          <div className="form-stack">
            <ExerciseAnswerFields
              answers={answers}
              onAnswerChange={(field, value) => setAnswers((prev) => ({ ...prev, [field]: value }))}
            />
          </div>
        </section>
      </div>

      <CalculationProcedure id="procediment-pas-a-pas" />

      <section className="card reference-anchor" id="taules-de-referencia">
        <div className="card-header">
          <h2 className="card-title"><Table2 size={17} color="var(--blue)" /> Taules de referència</h2>
        </div>
        <ReferenceTablesPanel key={exercise.id} highlightMaterial={input.material} initialTab={input.method === 'D' ? 'buried' : 'air'} />
      </section>
    </div>
  );
}
