import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Btn, Field, Input, Textarea, Select, ImageUpload, ImageGrid, SectionLabel, StatusBadge, Modal, Confirm, Tabs } from '../components/UI'
import { fileToBase64, filesToBase64, STATUS_LABELS } from '../utils'

export default function FloorsPage() {
  const { activeProject, addFloor, updateFloor, deleteFloor, addUnit, updateUnit, deleteUnit } = useApp()
  const [selectedFloorId, setSelectedFloorId] = useState(null)
  const [selectedUnitId, setSelectedUnitId] = useState(null)
  const [newFloorName, setNewFloorName] = useState('')
  const [confirmFloor, setConfirmFloor] = useState(null)
  const [confirmUnit, setConfirmUnit] = useState(null)

  if (!activeProject) return null
  const p = activeProject
  const floors = p.floors || []
  const selectedFloor = floors.find(f => f.id === selectedFloorId)
  const selectedUnit = selectedFloor?.units?.find(u => u.id === selectedUnitId)

  function handleAddFloor() {
    if (!newFloorName.trim()) return
    const id = addFloor(p.id, newFloorName.trim())
    setSelectedFloorId(id)
    setNewFloorName('')
  }

  async function handleFloorImage(files) {
    const b64 = await fileToBase64(files[0])
    updateFloor(p.id, selectedFloorId, { image: b64 })
  }

  function handleAddUnit() {
    const id = addUnit(p.id, selectedFloorId, { name: 'Nueva unidad' })
    setSelectedUnitId(id)
  }

  const upUnit = (changes) => updateUnit(p.id, selectedFloorId, selectedUnitId, changes)

  async function handleUnitImages(files, field) {
    const b64s = await filesToBase64(files)
    upUnit({ [field]: [...(selectedUnit[field] || []), ...b64s] })
  }

  function deleteUnitImage(field, i) {
    const arr = [...(selectedUnit[field] || [])]
    arr.splice(i, 1)
    upUnit({ [field]: arr })
  }

  return (
    <div style={{ display: 'flex', height: '100%', overflow: 'hidden' }}>

      {/* PANEL 1 — Floor list */}
      <div style={{ width: 200, borderRight: '1px solid var(--border)', padding: '1rem .75rem', overflowY: 'auto', flexShrink: 0 }}>
        <SectionLabel>Plantas</SectionLabel>

        {floors.map(f => (
          <div
            key={f.id}
            onClick={() => { setSelectedFloorId(f.id); setSelectedUnitId(null) }}
            style={{
              padding: '.5rem .7rem', borderRadius: 8, cursor: 'pointer', marginBottom: '.3rem',
              border: `1px solid ${selectedFloorId === f.id ? 'var(--gold)' : 'transparent'}`,
              background: selectedFloorId === f.id ? 'var(--dark4)' : 'transparent',
              transition: 'all .15s', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontSize: '.83rem', fontWeight: 500, color: selectedFloorId === f.id ? 'var(--gold)' : 'var(--text2)' }}>{f.name}</div>
              <div style={{ fontSize: '.68rem', color: 'var(--text3)' }}>{f.units?.length || 0} unid.</div>
            </div>
            <button
              onClick={e => { e.stopPropagation(); setConfirmFloor(f.id) }}
              style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', fontSize: '.75rem', padding: '.1rem .25rem' }}
              onMouseEnter={e => e.target.style.color = 'var(--red)'}
              onMouseLeave={e => e.target.style.color = 'var(--text3)'}
            >✕</button>
          </div>
        ))}

        <div style={{ marginTop: '1rem', display: 'flex', gap: 5 }}>
          <input
            value={newFloorName} onChange={e => setNewFloorName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAddFloor()}
            placeholder="Ej: PB"
            style={{
              flex: 1, background: 'var(--dark4)', border: '1px solid var(--border2)', borderRadius: 7,
              padding: '.4rem .55rem', color: 'var(--text)', fontSize: '.78rem', outline: 'none',
            }}
          />
          <Btn variant="primary" onClick={handleAddFloor} style={{ padding: '.4rem .65rem', fontSize: '.8rem' }}>+</Btn>
        </div>
      </div>

      {/* PANEL 2 — Floor detail */}
      {selectedFloor ? (
        <div style={{ width: 260, borderRight: '1px solid var(--border)', padding: '1rem .85rem', overflowY: 'auto', flexShrink: 0 }}>
          <SectionLabel>Planta: {selectedFloor.name}</SectionLabel>

          {/* Floor image */}
          <div style={{ marginBottom: '1rem' }}>
            <div style={{ fontSize: '.7rem', color: 'var(--text3)', marginBottom: '.4rem' }}>Imagen de la planta (PNG)</div>
            {selectedFloor.image ? (
              <div style={{ position: 'relative', borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)' }}>
                <img src={selectedFloor.image} alt="planta" style={{ width: '100%', display: 'block' }} />
                <button
                  onClick={() => updateFloor(p.id, selectedFloorId, { image: null })}
                  style={{
                    position: 'absolute', top: 5, right: 5, background: 'rgba(0,0,0,.7)',
                    border: 'none', color: '#fff', borderRadius: '50%', width: 20, height: 20,
                    cursor: 'pointer', fontSize: '.65rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >✕</button>
              </div>
            ) : (
              <ImageUpload label="Subir imagen de planta" onFiles={handleFloorImage} />
            )}
          </div>

          {/* Units */}
          <SectionLabel>Unidades</SectionLabel>
          {(selectedFloor.units || []).map(u => (
            <div
              key={u.id}
              onClick={() => setSelectedUnitId(u.id)}
              style={{
                padding: '.5rem .7rem', borderRadius: 8, cursor: 'pointer', marginBottom: '.3rem',
                border: `1px solid ${selectedUnitId === u.id ? 'var(--gold)' : 'transparent'}`,
                background: selectedUnitId === u.id ? 'var(--dark4)' : 'var(--dark3)',
                transition: 'all .15s',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '.82rem', fontWeight: 500, color: selectedUnitId === u.id ? 'var(--gold)' : 'var(--text2)' }}>
                  {u.name || 'Sin nombre'}
                </span>
                <button
                  onClick={e => { e.stopPropagation(); setConfirmUnit({ floorId: selectedFloorId, unitId: u.id }) }}
                  style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', fontSize: '.7rem' }}
                  onMouseEnter={e => e.target.style.color = 'var(--red)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text3)'}
                >✕</button>
              </div>
              <StatusBadge status={u.status} />
            </div>
          ))}

          <Btn variant="ghost" onClick={handleAddUnit} style={{ width: '100%', justifyContent: 'center', marginTop: '.5rem', fontSize: '.78rem' }}>
            + Agregar unidad
          </Btn>
        </div>
      ) : (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text3)', flexDirection: 'column', gap: '.5rem' }}>
          <div style={{ fontSize: '2rem', opacity: .2 }}>⬅</div>
          <div style={{ fontSize: '.85rem' }}>Seleccioná una planta</div>
        </div>
      )}

      {/* PANEL 3 — Unit detail */}
      {selectedUnit ? (
        <UnitEditor
          unit={selectedUnit}
          upUnit={upUnit}
          handleUnitImages={handleUnitImages}
          deleteUnitImage={deleteUnitImage}
        />
      ) : selectedFloor ? (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text3)', flexDirection: 'column', gap: '.5rem' }}>
          <div style={{ fontSize: '2rem', opacity: .2 }}>⬅</div>
          <div style={{ fontSize: '.85rem' }}>Seleccioná o creá una unidad</div>
        </div>
      ) : null}

      {/* Confirms */}
      {confirmFloor && (
        <Confirm
          message="¿Eliminar esta planta y todas sus unidades?"
          onConfirm={() => { deleteFloor(p.id, confirmFloor); setConfirmFloor(null); setSelectedFloorId(null); setSelectedUnitId(null) }}
          onCancel={() => setConfirmFloor(null)}
        />
      )}
      {confirmUnit && (
        <Confirm
          message="¿Eliminar esta unidad?"
          onConfirm={() => { deleteUnit(p.id, confirmUnit.floorId, confirmUnit.unitId); setConfirmUnit(null); setSelectedUnitId(null) }}
          onCancel={() => setConfirmUnit(null)}
        />
      )}
    </div>
  )
}

function UnitEditor({ unit, upUnit, handleUnitImages, deleteUnitImage }) {
  const [tab, setTab] = useState('info')

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.25rem' }}>
      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.25rem', fontWeight: 600, color: 'var(--gold)', marginBottom: '1rem' }}>
        Unidad: {unit.name || '—'}
      </div>

      <Tabs
        tabs={[
          { id: 'info', label: 'Info' },
          { id: 'images', label: 'Imágenes' },
          { id: 'plans', label: 'Planos' },
          { id: 'tour', label: 'Tour 360°' },
        ]}
        active={tab}
        onChange={setTab}
      />

      {tab === 'info' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <Field label="Nombre / número">
            <input
              value={unit.name} onChange={e => upUnit({ name: e.target.value })}
              placeholder="Ej: Depto 3A"
              style={{ width: '100%', background: 'var(--dark4)', border: '1px solid var(--border2)', borderRadius: 8, padding: '.45rem .7rem', color: 'var(--text)', fontSize: '.83rem', outline: 'none' }}
            />
          </Field>
          <Field label="Disponibilidad">
            <Select value={unit.status} onChange={e => upUnit({ status: e.target.value })}>
              <option value="available">Disponible</option>
              <option value="reserved">Reservado</option>
              <option value="sold">Vendido</option>
            </Select>
          </Field>
          <Field label="Superficie (m²)">
            <input value={unit.surface} onChange={e => upUnit({ surface: e.target.value })} placeholder="Ej: 72"
              style={{ width: '100%', background: 'var(--dark4)', border: '1px solid var(--border2)', borderRadius: 8, padding: '.45rem .7rem', color: 'var(--text)', fontSize: '.83rem', outline: 'none' }} />
          </Field>
          <Field label="Valor">
            <input value={unit.price} onChange={e => upUnit({ price: e.target.value })} placeholder="Ej: 185.000"
              style={{ width: '100%', background: 'var(--dark4)', border: '1px solid var(--border2)', borderRadius: 8, padding: '.45rem .7rem', color: 'var(--text)', fontSize: '.83rem', outline: 'none' }} />
          </Field>
          <Field label="Moneda">
            <Select value={unit.currency} onChange={e => upUnit({ currency: e.target.value })}>
              <option value="USD">USD</option>
              <option value="ARS">ARS</option>
              <option value="EUR">EUR</option>
            </Select>
          </Field>
          <Field label="Ambientes">
            <input value={unit.rooms} onChange={e => upUnit({ rooms: e.target.value })} placeholder="Ej: 3"
              style={{ width: '100%', background: 'var(--dark4)', border: '1px solid var(--border2)', borderRadius: 8, padding: '.45rem .7rem', color: 'var(--text)', fontSize: '.83rem', outline: 'none' }} />
          </Field>
          <Field label="Baños">
            <input value={unit.bathrooms} onChange={e => upUnit({ bathrooms: e.target.value })} placeholder="Ej: 2"
              style={{ width: '100%', background: 'var(--dark4)', border: '1px solid var(--border2)', borderRadius: 8, padding: '.45rem .7rem', color: 'var(--text)', fontSize: '.83rem', outline: 'none' }} />
          </Field>
          <Field label="Orientación">
            <input value={unit.orientation} onChange={e => upUnit({ orientation: e.target.value })} placeholder="Ej: NO"
              style={{ width: '100%', background: 'var(--dark4)', border: '1px solid var(--border2)', borderRadius: 8, padding: '.45rem .7rem', color: 'var(--text)', fontSize: '.83rem', outline: 'none' }} />
          </Field>
          <Field label="Notas adicionales" style={{ gridColumn: '1 / -1' }}>
            <textarea
              value={unit.notes} onChange={e => upUnit({ notes: e.target.value })}
              placeholder="Observaciones, características especiales..."
              rows={3}
              style={{ width: '100%', background: 'var(--dark4)', border: '1px solid var(--border2)', borderRadius: 8, padding: '.45rem .7rem', color: 'var(--text)', fontSize: '.83rem', outline: 'none', resize: 'vertical', fontFamily: 'DM Sans, sans-serif' }}
            />
          </Field>
        </div>
      )}

      {tab === 'images' && (
        <div>
          <div style={{ fontSize: '.78rem', color: 'var(--text3)', marginBottom: '.75rem' }}>
            Renders e imágenes de la unidad que se mostrarán en el popup.
          </div>
          <ImageUpload label="Subir imágenes" multiple onFiles={files => handleUnitImages(files, 'images')} />
          <ImageGrid images={unit.images} onDelete={i => deleteUnitImage('images', i)} />
        </div>
      )}

      {tab === 'plans' && (
        <div>
          <div style={{ fontSize: '.78rem', color: 'var(--text3)', marginBottom: '.75rem' }}>
            Planos de la unidad (PNG o JPG).
          </div>
          <ImageUpload label="Subir planos" multiple onFiles={files => handleUnitImages(files, 'floorPlans')} />
          <ImageGrid images={unit.floorPlans} onDelete={i => deleteUnitImage('floorPlans', i)} />
        </div>
      )}

      {tab === 'tour' && (
        <div>
          <div style={{ fontSize: '.78rem', color: 'var(--text3)', marginBottom: '.75rem' }}>
            Subí imágenes equirectangulares (360°) para el recorrido virtual. Se mostrarán como visor inmersivo.
          </div>
          <ImageUpload label="Subir imágenes 360°" multiple accept="image/*" onFiles={files => handleUnitImages(files, 'tour360')} />
          <ImageGrid images={unit.tour360} onDelete={i => deleteUnitImage('tour360', i)} />
          {unit.tour360?.length > 0 && (
            <div style={{ marginTop: '.75rem', padding: '.65rem', background: 'var(--dark3)', borderRadius: 8, fontSize: '.75rem', color: 'var(--text3)' }}>
              ✓ {unit.tour360.length} imagen(es) 360° cargada(s). Se verán en el visor del popup.
            </div>
          )}
        </div>
      )}
    </div>
  )
}
