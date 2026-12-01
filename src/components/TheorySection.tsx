import React from 'react';
import { BookOpen, Cable, Flame, Gauge, ShieldAlert, Thermometer } from 'lucide-react';
import { INSULATIONS, MATERIALS } from '../data/itcBt19';
import { ReferenceTablesPanel } from './ReferenceTablesPanel';
import { CalculationProcedure } from './CalculationProcedure';

interface TheorySectionProps {
  primaryAction: { label: string; onClick: () => void };
  onGoToViewer: () => void;
}

export const TheorySection: React.FC<TheorySectionProps> = ({ primaryAction, onGoToViewer }) => {
  return (
    <div>
      <div className="section-hero">
        <div>
          <span className="section-eyebrow">
            <BookOpen size={13} /> REBT · RD 842/2002 · ITC-BT-19 &amp; GUÍA-BT-ANEXO 2
          </span>
          <h1 className="section-title">Procediment per al càlcul de seccions de conductors</h1>
          <p className="section-lead">
            Determinar la secció reglamentària d’un cable consisteix a trobar la secció normalitzada mínima que satisfà simultàniament els tres criteris de seguretat i funcionament: <strong>escalfament</strong>, <strong>caiguda de tensió</strong> i <strong>curtcircuit</strong>.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={primaryAction.onClick}>
            {primaryAction.label}
          </button>
          <button className="btn btn-outline" onClick={onGoToViewer}>
            Veure mètodes en 3D
          </button>
        </div>
      </div>

      {/* 3 Criteris Reglamentaris */}
      <div className="grid-3 criteria-grid" style={{ marginBottom: '1.25rem' }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.5rem' }}>
            <span className="badge badge-copper">
              <Flame size={13} /> Criteri 1
            </span>
            <h3 style={{ margin: 0, fontSize: '0.98rem' }}>Intensitat màxima admissible</h3>
          </div>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>
            En règim permanent, el conductor no ha de superar mai la temperatura màxima del seu aïllament (<strong>70 °C</strong> en PVC/Z1 o <strong>90 °C</strong> en XLPE/EPR). Depèn del material, del mètode d’instal·lació, la temperatura ambient i l’agrupació de circuits.
          </p>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.5rem' }}>
            <span className="badge badge-blue">
              <Gauge size={13} /> Criteri 2
            </span>
            <h3 style={{ margin: 0, fontSize: '0.98rem' }}>Caiguda de tensió</h3>
          </div>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>
            La diferència de tensió entre l’origen de la instal·lació i qualsevol receptor no pot superar els límits de la ITC-BT-19 (<strong>3%</strong> habitatges i enllumenat, <strong>5%</strong> força, <strong>4,5%/6,5%</strong> amb trafo propi). Sol ser determinant en línies llargues.
          </p>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.5rem' }}>
            <span className="badge badge-amber">
              <ShieldAlert size={13} /> Criteri 3
            </span>
            <h3 style={{ margin: 0, fontSize: '0.98rem' }}>Curtcircuit i proteccions</h3>
          </div>
          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>
            En curtcircuit (&lt; 5 s), el cable no pot superar <strong>160 °C</strong> (termoplàstics) o <strong>250 °C</strong> (termoestables). Cal verificar que el conductor suporta l’energia que deixa passar la protecció fins que desconnecta el circuit.
          </p>
        </div>
      </div>

      <CalculationProcedure />

      {/* Propietats dels materials i aïllaments */}
      <div className="grid-2" style={{ marginBottom: '1.25rem' }}>
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              <Cable size={17} color="var(--copper)" /> Material conductor: Coure vs Alumini
            </h3>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Propietat</th>
                  <th className="mono">Coure (Cu)</th>
                  <th className="mono">Alumini (Al)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Conductivitat γ a 20 °C</td>
                  <td className="mono">{MATERIALS.Cu.gamma20} m/Ω·mm²</td>
                  <td className="mono">{MATERIALS.Al.gamma20} m/Ω·mm²</td>
                </tr>
                <tr>
                  <td>Conductivitat γ a 70 °C (PVC/Z1)</td>
                  <td className="mono" style={{ fontWeight: 700 }}>{MATERIALS.Cu.gamma70} m/Ω·mm²</td>
                  <td className="mono" style={{ fontWeight: 700 }}>{MATERIALS.Al.gamma70} m/Ω·mm²</td>
                </tr>
                <tr>
                  <td>Conductivitat γ a 90 °C (XLPE/EPR)</td>
                  <td className="mono" style={{ fontWeight: 700 }}>{MATERIALS.Cu.gamma90} m/Ω·mm²</td>
                  <td className="mono" style={{ fontWeight: 700 }}>{MATERIALS.Al.gamma90} m/Ω·mm²</td>
                </tr>
                <tr>
                  <td>Resistivitat ρ a 20 °C</td>
                  <td className="mono">0,018 Ω·mm²/m</td>
                  <td className="mono">0,029 Ω·mm²/m</td>
                </tr>
                <tr>
                  <td>Coeficient α</td>
                  <td className="mono">0,00392 °C⁻¹</td>
                  <td className="mono">0,00403 °C⁻¹</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginBottom: 0 }}>
            <strong>Nota reglamentària:</strong> {MATERIALS.Cu.notes} {MATERIALS.Al.notes}
          </p>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">
              <Thermometer size={17} color="var(--blue)" /> Aïllaments i temperatura màxima
            </h3>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Tipus d’aïllament</th>
                  <th className="mono">T_màx permanent</th>
                  <th className="mono">T_màx curtcircuit</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ whiteSpace: 'normal' }}>
                    <strong>{INSULATIONS.PVC.name}</strong>
                    <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', fontWeight: 400 }}>
                      {INSULATIONS.PVC.examples}
                    </div>
                  </td>
                  <td className="mono" style={{ fontWeight: 700 }}>{INSULATIONS.PVC.maxTemp} °C</td>
                  <td className="mono">{INSULATIONS.PVC.shortCircuitTemp} °C</td>
                </tr>
                <tr>
                  <td style={{ whiteSpace: 'normal' }}>
                    <strong>{INSULATIONS.XLPE.name}</strong>
                    <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', fontWeight: 400 }}>
                      {INSULATIONS.XLPE.examples}
                    </div>
                  </td>
                  <td className="mono" style={{ fontWeight: 700 }}>{INSULATIONS.XLPE.maxTemp} °C</td>
                  <td className="mono">{INSULATIONS.XLPE.shortCircuitTemp} °C</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginBottom: 0 }}>
            Un cable XLPE (90 °C) admet més intensitat que un cable PVC (70 °C) de la mateixa secció, però a plena càrrega té una conductivitat lleugerament inferior (γ₉₀ = 44 vs γ₇₀ = 48 en Cu) perquè la resistència augmenta amb la temperatura.
          </p>
        </div>
      </div>

      {/* Taules de referència interactives */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Taules oficials de referència (ITC-BT-19 / GUÍA-BT-19)</h2>
        </div>
        <ReferenceTablesPanel />
      </div>
    </div>
  );
};
