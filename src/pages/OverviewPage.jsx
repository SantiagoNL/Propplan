import React from 'react'
import { useApp } from '../context/AppContext'
import { Field, Input, Textarea, ImageUpload, ImageGrid } from '../components/UI'
import { fileToBase64, filesToBase64 } from '../utils'

export default function OverviewPage() {
  const { activeProject, updateProject } = useApp()
  if (!activeProject) return null

  const p = activeProject
  const up = changes => updateProject(p.id, changes)

  async function handleCoverImages(files) {
    const b64s = await filesToBase64(files)
    up({ coverImages: [...(p.coverImages || []), ...b64s] })
  }

  function deleteCoverImage(i) {
    const imgs = [...(p.coverImages || [])]
    imgs.splice(i, 1)
    up({ coverImages: imgs })
  }

  return (
    <div style={{ maxWidth: 780, padding: '1.75rem 2rem' }}>
      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', fontWeight: 600, color: 'var(--gold)', marginBottom: '.25rem' }}>
        Info general
      </div>
      <div style={{ fontSize: '.8rem', color: 'var(--text3)', marginBottom: '1.75rem' }}>
        Datos del desarrollo inmobiliario y imágenes de presentación.
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
        {/* Col 1 */}
        <div>
          <div style={{ background: 'var(--dark2)', borderRadius: 14, border: '1px solid var(--border)', padding: '1.25rem', marginBottom: '1rem' }}>
            <div style={{ fontSize: '.72rem', textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--text3)', marginBottom: '1rem' }}>Datos del proyecto</div>
            <Field label="Nombre del desarrollo">
              <Input value={p.name} onChange={e => up({ name: e.target.value })} placeholder="Ej: Milennia Río" />
            </Field>
            <Field label="Ubicación">
              <Input value={p.location} onChange={e => up({ location: e.target.value })} placeholder="Ej: Nordelta, Tigre" />
            </Field>
            <Field label="Año / Estado">
              <Input value={p.year} onChange={e => up({ year: e.target.value })} placeholder="Ej: 2025 — En construcción" />
            </Field>
            <Field label="Desarrollador">
              <Input value={p.developerName} onChange={e => up({ developerName: e.target.value })} placeholder="Grupo Milennia" />
            </Field>
            <Field label="Descripción">
              <Textarea
                value={p.description}
                onChange={e => up({ description: e.target.value })}
                placeholder="Describí el desarrollo brevemente..."
                rows={4}
              />
            </Field>
          </div>

          <div style={{ background: 'var(--dark2)', borderRadius: 14, border: '1px solid var(--border)', padding: '1.25rem' }}>
            <div style={{ fontSize: '.72rem', textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--text3)', marginBottom: '1rem' }}>Contacto</div>
            <Field label="Email">
              <Input value={p.contactEmail} onChange={e => up({ contactEmail: e.target.value })} placeholder="ventas@proyecto.com" type="email" />
            </Field>
            <Field label="Teléfono / WhatsApp">
              <Input value={p.contactPhone} onChange={e => up({ contactPhone: e.target.value })} placeholder="+54 11 XXXX-XXXX" />
            </Field>
            <Field label="Color primario del proyecto">
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <input
                  type="color"
                  value={p.primaryColor || '#c9a96e'}
                  onChange={e => up({ primaryColor: e.target.value })}
                  style={{ width: 40, height: 36, borderRadius: 6, border: '1px solid var(--border2)', cursor: 'pointer', background: 'var(--dark4)', padding: 2 }}
                />
                <Input value={p.primaryColor || '#c9a96e'} onChange={e => up({ primaryColor: e.target.value })} style={{ flex: 1 }} />
              </div>
            </Field>
          </div>
        </div>

        {/* Col 2 */}
        <div>
          <div style={{ background: 'var(--dark2)', borderRadius: 14, border: '1px solid var(--border)', padding: '1.25rem' }}>
            <div style={{ fontSize: '.72rem', textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--text3)', marginBottom: '1rem' }}>
              Renders / Fotos del desarrollo
            </div>
            <div style={{ fontSize: '.78rem', color: 'var(--text3)', marginBottom: '.75rem', lineHeight: 1.5 }}>
              Estas imágenes se muestran en la galería principal de la vista pública.
            </div>
            <ImageUpload
              label="Subir renders o fotos"
              multiple
              onFiles={handleCoverImages}
            />
            <ImageGrid images={p.coverImages} onDelete={deleteCoverImage} />
          </div>
        </div>
      </div>
    </div>
  )
}
