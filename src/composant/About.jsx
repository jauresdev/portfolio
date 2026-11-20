import { Code2, BarChart3, Database, GraduationCap, BriefcaseBusiness, MapPin } from 'lucide-react'
import { apropos } from '../data'

const icones = { code: Code2, chart: BarChart3, database: Database }

function About() {
  return (
    <section className="section alt" id="apropos">
      <div className="container">
        <header className="section-head reveal">
          <p className="section-label">Mon parcours</p>
          <h2>À propos de moi</h2>
          <p className="section-intro">Un profil polyvalent à la croisée de la donnée, du développement et des besoins métiers.</p>
        </header>

        <div className="about-content">
          <div className="about-text reveal">
            {apropos.paragraphes.map((p) => <p key={p}>{p}</p>)}
            <div className="about-facts">
              {apropos.infos.map((info, i) => {
                const Icon = [GraduationCap, BriefcaseBusiness, BriefcaseBusiness, MapPin][i]
                return (
                  <div className="about-fact" key={info.label}>
                    <span className="fact-icon"><Icon size={17} /></span>
                    <span><small>{info.label}</small><strong>{info.valeur}</strong></span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="about-cards">
            {apropos.cartes.map((c, i) => {
              const Icone = icones[c.icone]
              return (
                <article key={c.titre} className="card about-card reveal"
                         style={{ transitionDelay: `${i * 90}ms` }}>
                  <span className="icon-box"><Icone size={22} /></span>
                  <div>
                    <h3>{c.titre}</h3>
                    <p>{c.texte}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
