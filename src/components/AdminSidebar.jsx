import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Btn, Confirm } from './UI'

export default function AdminSidebar({ activePage, setActivePage }) {
  const { projects, activeProject, activeProjectId, setActiveProjectId, createProject, deleteProject } = useApp()
  const [confirm, setConfirm] = useState(null)

  return (
    <aside style={{
      width: 220, background: 'var(--dark2)', borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column', height: '100%', flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: '1.25rem 1rem .75rem', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', fontWeight: 600, color: 'var(--gold)', letterSpacing: '.04em' }}>
          Propplan
        </div>
        <div style={{ fontSize: '.65rem', color: 'var(--text3)', marginTop: 2, letterSpacing: '.06em', textTransform: 'uppercase' }}>
          Sistema Inmobiliario
        </div>
      </div>

      {/* Projects list */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '1rem .75rem' }}>
        <div style={{ fontSize: '.62rem', textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--text3)', marginBottom: '.6rem', paddingLeft: '.25rem' }}>
          Desarrollos
        </div>

        {projects.length === 0 && (
          <div style={{ fontSize: '.78rem', color: 'var(--text3)', padding: '.5rem .25rem', lineHeight: 1.5 }}>
            No hay desarrollos. Creá uno para empezar.
          </div>
        )}

        {projects.map(p => (
          <div
            key={p.id}
            onClick={() => { setActiveProjectId(p.id); setActivePage('overview') }}
            style={{
              padding: '.55rem .7rem', borderRadius: 8, cursor: 'pointer',
              border: `1px solid ${activeProjectId === p.id ? 'var(--gold)' : 'transparent'}`,
              background: activeProjectId === p.id ? 'var(--dark4)' : 'transparent',
              marginBottom: '.3rem', transition: 'all .15s',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6,
            }}
          >
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: '.83rem', fontWeight: 500, color: activeProjectId === p.id ? 'var(--gold)' : 'var(--text2)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {p.name || 'Sin nombre'}
              </div>
              <div style={{ fontSize: '.68rem', color: 'var(--text3)', marginTop: 1 }}>
                {p.floors?.length || 0} plantas
              </div>
            </div>
            <button
              onClick={e => { e.stopPropagation(); setConfirm(p.id) }}
              style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', fontSize: '.75rem', flexShrink: 0, padding: '.1rem .25rem', borderRadius: 4, transition: 'color .15s' }}
              onMouseEnter={e => e.target.style.color = 'var(--red)'}
              onMouseLeave={e => e.target.style.color = 'var(--text3)'}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Create project */}
      <div style={{ padding: '.75rem', borderTop: '1px solid var(--border)' }}>
        <Btn variant="primary" onClick={createProject} style={{ width: '100%', justifyContent: 'center', fontSize: '.78rem' }}>
          + Nuevo desarrollo
        </Btn>
      </div>

      {/* Nav pages (only when project selected) */}
      {activeProject && (
        <div style={{ borderTop: '1px solid var(--border)', padding: '.5rem .75rem .75rem' }}>
          {[
            { id: 'overview', label: 'Info general' },
            { id: 'floors', label: 'Plantas' },
            { id: 'hotspots', label: 'Hotspots' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              style={{
                width: '100%', textAlign: 'left', background: activePage === item.id ? 'var(--dark4)' : 'transparent',
                border: 'none', borderRadius: 7, padding: '.45rem .7rem', color: activePage === item.id ? 'var(--gold)' : 'var(--text3)',
                fontSize: '.8rem', cursor: 'pointer', marginBottom: '.2rem', transition: 'all .15s',
                borderLeft: activePage === item.id ? '2px solid var(--gold)' : '2px solid transparent',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {confirm && (
        <Confirm
          message="¿Eliminar este desarrollo? Esta acción no se puede deshacer."
          onConfirm={() => { deleteProject(confirm); setConfirm(null) }}
          onCancel={() => setConfirm(null)}
        />
      )}
    </aside>
  )
}
