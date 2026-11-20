import { useState } from 'react'
import { Mail, Send, Phone, MessageCircle } from 'lucide-react'
import { Github, Linkedin } from './Icons'
import { profil } from '../data'

function Contact() {
  const [nom, setNom] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [envoye, setEnvoye] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // Ouvre le client mail de l'utilisateur avec le message pré-rempli.
    const sujet = encodeURIComponent(`Message de ${nom} depuis votre portfolio`)
    const corps = encodeURIComponent(`${message}\n\n— ${nom} (${email})`)
    window.location.href = `mailto:${profil.email}?subject=${sujet}&body=${corps}`
    setEnvoye(true)
    setNom(''); setEmail(''); setMessage('')
  }

  return (
    <section className="section" id="contact">
      <div className="container contact-layout">
        <div className="reveal">
          <p className="section-label">Travaillons ensemble</p>
          <h2>Me contacter</h2>
          <p className="contact-intro">
            Une opportunité, un stage ou un projet ? Parlons-en : je réponds
            avec plaisir et dès que possible.
          </p>

          <ul className="contact-infos">
            {profil.email && (
              <li><Mail size={18} /><a href={`mailto:${profil.email}`}>{profil.email}</a></li>
            )}
            {profil.telephone && (
              <li><Phone size={18} /><a href={`tel:${profil.telephone.replaceAll(' ', '')}`}>{profil.telephone}</a></li>
            )}
            {profil.whatsapp && (
              <li><MessageCircle size={18} /><a href={`https://wa.me/${profil.whatsapp}`} target="_blank" rel="noreferrer">Me contacter sur WhatsApp</a></li>
            )}
            {profil.github && (
              <li><Github size={18} /><a href={profil.github} target="_blank" rel="noreferrer">GitHub</a></li>
            )}
            {profil.linkedin && (
              <li><Linkedin size={18} /><a href={profil.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            )}
          </ul>
        </div>

        {profil.email ? (
          <form className="card contact-form reveal" onSubmit={handleSubmit}>
            <label htmlFor="nom">Nom complet</label>
            <input id="nom" type="text" autoComplete="name" value={nom}
                   onChange={(e) => setNom(e.target.value)} placeholder="Votre nom" required />

            <label htmlFor="email">Adresse e-mail</label>
            <input id="email" type="email" autoComplete="email" value={email}
                   onChange={(e) => setEmail(e.target.value)} placeholder="exemple@email.com" required />

            <label htmlFor="message">Message</label>
            <textarea id="message" rows="5" value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Écrivez votre message ici…" required />

            <button type="submit" className="btn btn-primary">
              <Send size={18} /> Envoyer le message
            </button>
            {envoye && (
              <p className="form-ok" role="status">
                Votre application de messagerie s'ouvre : il ne reste qu'à envoyer le message. Merci !
              </p>
            )}
          </form>
        ) : (
          <div className="card reveal">
            <p className="contact-intro">
              Renseignez votre adresse e-mail dans <code>src/data.js</code> pour activer le formulaire de contact.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Contact
