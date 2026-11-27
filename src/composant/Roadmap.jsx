import { Calendar, Layers3, Sparkles, Check } from 'lucide-react'
import { projetsAVenir, etapes } from '../data'

function Roadmap() {
  return (
    <section className="section roadmap-section" id="a-venir">
      <div className="container">
        <header className="section-head reveal">
          <p className="section-label">Feuille de route</p>
          <h2>Projets à venir</h2>
          <p className="section-intro">
            Ce sur quoi je prévois de travailler ensuite. Chaque projet avance par étapes, de l'idée au lancement.
          </p>
        </header>

        <ol className="roadmap">
          {projetsAVenir.map((p, i) => (
            <li key={p.nom} className={`roadmap-item project-${p.accent} reveal`}
                style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="roadmap-when">
                <span className="roadmap-dot" aria-hidden="true" />
                <span className="roadmap-horizon"><Calendar size={14} /> {p.horizon}</span>
              </div>

              <article className="card roadmap-card">
                <div className="roadmap-top">
                  <span className="roadmap-monogram">{p.initiales}</span>
                  <div>
                    <h3>{p.nom}</h3>
                    <span className="roadmap-cat"><Layers3 size={13} /> {p.categorie}</span>
                  </div>
                  <span className="roadmap-state"><Sparkles size={13} /> {etapes[p.etape]}</span>
                </div>

                <p>{p.description}</p>

                <ol className="stepper" aria-label={`Avancement : étape ${p.etape + 1} sur ${etapes.length}, ${etapes[p.etape]}`}>
                  {etapes.map((e, k) => (
                    <li key={e} className={k < p.etape ? 'done' : k === p.etape ? 'current' : ''}>
                      <span className="step-mark">{k < p.etape ? <Check size={11} strokeWidth={3} /> : null}</span>
                      <span className="step-name">{e}</span>
                    </li>
                  ))}
                </ol>

                <ul className="technology-list" aria-label="Technologies prévues">
                  {p.technologies.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </article>
            </li>
          ))}
        </ol>

        <p className="roadmap-note reveal">
          Une idée de collaboration sur l'un de ces projets ? <a href="#contact">Parlons-en</a>.
        </p>
      </div>
    </section>
  )
}

export default Roadmap
