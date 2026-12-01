import { useId } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { STANDARD_SECTIONS } from '../data/itcBt19';
import { formatSectionLabel } from '../engine/exerciseGenerator';
import type { ExerciseGrade, StudentAnswers } from '../engine/exerciseGrading';
import { Tex } from './Tex';

export const EMPTY_ANSWERS: StudentAnswers = {
  serviceCurrentA: '',
  sectionByAmpacity: '',
  theoreticalSectionByDrop: '',
  finalSection: '',
  protectiveSection: '',
};

interface ExerciseAnswerFieldsProps {
  answers: StudentAnswers;
  onAnswerChange: (field: keyof StudentAnswers, value: string) => void;
  grade?: ExerciseGrade | null;
}

export function ExerciseAnswerFields({ answers, onAnswerChange, grade }: ExerciseAnswerFieldsProps) {
  const id = useId();
  const withCorrection = grade !== undefined;
  const fieldFeedback = (key: keyof StudentAnswers) => grade?.fields.find((field) => field.field === key);

  return (
    <>
      {/* 1. Intensitat */}
      <div className="field-group">
        <label className="field-label" htmlFor={`${id}-serviceCurrentA`}>
          <span>1. Intensitat de servei <Tex>I</Tex> (A)</span>
          {withCorrection && <span className="field-hint">Tolerància ±2,5%</span>}
        </label>
        <input
          id={`${id}-serviceCurrentA`}
          type="text"
          inputMode="decimal"
          placeholder={withCorrection ? 'Ex. 42,50' : undefined}
          className="input mono"
          value={answers.serviceCurrentA}
          onChange={(e) => onAnswerChange('serviceCurrentA', e.target.value)}
        />
        {fieldFeedback('serviceCurrentA') && (
          <FeedbackLine item={fieldFeedback('serviceCurrentA')!} />
        )}
      </div>

      {/* 2. Secció per intensitat */}
      <div className="field-group">
        <label className="field-label" htmlFor={`${id}-sectionByAmpacity`}>
          <span>2. Secció normalitzada per criteri d’intensitat <Tex>S_I</Tex> (mm²)</span>
        </label>
        <select
          id={`${id}-sectionByAmpacity`}
          className="select mono"
          value={answers.sectionByAmpacity}
          onChange={(e) => onAnswerChange('sectionByAmpacity', e.target.value)}
        >
          <option value="">— Selecciona una secció —</option>
          {STANDARD_SECTIONS.map((s) => (
            <option key={s} value={s}>
              {formatSectionLabel(s)}
            </option>
          ))}
        </select>
        {fieldFeedback('sectionByAmpacity') && (
          <FeedbackLine item={fieldFeedback('sectionByAmpacity')!} />
        )}
      </div>

      {/* 3. Secció teòrica caiguda de tensió */}
      <div className="field-group">
        <label className="field-label" htmlFor={`${id}-theoreticalSectionByDrop`}>
          <span>3. Secció teòrica per caiguda de tensió <Tex>{String.raw`S_{\Delta U}`}</Tex> (mm²)</span>
          <span className="field-hint">Valor calculat amb decimals</span>
        </label>
        <input
          id={`${id}-theoreticalSectionByDrop`}
          type="text"
          inputMode="decimal"
          placeholder={withCorrection ? 'Ex. 12,45' : undefined}
          className="input mono"
          value={answers.theoreticalSectionByDrop}
          onChange={(e) => onAnswerChange('theoreticalSectionByDrop', e.target.value)}
        />
        {fieldFeedback('theoreticalSectionByDrop') && (
          <FeedbackLine item={fieldFeedback('theoreticalSectionByDrop')!} />
        )}
      </div>

      {/* 4. Secció normalitzada final */}
      <div className="field-group">
        <label className="field-label" htmlFor={`${id}-finalSection`}>
          <span>4. Secció normalitzada final del conductor actiu (mm²)</span>
        </label>
        <select
          id={`${id}-finalSection`}
          className="select mono"
          value={answers.finalSection}
          onChange={(e) => onAnswerChange('finalSection', e.target.value)}
        >
          <option value="">— Selecciona el cable normalitzat —</option>
          {STANDARD_SECTIONS.map((s) => (
            <option key={s} value={s}>
              {formatSectionLabel(s)}
            </option>
          ))}
        </select>
        {fieldFeedback('finalSection') && (
          <FeedbackLine item={fieldFeedback('finalSection')!} />
        )}
      </div>

      {/* 5. Conductor de protecció PE */}
      <div className="field-group">
        <label className="field-label" htmlFor={`${id}-protectiveSection`}>
          <span>5. Secció mínima del conductor de protecció PE (mm²)</span>
          <span className="field-hint">Tabla 2 ITC-BT-19</span>
        </label>
        <select
          id={`${id}-protectiveSection`}
          className="select mono"
          value={answers.protectiveSection}
          onChange={(e) => onAnswerChange('protectiveSection', e.target.value)}
        >
          <option value="">— Selecciona la secció PE —</option>
          {STANDARD_SECTIONS.map((s) => (
            <option key={s} value={s}>
              {formatSectionLabel(s)}
            </option>
          ))}
        </select>
        {fieldFeedback('protectiveSection') && (
          <FeedbackLine item={fieldFeedback('protectiveSection')!} />
        )}
      </div>
    </>
  );
}

const FeedbackLine: React.FC<{ item: ExerciseGrade['fields'][number] }> = ({ item }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'flex-start',
      gap: '0.35rem',
      fontSize: '0.77rem',
      color: item.correct ? 'var(--emerald)' : 'var(--red)',
      fontWeight: 600,
      marginTop: '0.15rem',
    }}
  >
    {item.correct ? (
      <CheckCircle2 size={14} style={{ flexShrink: 0, marginTop: 2 }} />
    ) : (
      <XCircle size={14} style={{ flexShrink: 0, marginTop: 2 }} />
    )}
    <span>{item.feedback}</span>
  </div>
);
