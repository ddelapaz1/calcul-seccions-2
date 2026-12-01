import type { ReactNode } from 'react';
import { BookOpen, RefreshCw } from 'lucide-react';
import { INSULATIONS, INSTALLATION_METHODS, MATERIALS, TABLE_E_GROUPING } from '../data/itcBt19';
import type { ExerciseDifficulty, ExerciseMaterialPreference, ExercisePromptData } from '../engine/exerciseGenerator';
import { Tex } from './Tex';

interface ExerciseControlsProps {
  difficulty: ExerciseDifficulty;
  materialPref: ExerciseMaterialPreference;
  onNewExercise: (difficulty: ExerciseDifficulty, material: ExerciseMaterialPreference) => void;
}

export function ExerciseControls({ difficulty, materialPref, onNewExercise }: ExerciseControlsProps) {
  return (
    <div className="card" style={{ marginBottom: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <div className="field-label" style={{ marginBottom: '0.25rem' }}>Nivell de dificultat</div>
            <div className="segmented" style={{ width: 'min(285px, 100%)' }}>
              {(
                [
                  ['basic', 'Bàsic'],
                  ['intermedi', 'Intermedi'],
                  ['avancat', 'Avançat'],
                ] as const
              ).map(([d, label]) => (
                <button
                  key={d}
                  className={`seg-btn ${difficulty === d ? 'active' : ''}`}
                  aria-pressed={difficulty === d}
                  onClick={() => onNewExercise(d, materialPref)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="field-label" style={{ marginBottom: '0.25rem' }}>Material conductor</div>
            <div className="segmented" style={{ width: 'min(295px, 100%)' }}>
              {(
                [
                  ['random', 'Aleatori (Cu/Al)'],
                  ['Cu', 'Coure (Cu)'],
                  ['Al', 'Alumini (Al)'],
                ] as const
              ).map(([m, label]) => (
                <button
                  key={m}
                  className={`seg-btn ${materialPref === m ? (m === 'Cu' ? 'active-copper' : 'active') : ''}`}
                  aria-pressed={materialPref === m}
                  onClick={() => onNewExercise(difficulty, m)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button className="btn btn-copper" onClick={() => onNewExercise(difficulty, materialPref)}>
          <RefreshCw size={15} /> Nou exercici aleatori
        </button>
      </div>
    </div>
  );
}

interface ExerciseStatementProps {
  exercise: ExercisePromptData;
  maxVoltageDropV?: number;
  showGroupingDetails?: boolean;
  children?: ReactNode;
}

export function ExerciseStatement({ exercise, maxVoltageDropV, showGroupingDetails, children }: ExerciseStatementProps) {
  const { input } = exercise;
  const mat = MATERIALS[input.material];
  const ins = INSULATIONS[input.insulation];
  const meth = INSTALLATION_METHODS[input.method];

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">
          <BookOpen size={17} color="var(--blue)" />
          {exercise.title}
        </h2>
        <span className={`badge ${input.material === 'Cu' ? 'badge-copper' : 'badge-blue'}`}>
          {exercise.contextBadge}
        </span>
      </div>

      <p style={{ fontSize: '0.94rem', lineHeight: 1.65, color: 'var(--ink)', marginTop: 0 }}>
        {exercise.statement}
      </p>

      <div className="table-wrap" style={{ marginTop: '0.9rem' }}>
        <table className="data-table">
          <tbody>
            <tr>
              <td>Sistema i tensió</td>
              <td className="mono" style={{ textAlign: 'right', fontWeight: 700 }}>
                {input.phase === 'trifasic' ? `Trifàsic ${input.voltage} V (3x)` : `Monofàsic ${input.voltage} V (2x)`}
              </td>
            </tr>
            <tr>
              <td>Potència activa prevista (P)</td>
              <td className="mono" style={{ textAlign: 'right', fontWeight: 700 }}>
                {(input.powerW / 1000).toFixed(2).replace('.', ',')} kW ({input.powerW.toLocaleString('ca-ES')} W)
              </td>
            </tr>
            <tr>
              <td>Factor de potència (<Tex>\cos\varphi</Tex>)</td>
              <td className="mono" style={{ textAlign: 'right', fontWeight: 700 }}>
                {input.cosPhi.toFixed(2).replace('.', ',')}
              </td>
            </tr>
            <tr>
              <td>Longitud de la línia (L)</td>
              <td className="mono" style={{ textAlign: 'right', fontWeight: 700 }}>
                {input.lengthM} m
              </td>
            </tr>
            <tr>
              <td>Caiguda de tensió màxima admissible</td>
              <td className="mono" style={{ textAlign: 'right', fontWeight: 700 }}>
                {input.maxVoltageDropPct.toString().replace('.', ',')} %
                {maxVoltageDropV === undefined ? null : ` (${maxVoltageDropV.toFixed(2).replace('.', ',')} V)`}
              </td>
            </tr>
            <tr>
              <td>Material i aïllament</td>
              <td className="mono" style={{ textAlign: 'right', fontWeight: 700 }}>
                {mat.name} ({mat.symbol}) · {ins.shortName}
              </td>
            </tr>
            <tr>
              <td>Mètode d’instal·lació</td>
              <td style={{ textAlign: 'right', fontWeight: 700 }}>
                <span className="mono">{meth.shortCode}</span> ({meth.table1Code})
              </td>
            </tr>
            <tr>
              <td>{meth.isBuried ? 'Temperatura del terreny' : 'Temperatura ambient'}</td>
              <td className="mono" style={{ textAlign: 'right', fontWeight: 700 }}>
                {input.ambientTemp} °C {input.ambientTemp !== meth.refTemp ? `(ref. ${meth.refTemp} °C)` : '(referència)'}
              </td>
            </tr>
            <tr>
              <td>Circuits agrupats</td>
              <td className="mono" style={{ textAlign: 'right', fontWeight: 700 }}>
                {input.groupedCircuits === 1 ? '1 (sense agrupació)' : `${input.groupedCircuits} circuits`}
                {showGroupingDetails && input.groupedCircuits > 1 && (
                  <div className="exercise-grouping">
                    {meth.groupingRef === 'buried'
                      ? 'Tubs enterrats en contacte, un circuit per tub'
                      : `Circuits contigus. ${TABLE_E_GROUPING[meth.groupingRef].label}`}
                    <br />Tram en paral·lel ≥ 2 m
                  </div>
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      {children}
    </div>
  );
}
