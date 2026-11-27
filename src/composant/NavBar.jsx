import { useState } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { profil } from '../data'
import { useSectionActive } from '../hooks'

const liens = [
  { nom: 'Accueil', id: 'accueil' },
  { nom: 'À propos', id: 'apropos' },
  { nom: 'Compétences', id: 'competences' },
  { nom: 'Projets', id: 'projets' },
  { nom: 'À venir', id: 'a-venir' },
  { nom: 'Contact', id: 'contact' },
]
const ids = liens.map((l) => l.id)

function NavBar() {
  const [ouvert, setOuvert] = useState(false)
  const actif = useSectionActive(ids)
  const fermer = () => setOuvert(false)

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Navigation principale">
        <a href="#accueil" className="logo" onClick={fermer}>
          {profil.nom}<span>.</span>
        </a>

        <ul className="nav-links">
          {liens.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className={actif === l.id ? 'active' : ''}>
                {l.nom}
              </a>
            </li>
          ))}
        </ul>

        {profil.cv && (
          <a className="btn btn-sm btn-primary cv-button" href={profil.cv} download>
            <Download size={16} /> CV
          </a>
        )}

        <button
          className="menu-button"
          onClick={() => setOuvert(!ouvert)}
          aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={ouvert}
        >
          {ouvert ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {ouvert && (
        <div className="mobile-menu">
          {liens.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={fermer}
               className={actif === l.id ? 'active' : ''}>
              {l.nom}
            </a>
          ))}
          {profil.cv && (
            <a className="btn btn-primary" href={profil.cv} download>
              <Download size={18} /> Télécharger mon CV
            </a>
          )}
        </div>
      )}
    </header>
  )
}

export default NavBar
