import { useState } from 'react'

const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL?.trim() || 'marcos.garciacastillo459@gmail.com'
const options = ['Oportunidad laboral o práctica', 'Sitio web', 'Sistema web', 'Otro']

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })
  const [status, setStatus] = useState('')

  const setField = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }))
    setStatus('')
  }

  const buildMessage = () => `Mensaje desde el portafolio

Nombre: ${form.name}
Correo: ${form.email}
Motivo: ${form.service}

Mensaje:
${form.message}`

  async function handleSubmit(event) {
    event.preventDefault()
    const message = buildMessage()

    if (CONTACT_EMAIL) {
      const url = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Contacto desde tu portafolio')}&body=${encodeURIComponent(message)}`
      window.location.href = url
      setStatus('Se abrió tu aplicación de correo. Revisa la solicitud y confirma el envío desde allí.')
      return
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(message)
      } else {
        const textArea = document.createElement('textarea')
        textArea.value = message
        document.body.appendChild(textArea)
        textArea.select()
        const copied = document.execCommand('copy')
        textArea.remove()
        if (!copied) throw new Error('No se pudo copiar')
      }
      setStatus('Tu solicitud se copió al portapapeles. El envío directo se habilita al configurar el correo.')
    } catch {
      setStatus('No se pudo copiar automáticamente. Puedes seleccionar y copiar el contenido del formulario; el correo aún no está configurado.')
    }
  }

  return (
    <main id="main-content">
      <section className="page-hero site-container contact-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="page-hero-info">
          
          <h1>Las buenas ideas <em>empiezan hablando.</em></h1>
          <p>Escríbeme sobre una oportunidad, una práctica o un proyecto.</p>
        </div>
        <div className="page-hero-aside">
          <span className="aside-symbol">□</span>
          <p>HABLEMOS.</p>
        </div>
      </section>

      <section className="contact-section section-padding site-container">
        <div className="contact-info">
          <h2>Envíame un <em>mensaje.</em></h2>
          <p>El formulario prepara un correo en tu aplicación.</p>
          <div className="contact-information">
            <div>
              <span>Correo</span>
              <p>marcos.garciacastillo459@gmail.com</p>
            </div>
            <div>
              <span>GitHub</span>
              <p>github.com/MarcosGarciaC</p>
            </div>
            <div>
              <span>Ubicación</span>
              <p>Managua, Nicaragua</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <span className="form-eyebrow">Tu mensaje</span>
          <div className="form-row">
            <label>
              Tu nombre
              <input required type="text" autoComplete="name" maxLength="90" value={form.name} placeholder="¿Cómo te llamas?" onChange={(e) => setField('name', e.target.value)} />
            </label>
            <label>
              Tu correo
              <input required type="email" autoComplete="email" maxLength="120" value={form.email} placeholder="nombre@ejemplo.com" onChange={(e) => setField('email', e.target.value)} />
            </label>
          </div>
          <label>
            Motivo
            <select required value={form.service} onChange={(e) => setField('service', e.target.value)}>
              <option value="">Selecciona un motivo</option>
              {options.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </label>
          <label>
            Mensaje
            <textarea required rows="6" maxLength="4000" value={form.message} placeholder="Escribe aquí..." onChange={(e) => setField('message', e.target.value)} />
          </label>
          <button type="submit" className="button button-primary form-button">{CONTACT_EMAIL ? 'Preparar correo' : 'Copiar solicitud'}</button>
          <p className="form-hint">{CONTACT_EMAIL ? 'El envío se completa desde tu aplicación de correo.' : 'Este formulario no envía datos a un servidor. Copia tu solicitud para compartirla.'}</p>
          {status && <p role="status" className="form-status">{status}</p>}
        </form>
      </section>

    </main>
  )
}
