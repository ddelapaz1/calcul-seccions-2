import type { GeneratedExercise } from './exerciseGenerator';

export interface StudentAnswers {
  serviceCurrentA: string;
  sectionByAmpacity: string;
  theoreticalSectionByDrop: string;
  finalSection: string;
  protectiveSection: string;
}

export interface FieldCheckResult {
  field: keyof StudentAnswers;
  label: string;
  correct: boolean;
  expectedDisplay: string;
  userValue: string;
  feedback: string;
}

export interface ExerciseGrade {
  allCorrect: boolean;
  score: number;
  total: number;
  fields: FieldCheckResult[];
}

function parseLocaleNumber(val: string): number {
  const cleaned = val.trim().replace(',', '.');
  return cleaned === '' ? NaN : Number(cleaned);
}

export function gradeExercise(exercise: GeneratedExercise, answers: StudentAnswers): ExerciseGrade {
  const sol = exercise.solution;
  const fields: FieldCheckResult[] = [];

  // 1. Intensitat de servei (tolerància ±2% o ±0,15 A)
  const userI = parseLocaleNumber(answers.serviceCurrentA);
  const tolI = Math.max(0.15, sol.serviceCurrentA * 0.025);
  const okI = !isNaN(userI) && Math.abs(userI - sol.serviceCurrentA) <= tolI;
  fields.push({
    field: 'serviceCurrentA',
    label: 'Intensitat de servei (I)',
    correct: okI,
    expectedDisplay: `${sol.serviceCurrentA.toFixed(2)} A`,
    userValue: answers.serviceCurrentA || '—',
    feedback: okI
      ? 'Correcte!'
      : `S’esperava ${sol.serviceCurrentA.toFixed(2)} A (${
          sol.effectivePhase === 'trifasic' ? 'I = P / (√3 · U · cos φ)' : 'I = P / (U · cos φ)'
        }).`,
  });

  // 2. Secció per intensitat admissible (match exacte de secció normalitzada)
  const userSi = parseLocaleNumber(answers.sectionByAmpacity);
  const okSi = !isNaN(userSi) && Math.abs(userSi - sol.sectionByAmpacity) < 0.01;
  fields.push({
    field: 'sectionByAmpacity',
    label: 'Secció per intensitat admissible (S_I)',
    correct: okSi,
    expectedDisplay: `${sol.sectionByAmpacity} mm²`,
    userValue: answers.sectionByAmpacity ? `${answers.sectionByAmpacity} mm²` : '—',
    feedback: okSi
      ? `Correcte! (${sol.baseAmpacityAtThermalSection} A base a ${sol.ampacityColumnLabel}).`
      : `S’esperava ${sol.sectionByAmpacity} mm² per a I' = ${sol.correctedCurrentA.toFixed(2)} A a ${sol.ampacityColumnLabel}.`,
  });

  // 3. Secció teòrica per caiguda de tensió (tolerància ±3% o ±0,12 mm²)
  const userSdu = parseLocaleNumber(answers.theoreticalSectionByDrop);
  const tolSdu = Math.max(0.12, sol.theoreticalSectionByDrop * 0.03);
  const okSdu = !isNaN(userSdu) && Math.abs(userSdu - sol.theoreticalSectionByDrop) <= tolSdu;
  fields.push({
    field: 'theoreticalSectionByDrop',
    label: 'Secció teòrica per caiguda de tensió (S_ΔU)',
    correct: okSdu,
    expectedDisplay: `${sol.theoreticalSectionByDrop.toFixed(2)} mm²`,
    userValue: answers.theoreticalSectionByDrop ? `${answers.theoreticalSectionByDrop} mm²` : '—',
    feedback: okSdu
      ? `Correcte! (amb γ = ${sol.gammaAtMaxTemp} m/Ω·mm² i e = ${sol.maxVoltageDropV.toFixed(2)} V).`
      : `S’esperava ${sol.theoreticalSectionByDrop.toFixed(2)} mm² usant γ = ${sol.gammaAtMaxTemp} m/Ω·mm² i e = ${sol.maxVoltageDropV.toFixed(2)} V.`,
  });

  // 4. Secció normalitzada final
  const userFinal = parseLocaleNumber(answers.finalSection);
  const okFinal = !isNaN(userFinal) && Math.abs(userFinal - sol.finalSection) < 0.01;
  fields.push({
    field: 'finalSection',
    label: 'Secció normalitzada final del conductor (S)',
    correct: okFinal,
    expectedDisplay: `${sol.finalSection} mm²`,
    userValue: answers.finalSection ? `${answers.finalSection} mm²` : '—',
    feedback: okFinal
      ? 'Correcte! Compleix simultàniament el criteri tèrmic i el de caiguda de tensió.'
      : `La secció normalitzada correcta és ${sol.finalSection} mm² (màxim entre S_I = ${sol.sectionByAmpacity} mm² i S_ΔU norm. = ${sol.sectionByDrop} mm²).`,
  });

  // 5. Secció del conductor de protecció (PE) — Tabla 2
  const userPe = parseLocaleNumber(answers.protectiveSection);
  const okPe = !isNaN(userPe) && Math.abs(userPe - sol.protectiveSection) < 0.01;
  fields.push({
    field: 'protectiveSection',
    label: 'Secció del conductor de protecció (PE)',
    correct: okPe,
    expectedDisplay: `${sol.protectiveSection} mm²`,
    userValue: answers.protectiveSection ? `${answers.protectiveSection} mm²` : '—',
    feedback: okPe
      ? 'Correcte segons la Tabla 2 de la ITC-BT-19!'
      : `Segons la Tabla 2 de la ITC-BT-19, per a S = ${sol.finalSection} mm² correspon PE = ${sol.protectiveSection} mm².`,
  });

  const score = fields.filter((f) => f.correct).length;
  return {
    allCorrect: score === fields.length,
    score,
    total: fields.length,
    fields,
  };
}
