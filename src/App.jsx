import { useState } from 'react'
import './App.css'
import RadarSweep from './components/RadarSweep'
import ScopeTrace from './components/ScopeTrace'
import MissionClock from './components/MissionClock'

const PALETTE = [
  { name: 'Phosphor', hex: 'accent', varName: '--phosphor' },
  { name: 'Steel', hex: 'structural', varName: '--steel' },
  { name: 'Ink', hex: 'text', varName: '--ink' },
  { name: 'Panel', hex: 'surface', varName: '--panel', bordered: true },
  { name: 'Nominal', hex: 'status: ok', varName: '--nominal' },
  { name: 'Critical', hex: 'status: alert', varName: '--critical' },
]

const TELEMETRY = [
  { channel: 'Altitude', value: '412,904 m', status: 'nominal' },
  { channel: 'Velocity', value: '7,661 m/s', status: 'nominal' },
  { channel: 'Cabin pressure', value: '101.2 kPa', status: 'nominal' },
  { channel: 'Fuel cell 2', value: '18.4%', status: 'caution' },
  { channel: 'Hull temp, aft', value: '−58.3°C', status: 'critical' },
]

function Pill({ status, children }) {
  return <span className={`pill pill-${status}`}>{children}</span>
}

export default function App() {
  const [uplink, setUplink] = useState(true)

  return (
    <>
      <div className="console-strip">
        <span className="status">
          <span className="led" /> SYSTEM NOMINAL
        </span>
        <span>BUSHO / STUDY CONSOLE</span>
      </div>

      <div className="wrap">
        <section className="hero">
          <RadarSweep />
          <p className="eyebrow">Busho — a study console for high school</p>
          <h1>Built like a flight console</h1>
          <p className="lede">
            Every gauge here means something. <strong>Amber</strong> marks the one thing that
            should pull your eye first — an assignment due, a grade that dropped. <strong>Steel</strong> does
            the quiet structural work. The semantic trio — nominal, caution, critical — never
            touches the accent, so your progress stays legible even under the brand.
          </p>
        </section>

        <section className="panel" aria-labelledby="pwr-h">
          <div className="panel-head">
            <span className="panel-tag">PWR</span>
            <h2 id="pwr-h">Palette</h2>
          </div>
          <p className="panel-note">
            Six cells. One accent, one structural neutral, three status states, two grounds.
          </p>
          <div className="swatches">
            {PALETTE.map((s) => (
              <div className="swatch" key={s.name}>
                <div
                  className="swatch-fill"
                  style={{
                    background: `var(${s.varName})`,
                    borderBottom: s.bordered ? '1px solid var(--line)' : undefined,
                  }}
                />
                <div className="swatch-label">
                  <span className="swatch-name">{s.name}</span>
                  <span className="swatch-hex">{s.hex}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="panel" aria-labelledby="sig-h">
          <div className="panel-head">
            <span className="panel-tag">SIG</span>
            <h2 id="sig-h">Type</h2>
          </div>
          <p className="panel-note">
            Futura carries the plaque copy — the same face NASA set on the Apollo 11 mission
            patch. Avenir reads the long paragraphs. Mono holds anything that needs to line up in
            columns.
          </p>
          <div className="type-row">
            <div className="type-role">
              Display
              <small>Futura</small>
            </div>
            <div className="sample-display">Aa Bb Cc 0123</div>
          </div>
          <div className="type-row">
            <div className="type-role">
              Body
              <small>Avenir Next</small>
            </div>
            <div className="sample-body">
              Set for reading, not shouting — this is the face that carries a paragraph like this
              one without fatigue, at a comfortable measure of well under seventy characters per
              line.
            </div>
          </div>
          <div className="type-row">
            <div className="type-role">
              Data
              <small>SF Mono</small>
            </div>
            <div className="sample-mono">04:12:37&nbsp;&nbsp;+018.2&nbsp;&nbsp;NOMINAL</div>
          </div>
        </section>

        <section className="panel" aria-labelledby="ctrl-h">
          <div className="panel-head">
            <span className="panel-tag">CTRL</span>
            <h2 id="ctrl-h">Components</h2>
          </div>
          <p className="panel-note">
            Controls read as physical: a filled switch for the primary action, outlined for
            everything reversible.
          </p>
          <div className="ctrl-grid">
            <div>
              <div className="btn-row">
                <button className="btn-primary">Engage</button>
                <button className="btn-secondary">Standby</button>
                <button className="btn-critical">Abort</button>
              </div>
              <div className="toggle-row">
                <span className="switch">
                  <input
                    type="checkbox"
                    id="uplink"
                    checked={uplink}
                    onChange={(e) => setUplink(e.target.checked)}
                  />
                  <span className="track" />
                  <span className="thumb" />
                </span>
                <label htmlFor="uplink">Telemetry uplink</label>
              </div>
              <div className="pill-row">
                <Pill status="nominal">Nominal</Pill>
                <Pill status="caution">Caution</Pill>
                <Pill status="critical">Critical</Pill>
              </div>
            </div>
          </div>
        </section>

        <section className="panel" aria-labelledby="tlm-h">
          <div className="panel-head">
            <span className="panel-tag">TLM</span>
            <h2 id="tlm-h">Telemetry (demo)</h2>
          </div>
          <p className="panel-note">
            Illustrative readout — not live data. Numbers stay tabular so a channel&rsquo;s value
            doesn&rsquo;t jitter sideways when it updates.
          </p>
          <div className="tlm-grid">
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Channel</th>
                    <th>Value</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {TELEMETRY.map((row) => (
                    <tr key={row.channel}>
                      <td>{row.channel}</td>
                      <td>{row.value}</td>
                      <td>
                        <Pill status={row.status}>
                          {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
                        </Pill>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="scope-device">
              <div className="scope-label">
                <span>TLM.04 — SIGNAL</span>
                <span>DEMO TRACE</span>
              </div>
              <div className="scope-screen">
                <ScopeTrace />
              </div>
              <div className="clock">
                <span>ELAPSED</span>
                <MissionClock />
              </div>
            </div>
          </div>
        </section>

        <footer>
          <span>Busho — study console</span>
          <span>Palette · Type · Components · No real telemetry</span>
        </footer>
      </div>
    </>
  )
}
