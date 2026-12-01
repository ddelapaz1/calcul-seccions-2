import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  HelpCircle,
  RefreshCw,
  Table2,
  X,
  XCircle,
} from 'lucide-react';
import {
  ConductorMaterial,
  MATERIALS,
} from '../data/itcBt19';
import {
  ExerciseDifficulty,
  GeneratedExercise,
  generateRandomExercise,
} from '../engine/exerciseGenerator';
import { gradeExercise, type ExerciseGrade, type StudentAnswers } from '../engine/exerciseGrading';
import type { CalculationResult } from '../engine/calculator';
import { ExerciseAnswerFields, EMPTY_ANSWERS } from './ExerciseAnswerFields';
import { ExerciseControls, ExerciseStatement } from './ExercisePrompt';
import { StepByStepView } from './StepByStepView';
import { ReferenceTablesPanel } from './ReferenceTablesPanel';
import { Tex, tn } from './Tex';

interface ExercisesSectionProps {
  /** Obre la solució de l'exercici al visor 3D amb el mapa tèrmic */
  onInspectIn3D?: (result: CalculationResult) => void;
}

export const ExercisesSection: React.FC<ExercisesSectionProps> = ({ onInspectIn3D }) => {
  const [difficulty, setDifficulty] = useState<ExerciseDifficulty>('intermedi');
  const [materialPref, setMaterialPref] = useState<'random' | ConductorMaterial>('random');
  const [exercise, setExercise] = useState<GeneratedExercise>(() =>
    generateRandomExercise('intermedi', 'random')
  );
  const [answers, setAnswers] = useState<StudentAnswers>(EMPTY_ANSWERS);
  const [grade, setGrade] = useState<ExerciseGrade | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [showTablesModal, setShowTablesModal] = useState(false);
  const [stats, setStats] = useState({ attempted: 0, perfect: 0, streak: 0 });
  const [gradedCurrentId, setGradedCurrentId] = useState<string | null>(null);

  const handleNewExercise = (
    nextDiff: ExerciseDifficulty = difficulty,
    nextMat: 'random' | ConductorMaterial = materialPref
  ) => {
    const next = generateRandomExercise(nextDiff, nextMat);
    setExercise(next);
    setAnswers(EMPTY_ANSWERS);
    setGrade(null);
    setShowHint(false);
    setShowSolution(false);
    setGradedCurrentId(null);
  };

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const res = gradeExercise(exercise, answers);
    setGrade(res);
    if (gradedCurrentId !== exercise.id) {
      setGradedCurrentId(exercise.id);
      setStats((prev) => ({
        attempted: prev.attempted + 1,
        perfect: prev.perfect + (res.allCorrect ? 1 : 0),
        streak: res.allCorrect ? prev.streak + 1 : 0,
      }));
    }
  };

  const { input, solution } = exercise;
  const mat = MATERIALS[input.material];
  return (
    <div>
      <div className="section-hero">
        <div>
          <span className="section-eyebrow">
            <ClipboardCheck size={13} /> Pràctica autocorregible (Cu / Al)
          </span>
          <h1 className="section-title">Generador d’exercicis aleatoris</h1>
          <p className="section-lead">
            Resol l’exercici consultant les taules de la ITC-BT-19, introdueix els teus càlculs i la secció del cable normalitzat, i comprova a l’instant si el dimensionament és correcte.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <div className="badge badge-emerald" style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }}>
            <Award size={15} />
            Encerts complets: <strong className="mono">{stats.perfect}/{stats.attempted}</strong>
            {stats.streak > 1 && <span> · Ratxa: {stats.streak}</span>}
          </div>
          <button className="btn btn-outline btn-sm" onClick={() => setShowTablesModal(true)}>
            <Table2 size={15} /> Consultar Taules ITC-BT-19
          </button>
        </div>
      </div>

      <ExerciseControls
        difficulty={difficulty}
        materialPref={materialPref}
        onNewExercise={(nextDifficulty, nextMaterial) => {
          setDifficulty(nextDifficulty);
          setMaterialPref(nextMaterial);
          handleNewExercise(nextDifficulty, nextMaterial);
        }}
      />

      <div className="grid-2" style={{ alignItems: 'start', marginBottom: '1.25rem' }}>
        <ExerciseStatement exercise={exercise} maxVoltageDropV={solution.maxVoltageDropV}>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.9rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setShowHint((h) => !h)}
            >
              <HelpCircle size={14} /> {showHint ? 'Amagar pista' : 'Mostrar pista'}
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setShowTablesModal(true)}
            >
              <Table2 size={14} /> Obrir Taules ITC-BT-19
            </button>
          </div>

          {showHint && (
            <div className="alert alert-blue" style={{ marginTop: '0.8rem' }}>
              <HelpCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: '0.82rem' }}>
                <strong>Pista:</strong> Usa la fórmula{' '}
                <Tex>
                  {input.phase === 'trifasic'
                    ? String.raw`I = \dfrac{P}{\sqrt{3}\,U\cos\varphi}`
                    : String.raw`I = \dfrac{P}{U\cos\varphi}`}
                </Tex>
                .{' '}
                {(solution.tempFactorKt !== 1 || solution.groupingFactorKg !== 1) && (
                  <>
                    Aplica els factors <Tex>{String.raw`K_t = ${tn(solution.tempFactorKt)}`}</Tex> i{' '}
                    <Tex>{String.raw`K_g = ${tn(solution.groupingFactorKg)}`}</Tex> abans de buscar a{' '}
                    <strong>{solution.ampacityColumnLabel}</strong>.{' '}
                  </>
                )}
                Per a caiguda de tensió, recorda que per a {mat.name} a {solution.maxOperatingTempC} °C la conductivitat és{' '}
                <Tex>{String.raw`\gamma = ${String(solution.gammaAtMaxTemp).replace('.', '{,}')}\ \text{m}/(\Omega\cdot\text{mm}^2)`}</Tex>.
              </div>
            </div>
          )}
        </ExerciseStatement>

        {/* Right: Student Answer Form */}
        <form className="card" onSubmit={handleCheck}>
          <div className="card-header">
            <h2 className="card-title">Les teves respostes</h2>
            {grade && (
              <span className={`badge ${grade.allCorrect ? 'badge-emerald' : 'badge-amber'}`}>
                Resultat: {grade.score} / {grade.total}
              </span>
            )}
          </div>

          <div className="form-stack">
            <ExerciseAnswerFields
              answers={answers}
              grade={grade}
              onAnswerChange={(field, value) => setAnswers((prev) => ({ ...prev, [field]: value }))}
            />

            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                <CheckCircle2 size={16} /> Comprovar resultats
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setShowSolution((s) => !s)}
              >
                <Eye size={15} /> {showSolution ? 'Amagar resolució' : 'Veure resolució pas a pas'}
              </button>
            </div>

            {grade && (
              <div className={`alert ${grade.allCorrect ? 'alert-emerald' : 'alert-amber'}`}>
                {grade.allCorrect ? (
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <XCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                <div>
                  {grade.allCorrect ? (
                    <>
                      <strong>Excel·lent!</strong> Has encertat tots els càlculs i la selecció del cable normalitzat ({solution.finalSection} mm² {mat.symbol} + PE {solution.protectiveSection} mm²).
                    </>
                  ) : (
                    <>
                      Has encertat <strong>{grade.score} de {grade.total}</strong> apartats. Revisa els comentaris de cada camp o prem <em>Veure resolució pas a pas</em> per comprovar el procediment.
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </form>
      </div>

      {/* Resolució completa pas a pas */}
      {showSolution && (
        <div style={{ marginTop: '1rem' }}>
          <div style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Resolució pas a pas de l’exercici</h3>
            <button className="btn btn-copper btn-sm" onClick={() => handleNewExercise()}>
              <RefreshCw size={14} /> Següent exercici
            </button>
          </div>
          <StepByStepView result={solution} onViewIn3D={onInspectIn3D ? () => onInspectIn3D(solution) : undefined} />
        </div>
      )}

      {/* Modal Taules ITC-BT-19 */}
      {showTablesModal && (
        <div className="modal-backdrop" onClick={() => setShowTablesModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="card-header">
              <h3 className="card-title">
                <Table2 size={18} color="var(--blue)" />
                Taules de referència ITC-BT-19 / GUÍA-BT-19
              </h3>
              <button className="btn btn-outline btn-sm" onClick={() => setShowTablesModal(false)}>
                <X size={15} /> Tancar
              </button>
            </div>
            <ReferenceTablesPanel
              highlightMaterial={input.material}
              initialTab={input.method === 'D' ? 'buried' : 'air'}
            />
          </div>
        </div>
      )}
    </div>
  );
};
