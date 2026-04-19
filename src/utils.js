export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = e => resolve(e.target.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export function filesToBase64(files) {
  return Promise.all(Array.from(files).map(fileToBase64))
}

export const STATUS_LABELS = {
  available: 'Disponible',
  reserved: 'Reservado',
  sold: 'Vendido',
}

export const STATUS_COLORS = {
  available: '#27ae60',
  reserved: '#f39c12',
  sold: '#e74c3c',
}

export const STATUS_BG = {
  available: 'rgba(39,174,96,0.15)',
  reserved: 'rgba(243,156,18,0.15)',
  sold: 'rgba(231,76,60,0.15)',
}
