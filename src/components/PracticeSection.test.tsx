import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { generatePracticeExercise } from '../engine/exerciseGenerator';
import { PracticeSection } from './PracticeSection';
import { ReferenceTablesPanel } from './ReferenceTablesPanel';

describe('calcul_seccions_v2', () => {
  it('genera un enunciat amb les dades del repte i sense clau de respostes', () => {
    const exercise = generatePracticeExercise('avancat', 'Al');

    expect(exercise.input.material).toBe('Al');
    expect(exercise.statement).toContain('alumini');
    expect(exercise).not.toHaveProperty('solution');
  });

  it('mostra la guia, les taules i els camps en blanc per resoldre l’exercici', () => {
    const markup = renderToStaticMarkup(<PracticeSection onViewMethod={() => {}} />);

    expect(markup).toContain('Seqüència de càlcul pas a pas');
    expect(markup).toContain('Taules de referència');
    expect(markup).toContain('Els teus càlculs');
    expect(markup.match(/inputmode="decimal"[^>]+value=""/gi)).toHaveLength(2);
    expect(markup.match(/<option value="" selected="">/g)).toHaveLength(3);
    expect(markup).not.toMatch(/<form\b|Comprovar resultats|Veure resolució|Tolerància|katex-error/);
  });

  it('mostra els factors de temperatura per a les condicions de referència', () => {
    const markup = renderToStaticMarkup(<ReferenceTablesPanel initialTab="temperature" />);

    expect(markup).toContain('Factors de correcció per temperatura');
    expect(markup).toContain('<th scope="row">25</th><td>1,22</td><td>1,14</td><td>1,00</td>');
    expect(markup).toContain('<th scope="row">40</th><td>1,00</td><td>1,00</td><td>0,88</td>');
    expect(markup).toContain('<th scope="row">70</th><td>—</td>');
  });

  it('permet consultar l’agrupació de tubs soterrats segons la separació', () => {
    const markup = renderToStaticMarkup(<ReferenceTablesPanel initialTab="grouping" />);

    expect(markup).toContain('Taula H · Tubs enterrats segons la separació');
    expect(markup).toContain('<th scope="row">6</th><td>0,60</td><td>0,80</td><td>0,80</td><td>0,90</td>');
  });
});
