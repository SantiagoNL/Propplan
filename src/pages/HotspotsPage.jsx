import React, { useState, useRef, useCallback } from 'react'
import { useApp } from '../context/AppContext'
import { Btn, Select, SectionLabel, StatusBadge, Confirm } from '../components/UI'
import { STATUS_COLORS } from '../utils'

export default function HotspotsPage() {
  const { activeProject, addHotspot, updateHotspot, deleteHotspot } = useApp()
  const [selectedFloorId, setSelectedFloorId] = useState(null)
  const [placingMode, setPlacingMode] = useState(false)
  const [selectedHotspotId, setSelectedHotspotId] = useState(null)
  const [confirmHs, setConfirmHs] = useState(null)
  const imgRef = useRef(null)

  if (!activeProject) return null
  const p = activeProject
  const floors = p.floors || []
  const selectedFloor = floors.find(f => f.id === selectedFloorId)
  const hotspots = selectedFloor?.hotspots || []
  const units = selectedFloor?.units || []
  const selectedHotspot = hotspots.find(h => h.id === selectedHotspotId)

  function handleImageClick(e) {
    if (!placingMode) return
    const rect = imgRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    const id = addHotspot(p.id, selectedFloorId, { x, y, unitId: units[0]?.id || null })
    setSelectedHotspotId(id)
    setPlacingMode(false)
  }

  function moveHotspot(e, hsId) {
    if (placingMode) return
    e.stopPropagation()
    const startX = e.clientX
    const startY = e.clientY
    const hs = hotspots.find(h => h.id === hsId)
    const origX = hs.x
    const origY = hs.y

    function onMove(me) {
      const rect = imgRef.current.getBoundingClientRect()
      const dx = ((me.clientX - startX) / rect.width) * 100
      const dy = ((me.clientY - startY) / rect.height) * 100
      updateHotspot(p.id, selectedFloorId, hsId, { x: origX + dx, y: origY + dy })
    }
    function onUp() {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>

      {/* Left panel */}
      <div style={{ width: 220, borderRight: '1px solid var(--border)', padding: '1rem .75rem', overflowY: 'auto', flexShrink: 0 }}>
        <SectionLabel>Seleccionar planta</SectionLabel>
        {floors.map(f => (
          <div
            key={f.id}
            onClick={() => { setSelectedFloorId(f.id); setSelectedHotspotId(null); setPlacingMode(false) }}
            style={{
              padding: '.5rem .7rem', borderRadius: 8, cursor: 'pointer', marginBottom: '.3rem',
              border: `1px solid ${selectedFloorId === f.id ? 'var(--gold)' : 'transparent'}`,
              background: selectedFloorId === f.id ? 'var(--dark4)' : 'transparent',
              transition: 'all .15s',
            }}
          >
            <div style={{ fontSize: '.83rem', fontWeight: 500, color: selectedFloorId === f.id ? 'var(--gold)' : 'var(--text2)' }}>{f.name}</div>
            <div style={{ fontSize: '.68rem', color: 'var(--text3)' }}>
              {f.hotspots?.length || 0} hotspots
            </div>
          </div>
        ))}

        {floors.length === 0 && (
          <div style={{ fontSize: '.78rem', color: 'var(--text3)', lineHeight: 1.5 }}>
            Primero cargá plantas en la sección "Plantas".
          </div>
        )}

        {/* Hotspot list */}
        {selectedFloor && hotspots.length > 0 && (
          <>
            <div style={{ marginTop: '1rem' }}>
              <SectionLabel>Hotspots en {selectedFloor.name}</SectionLabel>
              {hotspots.map(hs => {
                const unit = units.find(u => u.id === hs.unitId)
                return (
                  <div
                    key={hs.id}
                    onClick={() => setSelectedHotspotId(hs.id)}
                    style={{
                      padding: '.45rem .6rem', borderRadius: 7, cursor: 'pointer', marginBottom: '.25rem',
                      background: selectedHotspotId === hs.id ? 'var(--dark4)' : 'var(--dark3)',
                      border: `1px solid ${selectedHotspotId === hs.id ? 'var(--gold)' : 'transparent'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '.78rem', color: 'var(--text2)', fontWeight: 500 }}>{unit?.name || 'Sin unidad'}</div>
                      {unit && <StatusBadge status={unit.status} />}
                    </div>
                    <button
                      onClick={e => { e.stopPropagation(); setConfirmHs(hs.id) }}
                      style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', fontSize: '.7rem' }}
                      onMouseEnter={e => e.target.style.color = 'var(--red)'}
                      onMouseLeave={e => e.target.style.color = 'var(--text3)'}
                    >✕</button>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </div>

      {/* Canvas area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {selectedFloor ? (
          <>
            {/* Toolbar */}
            <div style={{
              padding: '.75rem 1rem', borderBottom: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--dark2)',
            }}>
              <Btn
                variant={placingMode ? 'primary' : 'secondary'}
                onClick={() => setPlacingMode(v => !v)}
                style={{ fontSize: '.78rem' }}
              >
                {placingMode ? '🎯 Hacé click en la planta...' : '+ Colocar hotspot'}
              </Btn>

              {placingMode && (
                <Btn variant="ghost" onClick={() => setPlacingMode(false)} style={{ fontSize: '.78rem' }}>
                  Cancelar
                </Btn>
              )}

              <div style={{ marginLeft: 'auto', display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                {[
                  { color: STATUS_COLORS.available, label: 'Disponible' },
                  { color: STATUS_COLORS.reserved, label: 'Reservado' },
                  { color: STATUS_COLORS.sold, label: 'Vendido' },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '.72rem', color: 'var(--text3)' }}>
                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: item.color, display: 'inline-block' }} />
                    {item.label}
                  </div>
                ))}
              </div>
            </div>

            {selectedFloor.image ? (
              <div style={{ flex: 1, overflow: 'auto', padding: '1.5rem', display: 'flex', gap: '1.5rem' }}>
                {/* Image + hotspots */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      position: 'relative', display: 'inline-block', maxWidth: '100%',
                      cursor: placingMode ? 'crosshair' : 'default',
                      borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border)',
                    }}
                    onClick={handleImageClick}
                  >
                    <img
                      ref={imgRef}
                      src={selectedFloor.image}
                      alt="planta"
                      style={{ display: 'block', maxWidth: '100%', maxHeight: 'calc(100vh - 200px)', objectFit: 'contain' }}
                      draggable={false}
                    />

                    {hotspots.map(hs => {
                      const unit = units.find(u => u.id === hs.unitId)
                      const color = unit ? STATUS_COLORS[unit.status] : '#888'
                      const isSelected = hs.id === selectedHotspotId
                      return (
                        <div
                          key={hs.id}
                          onMouseDown={e => { e.stopPropagation(); setSelectedHotspotId(hs.id); moveHotspot(e, hs.id) }}
                          style={{
                            position: 'absolute',
                            left: `${hs.x}%`,
                            top: `${hs.y}%`,
                            transform: 'translate(-50%, -50%)',
                            cursor: 'grab',
                            zIndex: 10,
                          }}
                        >
                          {/* Pulse ring */}
                          <div style={{
                            position: 'absolute', inset: -4, borderRadius: '50%',
                            border: `2px solid ${color}`, opacity: isSelected ? .5 : 0,
                            animation: isSelected ? 'pulse 1.5s infinite' : 'none',
                          }} />
                          <div style={{
                            width: 24, height: 24, borderRadius: '50%', background: color,
                            border: `2.5px solid ${isSelected ? '#fff' : 'rgba(255,255,255,.5)'}`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: `0 2px 10px rgba(0,0,0,.5), 0 0 0 ${isSelected ? 3 : 0}px ${color}33`,
                            transition: 'all .15s',
                          }}>
                            <span style={{ color: '#fff', fontSize: '.5rem', fontWeight: 700 }}>
                              {unit?.name?.substring(0, 2) || '?'}
                            </span>
                          </div>
                          {/* Label */}
                          <div style={{
                            position: 'absolute', top: '110%', left: '50%', transform: 'translateX(-50%)',
                            background: 'rgba(0,0,0,.85)', color: color, fontSize: '.6rem', fontWeight: 600,
                            padding: '.15rem .4rem', borderRadius: 4, whiteSpace: 'nowrap',
                            pointerEvents: 'none',
                          }}>
                            {unit?.name || 'Sin unidad'}
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {placingMode && (
                    <div style={{ marginTop: '.5rem', fontSize: '.78rem', color: 'var(--gold)', textAlign: 'center' }}>
                      Hacé click en la planta para colocar el hotspot
                    </div>
                  )}
                </div>

                {/* Hotspot config */}
                {selectedHotspot && (
                  <div style={{ width: 220, flexShrink: 0 }}>
                    <div style={{ background: 'var(--dark2)', borderRadius: 12, border: '1px solid var(--border)', padding: '1rem', position: 'sticky', top: 0 }}>
                      <div style={{ fontSize: '.72rem', textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--text3)', marginBottom: '.75rem' }}>
                        Configurar hotspot
                      </div>
                      <div style={{ fontSize: '.75rem', color: 'var(--text3)', marginBottom: '.4rem' }}>Unidad vinculada</div>
                      <Select
                        value={selectedHotspot.unitId || ''}
                        onChange={e => updateHotspot(p.id, selectedFloorId, selectedHotspotId, { unitId: e.target.value })}
                      >
                        <option value="">— Sin unidad —</option>
                        {units.map(u => (
                          <option key={u.id} value={u.id}>{u.name || 'Sin nombre'}</option>
                        ))}
                      </Select>

                      {selectedHotspot.unitId && (() => {
                        const u = units.find(u => u.id === selectedHotspot.unitId)
                        if (!u) return null
                        return (
                          <div style={{ marginTop: '1rem', padding: '.75rem', background: 'var(--dark3)', borderRadius: 8 }}>
                            <StatusBadge status={u.status} />
                            {u.surface && <div style={{ fontSize: '.75rem', color: 'var(--text3)', marginTop: '.4rem' }}>📐 {u.surface} m²</div>}
                            {u.price && <div style={{ fontSize: '.75rem', color: 'var(--text3)', marginTop: '.2rem' }}>💰 {u.currency} {u.price}</div>}
                          </div>
                        )
                      })()}

                      <div style={{ marginTop: '.75rem', fontSize: '.7rem', color: 'var(--text3)' }}>
                        Arrastrá el punto en la planta para reposicionarlo.
                      </div>

                      <Btn
                        variant="danger"
                        onClick={() => setConfirmHs(selectedHotspotId)}
                        style={{ width: '100%', justifyContent: 'center', marginTop: '.75rem', fontSize: '.75rem' }}
                      >
                        Eliminar hotspot
                      </Btn>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '.5rem', color: 'var(--text3)' }}>
                <div style={{ fontSize: '2rem', opacity: .2 }}>🖼</div>
                <div style={{ fontSize: '.85rem' }}>Esta planta no tiene imagen. Subila en "Plantas".</div>
              </div>
            )}
          </>
        ) : (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '.5rem', color: 'var(--text3)' }}>
            <div style={{ fontSize: '2rem', opacity: .2 }}>🏢</div>
            <div style={{ fontSize: '.85rem' }}>Seleccioná una planta para colocar hotspots</div>
          </div>
        )}
      </div>

      {confirmHs && (
        <Confirm
          message="¿Eliminar este hotspot?"
          onConfirm={() => { deleteHotspot(p.id, selectedFloorId, confirmHs); setConfirmHs(null); setSelectedHotspotId(null) }}
          onCancel={() => setConfirmHs(null)}
        />
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: .5; }
          50% { transform: scale(1.4); opacity: .15; }
        }
      `}</style>
    </div>
  )
}
