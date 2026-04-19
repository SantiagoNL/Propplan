import React, { useState, useRef } from 'react'
import { useApp } from '../context/AppContext'
import { STATUS_COLORS, STATUS_LABELS } from '../utils'

export default function PublicView() {
  const { projects, setActiveProjectId } = useApp()
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0]?.id || null)
  const [selectedFloorId, setSelectedFloorId] = useState(null)
  const [hoveredHotspot, setHoveredHotspot] = useState(null)
  const [popupUnit, setPopupUnit] = useState(null)
  const [popupTab, setPopupTab] = useState('images')
  const [galleryIdx, setGalleryIdx] = useState(0)
  const [tour360Idx, setTour360Idx] = useState(0)
  const imgRef = useRef(null)

  const project = projects.find(p => p.id === selectedProjectId)

  // Auto-select first floor
  React.useEffect(() => {
    if (project?.floors?.length && !selectedFloorId) {
      setSelectedFloorId(project.floors[0]?.id)
    }
  }, [project?.id])

  React.useEffect(() => {
    if (project?.floors?.length) {
      setSelectedFloorId(project.floors[0]?.id)
    }
  }, [selectedProjectId])

  if (projects.length === 0) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', color: 'var(--text3)' }}>
        <div style={{ fontSize: '3rem', opacity: .15 }}>🏢</div>
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', color: 'var(--text2)', fontWeight: 400 }}>
          No hay desarrollos cargados
        </div>
        <div style={{ fontSize: '.85rem' }}>Creá un desarrollo desde el panel Admin.</div>
      </div>
    )
  }

  const floor = project?.floors?.find(f => f.id === selectedFloorId)
  const hotspots = floor?.hotspots || []
  const units = floor?.units || []
  const coverImages = project?.coverImages || []
  const primaryColor = project?.primaryColor || '#c9a96e'

  function openUnitPopup(unit) {
    setPopupUnit(unit)
    setPopupTab(unit.images?.length ? 'images' : unit.floorPlans?.length ? 'plans' : unit.tour360?.length ? 'tour' : 'info')
    setGalleryIdx(0)
    setTour360Idx(0)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--dark)', overflow: 'hidden' }}>

      {/* Top project selector if multiple */}
      {projects.length > 1 && (
        <div style={{ background: 'var(--dark2)', borderBottom: '1px solid var(--border)', padding: '.4rem 1rem', display: 'flex', gap: '.5rem', alignItems: 'center' }}>
          <span style={{ fontSize: '.68rem', textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--text3)', marginRight: '.5rem' }}>Desarrollo:</span>
          {projects.map(p => (
            <button
              key={p.id}
              onClick={() => setSelectedProjectId(p.id)}
              style={{
                background: selectedProjectId === p.id ? primaryColor : 'var(--dark4)',
                border: 'none', borderRadius: 6, padding: '.3rem .7rem',
                color: selectedProjectId === p.id ? '#1a1200' : 'var(--text3)',
                fontSize: '.75rem', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontWeight: 500,
              }}
            >
              {p.name || 'Sin nombre'}
            </button>
          ))}
        </div>
      )}

      {project && (
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>

          {/* Sidebar */}
          <div style={{ width: 260, background: 'var(--dark2)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', overflow: 'hidden', flexShrink: 0 }}>

            {/* Project info */}
            <div style={{ padding: '1.5rem 1.25rem 1rem', borderBottom: '1px solid var(--border)' }}>
              {coverImages.length > 0 && (
                <div style={{ borderRadius: 10, overflow: 'hidden', marginBottom: '1rem', aspectRatio: '16/9' }}>
                  <img src={coverImages[0]} alt="cover" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              )}
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', fontWeight: 600, color: primaryColor, lineHeight: 1.1, marginBottom: '.3rem' }}>
                {project.name || 'Desarrollo'}
              </div>
              {project.location && (
                <div style={{ fontSize: '.78rem', color: 'var(--text3)', marginBottom: '.25rem' }}>📍 {project.location}</div>
              )}
              {project.year && (
                <div style={{ fontSize: '.75rem', color: 'var(--text3)', marginBottom: '.5rem' }}>🗓 {project.year}</div>
              )}
              {project.description && (
                <div style={{ fontSize: '.78rem', color: 'var(--text2)', lineHeight: 1.55, marginTop: '.5rem' }}>
                  {project.description}
                </div>
              )}
            </div>

            {/* Floor selector */}
            <div style={{ padding: '1rem .85rem', flex: 1, overflowY: 'auto' }}>
              <div style={{ fontSize: '.62rem', textTransform: 'uppercase', letterSpacing: '.1em', color: 'var(--text3)', marginBottom: '.65rem' }}>
                Plantas
              </div>
              {(project.floors || []).map(f => (
                <button
                  key={f.id}
                  onClick={() => setSelectedFloorId(f.id)}
                  style={{
                    width: '100%', textAlign: 'left', background: selectedFloorId === f.id ? 'var(--dark4)' : 'transparent',
                    border: `1px solid ${selectedFloorId === f.id ? primaryColor : 'transparent'}`,
                    borderRadius: 8, padding: '.5rem .75rem', cursor: 'pointer', marginBottom: '.3rem',
                    color: selectedFloorId === f.id ? primaryColor : 'var(--text2)',
                    fontSize: '.83rem', fontFamily: 'DM Sans, sans-serif', fontWeight: selectedFloorId === f.id ? 500 : 400,
                    transition: 'all .15s', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  }}
                >
                  <span>{f.name}</span>
                  <span style={{ fontSize: '.68rem', color: 'var(--text3)' }}>{f.units?.length || 0} unid.</span>
                </button>
              ))}
            </div>

            {/* Legend */}
            <div style={{ padding: '.75rem 1rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-around' }}>
              {[
                { status: 'available', label: 'Disponible' },
                { status: 'reserved', label: 'Reservado' },
                { status: 'sold', label: 'Vendido' },
              ].map(item => (
                <div key={item.status} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '.65rem', color: 'var(--text3)' }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: STATUS_COLORS[item.status], display: 'inline-block' }} />
                  {item.label}
                </div>
              ))}
            </div>

            {/* Contact */}
            {(project.contactPhone || project.contactEmail) && (
              <div style={{ padding: '.75rem 1rem', borderTop: '1px solid var(--border)', background: 'var(--dark3)' }}>
                <div style={{ fontSize: '.65rem', textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--text3)', marginBottom: '.4rem' }}>Contacto</div>
                {project.contactPhone && (
                  <div style={{ fontSize: '.78rem', color: 'var(--text2)' }}>📞 {project.contactPhone}</div>
                )}
                {project.contactEmail && (
                  <div style={{ fontSize: '.78rem', color: 'var(--text2)', marginTop: '.2rem' }}>✉ {project.contactEmail}</div>
                )}
              </div>
            )}
          </div>

          {/* Main canvas */}
          <div style={{ flex: 1, overflow: 'auto', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '2rem', background: 'var(--dark)' }}>
            {floor ? (
              floor.image ? (
                <div style={{ position: 'relative', display: 'inline-block', maxWidth: '100%' }}>
                  <img
                    ref={imgRef}
                    src={floor.image}
                    alt={floor.name}
                    style={{
                      display: 'block', maxWidth: '100%', maxHeight: 'calc(100vh - 180px)',
                      objectFit: 'contain', borderRadius: 12, border: '1px solid var(--border)',
                    }}
                    draggable={false}
                  />

                  {hotspots.map(hs => {
                    const unit = units.find(u => u.id === hs.unitId)
                    if (!unit) return null
                    const color = STATUS_COLORS[unit.status]
                    const isHovered = hoveredHotspot === hs.id
                    return (
                      <div
                        key={hs.id}
                        style={{
                          position: 'absolute',
                          left: `${hs.x}%`,
                          top: `${hs.y}%`,
                          transform: 'translate(-50%, -50%)',
                          zIndex: 10,
                          cursor: 'pointer',
                        }}
                        onMouseEnter={() => setHoveredHotspot(hs.id)}
                        onMouseLeave={() => setHoveredHotspot(null)}
                        onClick={() => openUnitPopup(unit)}
                      >
                        {/* Pulse ring */}
                        <div style={{
                          position: 'absolute', inset: -6, borderRadius: '50%',
                          border: `1.5px solid ${color}`,
                          opacity: isHovered ? .6 : .25,
                          animation: 'pulseRing 2s infinite',
                          pointerEvents: 'none',
                        }} />

                        {/* Dot */}
                        <div style={{
                          width: isHovered ? 28 : 22,
                          height: isHovered ? 28 : 22,
                          borderRadius: '50%',
                          background: color,
                          border: '2.5px solid rgba(255,255,255,.7)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          transition: 'all .18s',
                          boxShadow: `0 2px 12px rgba(0,0,0,.5)`,
                        }}>
                          <span style={{ color: '#fff', fontSize: '.5rem', fontWeight: 700, lineHeight: 1 }}>
                            {unit.name?.substring(0, 2) || ''}
                          </span>
                        </div>

                        {/* Hover tooltip */}
                        {isHovered && (
                          <div style={{
                            position: 'absolute',
                            bottom: '130%',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            background: 'rgba(10,10,10,.96)',
                            border: `1px solid ${color}33`,
                            borderRadius: 10,
                            padding: '.65rem .85rem',
                            minWidth: 180,
                            pointerEvents: 'none',
                            animation: 'fadeUp .15s ease',
                            boxShadow: '0 8px 24px rgba(0,0,0,.5)',
                          }}>
                            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.05rem', fontWeight: 600, color: color, marginBottom: '.3rem' }}>
                              {unit.name}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: '.45rem' }}>
                              <span style={{ width: 6, height: 6, borderRadius: '50%', background: color, display: 'inline-block' }} />
                              <span style={{ fontSize: '.72rem', color: color, fontWeight: 500 }}>{STATUS_LABELS[unit.status]}</span>
                            </div>
                            {unit.surface && <div style={{ fontSize: '.73rem', color: 'var(--text3)' }}>📐 {unit.surface} m²</div>}
                            {unit.rooms && <div style={{ fontSize: '.73rem', color: 'var(--text3)', marginTop: '.1rem' }}>🏠 {unit.rooms} ambientes</div>}
                            {unit.price && <div style={{ fontSize: '.73rem', color: 'var(--text2)', marginTop: '.1rem', fontWeight: 500 }}>{unit.currency} {unit.price}</div>}
                            <div style={{ marginTop: '.5rem', fontSize: '.68rem', color: 'var(--text3)', borderTop: '1px solid #222', paddingTop: '.4rem' }}>
                              Click para más detalles →
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div style={{ color: 'var(--text3)', textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', opacity: .2, marginBottom: '.5rem' }}>🖼</div>
                  <div style={{ fontSize: '.85rem' }}>Esta planta no tiene imagen cargada.</div>
                </div>
              )
            ) : (
              <div style={{ color: 'var(--text3)', fontSize: '.85rem' }}>Seleccioná una planta.</div>
            )}
          </div>
        </div>
      )}

      {/* UNIT POPUP */}
      {popupUnit && (
        <UnitPopup
          unit={popupUnit}
          primaryColor={primaryColor}
          tab={popupTab}
          setTab={setPopupTab}
          galleryIdx={galleryIdx}
          setGalleryIdx={setGalleryIdx}
          tour360Idx={tour360Idx}
          setTour360Idx={setTour360Idx}
          onClose={() => setPopupUnit(null)}
        />
      )}

      <style>{`
        @keyframes pulseRing {
          0%, 100% { transform: scale(1); opacity: .25; }
          50% { transform: scale(1.5); opacity: .1; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateX(-50%) translateY(6px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

function UnitPopup({ unit, primaryColor, tab, setTab, galleryIdx, setGalleryIdx, tour360Idx, setTour360Idx, onClose }) {
  const color = STATUS_COLORS[unit.status]
  const hasImages = unit.images?.length > 0
  const hasPlans = unit.floorPlans?.length > 0
  const hasTour = unit.tour360?.length > 0

  const tabs = [
    hasImages && { id: 'images', label: '📷 Imágenes' },
    hasPlans && { id: 'plans', label: '📐 Planos' },
    hasTour && { id: 'tour', label: '🔮 Tour 360°' },
    { id: 'info', label: 'ℹ Info' },
  ].filter(Boolean)

  return (
    <div
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.85)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        background: 'var(--dark2)', borderRadius: 18, border: `1px solid ${color}22`,
        width: 600, maxWidth: '95vw', maxHeight: '90vh', overflow: 'hidden',
        display: 'flex', flexDirection: 'column', animation: 'slideUp .2s ease',
        boxShadow: `0 20px 60px rgba(0,0,0,.7), 0 0 0 1px ${color}11`,
      }}>
        {/* Header */}
        <div style={{ padding: '1.1rem 1.25rem .85rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', fontWeight: 700, color: primaryColor }}>
              {unit.name}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: '.25rem' }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: color, display: 'inline-block' }} />
              <span style={{ fontSize: '.75rem', color, fontWeight: 500 }}>{STATUS_LABELS[unit.status]}</span>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', fontSize: '1.2rem', lineHeight: 1, padding: '.2rem' }}>✕</button>
        </div>

        {/* Tabs */}
        {tabs.length > 1 && (
          <div style={{ display: 'flex', gap: 2, padding: '.6rem .85rem 0', background: 'var(--dark3)' }}>
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                style={{
                  background: tab === t.id ? 'var(--dark2)' : 'transparent',
                  border: 'none', borderBottom: tab === t.id ? `2px solid ${primaryColor}` : '2px solid transparent',
                  color: tab === t.id ? primaryColor : 'var(--text3)',
                  padding: '.45rem .85rem', cursor: 'pointer', fontSize: '.78rem',
                  fontFamily: 'DM Sans, sans-serif', fontWeight: tab === t.id ? 500 : 400,
                  transition: 'all .15s', borderRadius: '8px 8px 0 0',
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto' }}>

          {tab === 'images' && hasImages && (
            <div>
              <div style={{ position: 'relative', background: '#000', aspectRatio: '16/9' }}>
                <img
                  src={unit.images[galleryIdx]}
                  alt=""
                  style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                />
                {unit.images.length > 1 && (
                  <>
                    <button onClick={() => setGalleryIdx(i => (i - 1 + unit.images.length) % unit.images.length)}
                      style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,.7)', border: 'none', color: '#fff', borderRadius: 8, width: 32, height: 32, cursor: 'pointer', fontSize: '1rem' }}>‹</button>
                    <button onClick={() => setGalleryIdx(i => (i + 1) % unit.images.length)}
                      style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,.7)', border: 'none', color: '#fff', borderRadius: 8, width: 32, height: 32, cursor: 'pointer', fontSize: '1rem' }}>›</button>
                    <div style={{ position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 4 }}>
                      {unit.images.map((_, i) => (
                        <div key={i} onClick={() => setGalleryIdx(i)} style={{ width: 6, height: 6, borderRadius: '50%', background: i === galleryIdx ? '#fff' : 'rgba(255,255,255,.3)', cursor: 'pointer' }} />
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {tab === 'plans' && hasPlans && (
            <div>
              <div style={{ position: 'relative', background: '#111', aspectRatio: '4/3' }}>
                <img src={unit.floorPlans[galleryIdx % unit.floorPlans.length]} alt="plano" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
                {unit.floorPlans.length > 1 && (
                  <>
                    <button onClick={() => setGalleryIdx(i => (i - 1 + unit.floorPlans.length) % unit.floorPlans.length)}
                      style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,.7)', border: 'none', color: '#fff', borderRadius: 8, width: 32, height: 32, cursor: 'pointer', fontSize: '1rem' }}>‹</button>
                    <button onClick={() => setGalleryIdx(i => (i + 1) % unit.floorPlans.length)}
                      style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,.7)', border: 'none', color: '#fff', borderRadius: 8, width: 32, height: 32, cursor: 'pointer', fontSize: '1rem' }}>›</button>
                  </>
                )}
              </div>
            </div>
          )}

          {tab === 'tour' && hasTour && (
            <div>
              <div style={{ position: 'relative', background: '#000', aspectRatio: '2/1', overflow: 'hidden' }}>
                <img
                  src={unit.tour360[tour360Idx]}
                  alt="360"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div style={{ position: 'absolute', top: 8, left: 8, background: 'rgba(0,0,0,.7)', borderRadius: 6, padding: '.25rem .5rem', fontSize: '.68rem', color: '#fff' }}>
                  Vista 360° — {tour360Idx + 1}/{unit.tour360.length}
                </div>
                {unit.tour360.length > 1 && (
                  <div style={{ position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 6, alignItems: 'center' }}>
                    <button onClick={() => setTour360Idx(i => (i - 1 + unit.tour360.length) % unit.tour360.length)}
                      style={{ background: 'rgba(0,0,0,.7)', border: 'none', color: '#fff', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: '.9rem' }}>‹</button>
                    {unit.tour360.map((_, i) => (
                      <div key={i} onClick={() => setTour360Idx(i)} style={{ width: 6, height: 6, borderRadius: '50%', background: i === tour360Idx ? '#fff' : 'rgba(255,255,255,.3)', cursor: 'pointer' }} />
                    ))}
                    <button onClick={() => setTour360Idx(i => (i + 1) % unit.tour360.length)}
                      style={{ background: 'rgba(0,0,0,.7)', border: 'none', color: '#fff', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: '.9rem' }}>›</button>
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'info' && (
            <div style={{ padding: '1rem 1.25rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.5rem' }}>
                {[
                  unit.surface && { label: 'Superficie', value: `${unit.surface} m²` },
                  unit.price && { label: 'Valor', value: `${unit.currency} ${unit.price}` },
                  unit.rooms && { label: 'Ambientes', value: unit.rooms },
                  unit.bathrooms && { label: 'Baños', value: unit.bathrooms },
                  unit.orientation && { label: 'Orientación', value: unit.orientation },
                ].filter(Boolean).map(item => (
                  <div key={item.label} style={{ background: 'var(--dark3)', borderRadius: 8, padding: '.65rem .85rem' }}>
                    <div style={{ fontSize: '.65rem', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '.25rem' }}>{item.label}</div>
                    <div style={{ fontSize: '.95rem', fontWeight: 500, color: 'var(--text)' }}>{item.value}</div>
                  </div>
                ))}
              </div>
              {unit.notes && (
                <div style={{ marginTop: '.75rem', padding: '.75rem', background: 'var(--dark3)', borderRadius: 8, fontSize: '.8rem', color: 'var(--text2)', lineHeight: 1.6 }}>
                  {unit.notes}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
