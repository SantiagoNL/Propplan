import React, { useState } from 'react'
import { AppProvider } from './context/AppContext'
import AdminSidebar from './components/AdminSidebar'
import OverviewPage from './pages/OverviewPage'
import FloorsPage from './pages/FloorsPage'
import HotspotsPage from './pages/HotspotsPage'
import PublicView from './pages/PublicView'
import { useApp } from './context/AppContext'

function AdminLayout() {
  const [activePage, setActivePage] = useState('overview')
  const { activeProject } = useApp()

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <AdminSidebar activePage={activePage} setActivePage={setActivePage} />

      <main style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {!activeProject ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', color: 'var(--text3)' }}>
            <div style={{ fontSize: '3rem', opacity: .1 }}>🏢</div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', color: 'var(--text2)', fontWeight: 400 }}>
              Seleccioná o creá un desarrollo
            </div>
            <div style={{ fontSize: '.82rem', color: 'var(--text3)' }}>
              Usá el panel izquierdo para empezar.
            </div>
          </div>
        ) : (
          <div style={{ flex: 1, overflow: 'hidden' }}>
            {activePage === 'overview' && <div style={{ height: '100%', overflowY: 'auto' }}><OverviewPage /></div>}
            {activePage === 'floors' && <div style={{ height: '100%', overflow: 'hidden', display: 'flex' }}><FloorsPage /></div>}
            {activePage === 'hotspots' && <div style={{ height: '100%', overflow: 'hidden', display: 'flex' }}><HotspotsPage /></div>}
          </div>
        )}
      </main>
    </div>
  )
}

function AppShell() {
  const [mode, setMode] = useState('admin')

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Top bar mode switcher */}
      <div style={{
        height: 44, background: 'var(--dark2)', borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 1.25rem',
        position: 'relative', zIndex: 50, flexShrink: 0,
      }}>
        {/* Center logo */}
        <div style={{
          position: 'absolute', left: '50%', transform: 'translateX(-50%)',
          fontFamily: 'Cormorant Garamond, serif', fontSize: '1.15rem', fontWeight: 600,
          color: 'var(--gold)', letterSpacing: '.06em', pointerEvents: 'none',
        }}>
          Propplan
        </div>

        {/* Mode toggle */}
        <div style={{ display: 'flex', gap: 3, background: 'var(--dark3)', borderRadius: 8, padding: 3 }}>
          {[
            { id: 'admin', label: 'Admin' },
            { id: 'public', label: 'Vista pública' },
          ].map(m => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              style={{
                background: mode === m.id ? 'var(--dark5)' : 'transparent',
                border: 'none', borderRadius: 6, padding: '.28rem .85rem',
                color: mode === m.id ? 'var(--gold)' : 'var(--text3)',
                fontSize: '.75rem', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif',
                fontWeight: mode === m.id ? 500 : 400, transition: 'all .15s',
                textTransform: 'uppercase', letterSpacing: '.05em',
              }}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {mode === 'admin' ? (
          <AdminLayout />
        ) : (
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <PublicView />
          </div>
        )}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  )
}
