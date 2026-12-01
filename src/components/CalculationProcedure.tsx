import { Zap } from 'lucide-react';
import { CONDUCTOR_COLORS } from '../data/itcBt19';
import { Tex } from './Tex';

export function CalculationProcedure({ id }: { id?: string }) {
  return (
    <section className="card reference-anchor" id={id} style={{ marginBottom: '1.25rem' }}>
      <div className="card-header">
        <h2 className="card-title">
          <Zap size={18} color="var(--blue)" />
          Seqüència de càlcul pas a pas
        </h2>
        <span className="badge badge-slate">ITC-BT-19 + GUÍA-BT-ANEXO 2</span>
      </div>

      <div className="grid-2">
        <div className="step-card" style={{ boxShadow: 'none' }}>
          <div className="step-head">
            <div className="step-num-wrap">
              <span className="step-num">1</span>
              <h4 className="step-title">Intensitat de servei (<Tex>I_b</Tex>)</h4>
            </div>
            <span className="badge badge-slate">Monofàsic vs Trifàsic</span>
          </div>
          <p style={{ margin: '0 0 0.55rem', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
            Calcula la intensitat amb la potència activa prevista <Tex>P</Tex> (W), la tensió nominal <Tex>U</Tex> (230 V o 400 V) i el factor de potència <Tex>\cos\varphi</Tex>.
          </p>
          <div className="formula-box">
            <Tex block>{String.raw`\text{Monofàsic (230 V):}\quad I_b = \dfrac{P}{U\cos\varphi}`}</Tex>
            <Tex block>{String.raw`\text{Trifàsic (400 V):}\quad I_b = \dfrac{P}{\sqrt{3}\,U\cos\varphi}`}</Tex>
          </div>
          <p style={{ margin: '0.5rem 0 0', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
            Converteix els kW a W abans de calcular. En trifàsic equilibrat, fes servir la tensió entre fases.
          </p>
        </div>

        <div className="step-card" style={{ boxShadow: 'none' }}>
          <div className="step-head">
            <div className="step-num-wrap">
              <span className="step-num">2</span>
              <h4 className="step-title">Factors de correcció (<Tex>K_t</Tex> i <Tex>K_g</Tex>)</h4>
            </div>
            <span className="badge badge-copper">Condicions reals</span>
          </div>
          <p style={{ margin: '0 0 0.55rem', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
            Tria <Tex>K_t</Tex> a la taula de temperatura segons l’ambient i l’aïllament. Tria <Tex>K_g</Tex> segons la disposició i el nombre total de circuits, inclòs el que estàs dimensionant.
          </p>
          <div className="formula-box copper">
            <Tex block>{String.raw`K_t = \sqrt{\dfrac{T_{\text{màx}} - T_{\text{amb}}}{T_{\text{màx}} - T_{\text{ref}}}}`}</Tex>
            <Tex block>{String.raw`I_{\text{requerida a taula}} = \dfrac{I_b}{K_t \cdot K_g}`}</Tex>
          </div>
          <p style={{ margin: '0.5rem 0 0', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
            Les temperatures de referència són 40 °C a l’aire i 25 °C al terreny. Per als exercicis amb agrupació, consulta la taula E a l’aire o la H per a tubs enterrats en contacte. Si el tram en paral·lel és inferior a 2 m, el factor d’agrupació és 1.
          </p>
        </div>

        <div className="step-card" style={{ boxShadow: 'none' }}>
          <div className="step-head">
            <div className="step-num-wrap">
              <span className="step-num">3</span>
              <h4 className="step-title">Secció per criteri tèrmic (<Tex>S_I</Tex>)</h4>
            </div>
            <span className="badge badge-blue">Taula A, mètode G o taula D</span>
          </div>
          <p style={{ margin: '0 0 0.55rem', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
            Tria la taula segons el material i el muntatge. Localitza la columna amb el mètode d’instal·lació, el nombre de conductors carregats (2x o 3x) i l’aïllament. Busca de menor a major la primera secció amb una intensitat de taula igual o superior a la requerida.
          </p>
          <div className="formula-box">
            <Tex block>{String.raw`\text{Condició tèrmica:}\quad I_{\text{taula}}(S_I)\cdot K_t \cdot K_g \geq I_b`}</Tex>
          </div>
        </div>

        <div className="step-card" style={{ boxShadow: 'none' }}>
          <div className="step-head">
            <div className="step-num-wrap">
              <span className="step-num">4</span>
              <h4 className="step-title">Secció per caiguda de tensió (<Tex>{String.raw`S_{\Delta U}`}</Tex>)</h4>
            </div>
            <span className="badge badge-emerald">Anexo 2</span>
          </div>
          <p style={{ margin: '0 0 0.55rem', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
            Converteix el límit percentual a volts amb <Tex>{String.raw`e = \frac{\%}{100}\cdot U`}</Tex>. Per a la primera estimació, tria la conductivitat <Tex>\gamma</Tex> del material a la temperatura màxima de l’aïllament. Fes servir <Tex>P</Tex> en W i <Tex>L</Tex> en m.
          </p>
          <div className="formula-box emerald">
            <Tex block>{String.raw`\text{Monofàsic:}\quad S_{\Delta U} = \dfrac{2\cdot P\cdot L}{\gamma\cdot e\cdot U}`}</Tex>
            <Tex block>{String.raw`\text{Trifàsic:}\quad S_{\Delta U} = \dfrac{P\cdot L}{\gamma\cdot e\cdot U}`}</Tex>
          </div>
          <p style={{ margin: '0.5rem 0 0', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
            Les fórmules simplificades consideren negligible la reactància. Si la secció supera 120 mm², comprova la caiguda amb el mètode detallat del GUÍA-BT-ANEXO 2. Per afinar el càlcul, pots estimar la temperatura del conductor amb <Tex>{String.raw`T = T_{\text{amb}} + (T_{\text{màx}} - T_{\text{amb}})\left(\frac{I_b}{I_z}\right)^2`}</Tex>, on <Tex>I_z</Tex> és la intensitat admissible corregida per a la secció que comproves.
          </p>
        </div>

        <div className="step-card" style={{ boxShadow: 'none' }}>
          <div className="step-head">
            <div className="step-num-wrap">
              <span className="step-num">5</span>
              <h4 className="step-title">Secció definitiva normalitzada</h4>
            </div>
            <span className="badge badge-slate">Normalització</span>
          </div>
          <p style={{ margin: '0 0 0.55rem', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
            Pren la <strong>més gran</strong> de les dues seccions. Tria la primera secció normalitzada de la taula que sigui igual o superior a aquest valor i respecti el mínim exigible al circuit.
          </p>
          <div className="formula-box">
            <Tex block>{String.raw`S = \max\left(S_I,\ S_{\Delta U}\right) \;\rightarrow\; \text{secció normalitzada superior}`}</Tex>
            <div style={{ marginTop: '0.2rem' }}>1,5 · 2,5 · 4 · 6 · 10 · 16 · 25 · 35 · 50 · 70 · 95 · 120 · 150 · 185 · 240 · 300 mm²</div>
          </div>
        </div>

        <div className="step-card" style={{ boxShadow: 'none' }}>
          <div className="step-head">
            <div className="step-num-wrap">
              <span className="step-num">6</span>
              <h4 className="step-title">Neutre, protecció (PE) i verificacions</h4>
            </div>
            <span className="badge badge-slate">ITC-BT-19 2.2.4 &amp; 2.3</span>
          </div>
          <p style={{ margin: '0 0 0.55rem', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
            En instal·lacions interiors, pren la mateixa secció per al neutre i les fases, llevat de justificació per càlcul. Si el PE és del mateix metall, aplica la <strong>taula 2</strong> i els mínims corresponents a la seva canalització.
          </p>
          <div className="wire-swatches">
            {CONDUCTOR_COLORS.map((c) => (
              <span key={c.role} className="wire-pill" style={{ fontSize: '0.73rem' }}>
                <span
                  className={`wire-dot ${c.stripeHex ? 'pe' : ''}`}
                  style={c.stripeHex ? undefined : { backgroundColor: c.hex }}
                />
                {c.role}: {c.colorName}
              </span>
            ))}
          </div>
          <p style={{ margin: '0.5rem 0 0', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
            Si disposes de les dades de la protecció, comprova les condicions de sobrecàrrega <Tex>{String.raw`I_b \leq I_n \leq I_z`}</Tex> i <Tex>{String.raw`I_2 \leq 1{,}45\,I_z`}</Tex>. Per a curtcircuits de fins a 5 s, comprova <Tex>{String.raw`I^2t \leq k^2S^2`}</Tex> amb l’energia que deixa passar la protecció i el coeficient <Tex>k</Tex> del conductor.
          </p>
        </div>
      </div>
    </section>
  );
}
