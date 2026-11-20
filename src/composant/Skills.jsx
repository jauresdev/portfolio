import { competences } from '../data'

function Skills() {
  return (
    <section className="section" id="competences">
      <div className="container">
        <header className="section-head reveal">
          <p className="section-label">Ce que je sais faire</p>
          <h2>Mes compétences</h2>
        </header>

        <div className="skills-groups">
          {competences.map((g, i) => (
            <div key={g.groupe} className="card skill-group reveal"
                 style={{ transitionDelay: `${i * 90}ms` }}>
              <h3>{g.groupe}</h3>
              {g.description && <p className="skill-description">{g.description}</p>}
              <ul>
                {g.items.map((s) => (
                  <li key={s.nom}>
                    <span className="skill-name">{s.nom}</span>
                    <span className="skill-level">{s.niveau}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
