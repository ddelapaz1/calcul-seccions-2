import {
  getTempCorrectionFactor,
  GROUPING_COUNTS_AIR,
  INSTALLATION_METHODS,
  TABLE_E_GROUPING,
  TABLE_H_BURIED_GROUPING,
  type InstallationMethodId,
} from '../data/itcBt19';
import { Tex } from './Tex';

const TEMPERATURES_C = [10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85];
const TUBE_COUNTS = [1, 2, 3, 4, 5, 6];
const LAYER_FACTORS = [
  { layers: '2', factor: 0.80 },
  { layers: '3', factor: 0.73 },
  { layers: '4 o 5', factor: 0.70 },
  { layers: '6 a 8', factor: 0.68 },
  { layers: '9 o més', factor: 0.66 },
];
const AIR_TUBE_FACTORS = [
  [1.00, 0.94, 0.91, 0.88, 0.87, 0.86],
  [0.92, 0.87, 0.84, 0.81, 0.80, 0.79],
  [0.85, 0.81, 0.78, 0.76, 0.75, 0.74],
  [0.82, 0.78, 0.74, 0.73, 0.72, 0.72],
  [0.80, 0.76, 0.72, 0.71, 0.70, 0.70],
  [0.79, 0.75, 0.71, 0.70, 0.69, 0.68],
];
const BURIED_TUBE_LAYER_FACTORS = [
  [0.87, 0.71, 0.62, 0.57, 0.53, 0.50],
  [0.77, 0.62, 0.53, 0.48, 0.45, 0.42],
  [0.72, 0.57, 0.48, 0.44, 0.40, 0.38],
  [0.68, 0.53, 0.45, 0.40, 0.37, 0.35],
  [0.65, 0.50, 0.42, 0.38, 0.35, 0.32],
];

function formatFactor(factor: number) {
  return factor.toFixed(2).replace('.', ',');
}

export function TemperatureCorrectionTable() {
  return (
    <div>
      <p className="reference-description">
        Factors calculats respecte de 40 °C a l’aire i 25 °C al terreny. Tria la columna del muntatge i l’aïllament i multiplica la intensitat de taula pel factor <Tex>K_t</Tex>.
      </p>
      <div className="formula-box">
        <Tex block>{String.raw`K_t = \sqrt{\dfrac{T_{\text{màx}} - T_{\text{amb}}}{T_{\text{màx}} - T_{\text{ref}}}}`}</Tex>
      </div>
      <div className="table-wrap reference-table-spacing">
        <table className="data-table mono" aria-label="Factors de correcció per temperatura">
          <thead>
            <tr>
              <th scope="col">Temperatura (°C)</th>
              <th scope="col">Aire · PVC/Z1 (70 °C)</th>
              <th scope="col">Aire · XLPE/EPR (90 °C)</th>
              <th scope="col">Terreny · XLPE (90 °C)</th>
            </tr>
          </thead>
          <tbody>
            {TEMPERATURES_C.map((temperature) => (
              <tr key={temperature}>
                <th scope="row">{temperature}</th>
                {[
                  getTempCorrectionFactor(temperature, 'PVC', false),
                  getTempCorrectionFactor(temperature, 'XLPE', false),
                  getTempCorrectionFactor(temperature, 'XLPE', true),
                ].map((factor, column) => (
                  <td key={column}>{factor > 0 ? formatFactor(factor) : '—'}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="reference-description reference-table-spacing">
        El guió indica que la temperatura ambient iguala o supera la temperatura màxima de l’aïllament. Per a temperatures intermèdies, aplica la fórmula.
      </p>
    </div>
  );
}

function TubeLayersTable({ title, factors, firstLayer }: { title: string; factors: number[][]; firstLayer: number }) {
  return (
    <div className="table-wrap">
      <table className="data-table mono" aria-label={title}>
        <thead>
          <tr>
            <th scope="col">Capes en vertical</th>
            {TUBE_COUNTS.map((count) => <th scope="col" key={count}>{count} {count === 1 ? 'tub' : 'tubs'}</th>)}
          </tr>
        </thead>
        <tbody>
          {factors.map((row, index) => (
            <tr key={firstLayer + index}>
              <th scope="row">{firstLayer + index}</th>
              {row.map((factor, column) => <td key={column}>{formatFactor(factor)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function GroupingTables({ highlightMethod }: { highlightMethod?: InstallationMethodId }) {
  return (
    <div className="reference-tables-stack">
      <p className="reference-description">
        Factors <Tex>K_g</Tex> de la GUÍA-BT-19, pàg. 13–15. Tria la taula segons la disposició. El nombre de circuits inclou el que estàs dimensionant. En trams en paral·lel de menys de 2 m, el factor és 1.
      </p>
      <div>
        <h3 className="reference-heading">Taula E · Circuits o cables contigus a l’aire</h3>
        <div className="table-wrap">
          <table className="data-table" aria-label="Taula E: circuits contigus">
            <thead>
              <tr>
                <th scope="col">Disposició</th>
                {GROUPING_COUNTS_AIR.map((count) => <th scope="col" className="mono" key={count}>{count}</th>)}
              </tr>
            </thead>
            <tbody>
              {([1, 2, 3, 4, 5] as const).map((ref) => {
                const row = TABLE_E_GROUPING[ref];
                const isActive = highlightMethod && INSTALLATION_METHODS[highlightMethod].groupingRef === ref;
                return (
                  <tr key={ref} className={isActive ? 'cell-row-hl' : ''}>
                    <th scope="row" className="reference-wrap-cell">Ref. {ref} · {row.label}</th>
                    {GROUPING_COUNTS_AIR.map((count) => <td key={count} className="mono">{formatFactor(row.factors[count])}</td>)}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="reference-description reference-table-spacing">
          Aplicable a grups homogenis amb la mateixa càrrega. Si la separació horitzontal entre cables adjacents supera el doble del seu diàmetre exterior, el factor és 1.
        </p>
      </div>
      <div>
        <h3 className="reference-heading">Taula F · Cables en diverses capes</h3>
        <p className="reference-description">Multiplica el factor de la taula E pel factor addicional de la taula F.</p>
        <div className="table-wrap">
          <table className="data-table mono" aria-label="Taula F: cables en diverses capes">
            <thead>
              <tr>
                <th scope="col">Nombre de capes</th>
                {LAYER_FACTORS.map(({ layers }) => <th scope="col" key={layers}>{layers}</th>)}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Factor addicional</th>
                {LAYER_FACTORS.map(({ layers, factor }) => <td key={layers}>{formatFactor(factor)}</td>)}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div>
        <h3 className="reference-heading">Taula G · Tubs en contacte a l’aire</h3>
        <TubeLayersTable title="Taula G: tubs en contacte a l’aire" factors={AIR_TUBE_FACTORS} firstLayer={1} />
      </div>
      <div>
        <h3 className="reference-heading">Taula H · Tubs enterrats segons la separació</h3>
        <p className="reference-description">Un circuit per tub.</p>
        <div className="table-wrap">
          <table className="data-table mono" aria-label="Taula H: tubs enterrats segons la separació">
            <thead>
              <tr>
                <th scope="col">Nombre de circuits</th>
                <th scope="col">En contacte</th>
                <th scope="col">0,25 m</th>
                <th scope="col">0,50 m</th>
                <th scope="col">1 m</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_H_BURIED_GROUPING.map(({ cables, factors }) => (
                <tr key={cables}>
                  <th scope="row">{cables}</th>
                  {factors.map((factor, column) => <td key={column}>{formatFactor(factor)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div>
        <h3 className="reference-heading">Taula I · Tubs en contacte enterrats o embeguts en formigó</h3>
        <TubeLayersTable title="Taula I: tubs en contacte sota terra o en formigó" factors={BURIED_TUBE_LAYER_FACTORS} firstLayer={2} />
      </div>
    </div>
  );
}
