import { ExternalLink, ArrowUpRight, Code2, Layers3 } from 'lucide-react'
import { Github } from './Icons'
import { projets } from '../data'

function Projets() {
  return (
    <section className="section alt projects-section" id="projets">
      <div className="container">
        <header className="section-head reveal">
          <p className="section-label">Sélection de réalisations</p>
          <h2>Des projets concrets, des solutions utiles.</h2>
          <p className="section-intro">
            Quelques projets sur lesquels j'ai travaillé, de la gestion administrative aux plateformes web et aux services automobiles.
          </p>
        </header>

        <div className="projects-grid">
          {projets.map((p, i) => (
            <article key={p.nom} className={`card project-card project-${p.accent} reveal`}
                     style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="project-visual">
                <span className="project-monogram">{p.initiales}</span>
                <span className="project-category"><Layers3 size={14} /> {p.categorie}</span>
                <span className={`project-status ${p.statut === 'En ligne' ? 'live' : 'progress'}`}>
                  <span />{p.statut}
                </span>
              </div>
              <div className="project-body">
                <h3>{p.nom}</h3>
                <p>{p.description}</p>
                <ul className="technology-list" aria-label="Technologies utilisées">
                  {p.technologies.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <div className="project-links">
                  {p.demo ? (
                    <a href={p.demo} target="_blank" rel="noreferrer">
                      <ExternalLink size={16} /> Visiter le projet <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <span className="project-private"><Code2 size={16} /> Projet en cours de développement</span>
                  )}
                  {p.github && <a href={p.github} target="_blank" rel="noreferrer"><Github size={16} /> Code</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projets
