import React from 'react'
import { STATUS_LABELS, STATUS_COLORS, STATUS_BG } from '../utils'

// ─── Button ───────────────────────────────────────────
export function Btn({ children, variant = 'primary', onClick, disabled, style, className = '' }) {
  const base = {
    border: 'none', borderRadius: 8, cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: 'DM Sans, sans-serif', fontWeight: 500, fontSize: '.82rem',
    padding: '.5rem 1rem', transition: 'all .18s', opacity: disabled ? .5 : 1,
    letterSpacing: '.02em', display: 'inline-flex', alignItems: 'center', gap: 6,
  }
  const variants = {
    primary: { background: 'var(--gold)', color: '#1a1200' },
    secondary: { background: 'var(--dark4)', color: 'var(--text2)', border: '1px solid var(--border2)' },
    ghost: { background: 'transparent', color: 'var(--text3)', border: '1px solid var(--border)' },
    danger: { background: 'var(--red-bg)', color: 'var(--red)', border: '1px solid rgba(231,76,60,.25)' },
  }
  return (
    <button onClick={disabled ? undefined : onClick} style={{ ...base, ...variants[variant], ...style }}>
      {children}
    </button>
  )
}

// ─── Field ────────────────────────────────────────────
export function Field({ label, children, style }) {
  return (
    <div style={{ marginBottom: '.75rem', ...style }}>
      {label && <label style={{ display: 'block', fontSize: '.7rem', color: 'var(--text3)', marginBottom: '.3rem', letterSpacing: '.05em', textTransform: 'uppercase' }}>{label}</label>}
      {children}
    </div>
  )
}

// ─── Input ────────────────────────────────────────────
export function Input({ value, onChange, placeholder, type = 'text', style }) {
  return (
    <input
      type={type} value={value} onChange={onChange} placeholder={placeholder}
      style={{
        width: '100%', background: 'var(--dark4)', border: '1px solid var(--border2)',
        borderRadius: 8, padding: '.45rem .7rem', color: 'var(--text)', fontSize: '.83rem',
        outline: 'none', transition: 'border-color .2s', ...style,
      }}
      onFocus={e => e.target.style.borderColor = 'var(--gold)'}
      onBlur={e => e.target.style.borderColor = 'var(--border2)'}
    />
  )
}

// ─── Textarea ─────────────────────────────────────────
export function Textarea({ value, onChange, placeholder, rows = 3, style }) {
  return (
    <textarea
      value={value} onChange={onChange} placeholder={placeholder} rows={rows}
      style={{
        width: '100%', background: 'var(--dark4)', border: '1px solid var(--border2)',
        borderRadius: 8, padding: '.45rem .7rem', color: 'var(--text)', fontSize: '.83rem',
        outline: 'none', transition: 'border-color .2s', resize: 'vertical',
        fontFamily: 'DM Sans, sans-serif', ...style,
      }}
      onFocus={e => e.target.style.borderColor = 'var(--gold)'}
      onBlur={e => e.target.style.borderColor = 'var(--border2)'}
    />
  )
}

// ─── Select ───────────────────────────────────────────
export function Select({ value, onChange, children, style }) {
  return (
    <select
      value={value} onChange={onChange}
      style={{
        width: '100%', background: 'var(--dark4)', border: '1px solid var(--border2)',
        borderRadius: 8, padding: '.45rem .7rem', color: 'var(--text)', fontSize: '.83rem',
        outline: 'none', cursor: 'pointer', ...style,
      }}
    >
      {children}
    </select>
  )
}

// ─── SectionLabel ────────────────────────────────────
export function SectionLabel({ children }) {
  return (
    <div style={{ fontSize: '.65rem', textTransform: 'uppercase', letterSpacing: '.12em', color: 'var(--text3)', marginBottom: '.75rem', fontWeight: 500 }}>
      {children}
    </div>
  )
}

// ─── StatusBadge ─────────────────────────────────────
export function StatusBadge({ status }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '.2rem .6rem', borderRadius: 20, fontSize: '.72rem', fontWeight: 500,
      background: STATUS_BG[status], color: STATUS_COLORS[status],
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: STATUS_COLORS[status], display: 'inline-block' }} />
      {STATUS_LABELS[status]}
    </span>
  )
}

// ─── ImageUpload ─────────────────────────────────────
export function ImageUpload({ label, multiple = false, onFiles, accept = 'image/*' }) {
  return (
    <label style={{
      display: 'block', border: '1.5px dashed var(--border2)', borderRadius: 8,
      padding: '1rem', textAlign: 'center', cursor: 'pointer', transition: 'all .2s',
      position: 'relative',
    }}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--gold)'}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border2)'}
    >
      <input
        type="file" accept={accept} multiple={multiple} style={{ display: 'none' }}
        onChange={async e => { if (e.target.files?.length) { onFiles(e.target.files); e.target.value = '' } }}
      />
      <div style={{ fontSize: '1.4rem', marginBottom: '.3rem', opacity: .4 }}>↑</div>
      <div style={{ fontSize: '.78rem', color: 'var(--text3)' }}>
        {label || 'Subir imagen'} <span style={{ color: 'var(--gold)' }}>(clic o arrastrar)</span>
      </div>
    </label>
  )
}

// ─── ImageGrid ───────────────────────────────────────
export function ImageGrid({ images, onDelete }) {
  if (!images?.length) return null
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(80px,1fr))', gap: 6, marginTop: 8 }}>
      {images.map((src, i) => (
        <div key={i} style={{ position: 'relative', aspectRatio: '1', borderRadius: 6, overflow: 'hidden', border: '1px solid var(--border)' }}>
          <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          {onDelete && (
            <button
              onClick={() => onDelete(i)}
              style={{
                position: 'absolute', top: 3, right: 3, width: 18, height: 18, borderRadius: '50%',
                background: 'rgba(0,0,0,.7)', color: '#fff', border: 'none', cursor: 'pointer',
                fontSize: '.65rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >✕</button>
          )}
        </div>
      ))}
    </div>
  )
}

// ─── Modal ───────────────────────────────────────────
export function Modal({ title, onClose, children, width = 520 }) {
  return (
    <div
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,.8)', zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
      }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        background: 'var(--dark2)', borderRadius: 16, border: '1px solid var(--border)',
        width, maxWidth: '95vw', maxHeight: '90vh', overflow: 'hidden',
        display: 'flex', flexDirection: 'column', animation: 'slideUp .2s ease',
      }}>
        <div style={{ padding: '1.1rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.25rem', fontWeight: 600, color: 'var(--gold)' }}>{title}</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', fontSize: '1.1rem', lineHeight: 1 }}>✕</button>
        </div>
        <div style={{ overflowY: 'auto', flex: 1, padding: '1.25rem' }}>
          {children}
        </div>
      </div>
    </div>
  )
}

// ─── Confirm ─────────────────────────────────────────
export function Confirm({ message, onConfirm, onCancel }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.8)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: 'var(--dark2)', borderRadius: 14, border: '1px solid var(--border)', padding: '1.5rem', width: 320, textAlign: 'center' }}>
        <p style={{ marginBottom: '1.25rem', color: 'var(--text2)', fontSize: '.9rem', lineHeight: 1.6 }}>{message}</p>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
          <Btn variant="ghost" onClick={onCancel}>Cancelar</Btn>
          <Btn variant="danger" onClick={onConfirm}>Eliminar</Btn>
        </div>
      </div>
    </div>
  )
}

// ─── Tabs ─────────────────────────────────────────────
export function Tabs({ tabs, active, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 2, background: 'var(--dark3)', borderRadius: 8, padding: 3, marginBottom: '1rem' }}>
      {tabs.map(t => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          style={{
            flex: 1, background: active === t.id ? 'var(--dark5)' : 'transparent',
            border: 'none', borderRadius: 6, padding: '.35rem .5rem',
            color: active === t.id ? 'var(--gold)' : 'var(--text3)',
            fontSize: '.75rem', cursor: 'pointer', transition: 'all .18s',
            fontFamily: 'DM Sans, sans-serif', fontWeight: active === t.id ? 500 : 400,
            textTransform: 'uppercase', letterSpacing: '.05em',
          }}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}
