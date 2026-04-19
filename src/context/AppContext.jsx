import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext(null)

const STORAGE_KEY = 'propplan_projects'

const defaultProject = () => ({
  id: Date.now().toString(),
  name: '',
  location: '',
  description: '',
  year: '',
  developerName: '',
  contactEmail: '',
  contactPhone: '',
  primaryColor: '#c9a96e',
  coverImages: [],   // base64 renders frontales
  floors: [],        // { id, name, image(base64), units[], hotspots[] }
})

export function AppProvider({ children }) {
  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch { return [] }
  })
  const [activeProjectId, setActiveProjectId] = useState(null)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(projects)) }
    catch (e) { console.warn('Storage full, cannot persist:', e) }
  }, [projects])

  const activeProject = projects.find(p => p.id === activeProjectId) || null

  function createProject() {
    const p = defaultProject()
    setProjects(prev => [...prev, p])
    setActiveProjectId(p.id)
    return p
  }

  function updateProject(id, changes) {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...changes } : p))
  }

  function deleteProject(id) {
    setProjects(prev => prev.filter(p => p.id !== id))
    if (activeProjectId === id) setActiveProjectId(null)
  }

  // FLOORS
  function addFloor(projectId, name) {
    const floor = {
      id: Date.now().toString(),
      name,
      image: null,
      units: [],
      hotspots: [],
    }
    setProjects(prev => prev.map(p =>
      p.id === projectId ? { ...p, floors: [...p.floors, floor] } : p
    ))
    return floor.id
  }

  function updateFloor(projectId, floorId, changes) {
    setProjects(prev => prev.map(p =>
      p.id === projectId ? {
        ...p,
        floors: p.floors.map(f => f.id === floorId ? { ...f, ...changes } : f)
      } : p
    ))
  }

  function deleteFloor(projectId, floorId) {
    setProjects(prev => prev.map(p =>
      p.id === projectId ? { ...p, floors: p.floors.filter(f => f.id !== floorId) } : p
    ))
  }

  function reorderFloors(projectId, floors) {
    setProjects(prev => prev.map(p => p.id === projectId ? { ...p, floors } : p))
  }

  // UNITS
  function addUnit(projectId, floorId, unit) {
    const newUnit = {
      id: Date.now().toString(),
      name: '',
      surface: '',
      price: '',
      currency: 'USD',
      rooms: '',
      bathrooms: '',
      orientation: '',
      status: 'available', // available | reserved | sold
      floorPlans: [],   // base64 imgs
      tour360: [],      // base64 imgs (equirectangular) or URLs
      images: [],       // base64 imgs render/fotos
      notes: '',
      ...unit,
    }
    setProjects(prev => prev.map(p =>
      p.id === projectId ? {
        ...p,
        floors: p.floors.map(f =>
          f.id === floorId ? { ...f, units: [...f.units, newUnit] } : f
        )
      } : p
    ))
    return newUnit.id
  }

  function updateUnit(projectId, floorId, unitId, changes) {
    setProjects(prev => prev.map(p =>
      p.id === projectId ? {
        ...p,
        floors: p.floors.map(f =>
          f.id === floorId ? {
            ...f,
            units: f.units.map(u => u.id === unitId ? { ...u, ...changes } : u)
          } : f
        )
      } : p
    ))
  }

  function deleteUnit(projectId, floorId, unitId) {
    setProjects(prev => prev.map(p =>
      p.id === projectId ? {
        ...p,
        floors: p.floors.map(f =>
          f.id === floorId ? {
            ...f,
            units: f.units.filter(u => u.id !== unitId),
            hotspots: f.hotspots.filter(h => h.unitId !== unitId)
          } : f
        )
      } : p
    ))
  }

  // HOTSPOTS
  function addHotspot(projectId, floorId, hotspot) {
    const hs = { id: Date.now().toString(), ...hotspot }
    setProjects(prev => prev.map(p =>
      p.id === projectId ? {
        ...p,
        floors: p.floors.map(f =>
          f.id === floorId ? { ...f, hotspots: [...f.hotspots, hs] } : f
        )
      } : p
    ))
    return hs.id
  }

  function updateHotspot(projectId, floorId, hotspotId, changes) {
    setProjects(prev => prev.map(p =>
      p.id === projectId ? {
        ...p,
        floors: p.floors.map(f =>
          f.id === floorId ? {
            ...f,
            hotspots: f.hotspots.map(h => h.id === hotspotId ? { ...h, ...changes } : h)
          } : f
        )
      } : p
    ))
  }

  function deleteHotspot(projectId, floorId, hotspotId) {
    setProjects(prev => prev.map(p =>
      p.id === projectId ? {
        ...p,
        floors: p.floors.map(f =>
          f.id === floorId ? { ...f, hotspots: f.hotspots.filter(h => h.id !== hotspotId) } : f
        )
      } : p
    ))
  }

  return (
    <AppContext.Provider value={{
      projects, activeProject, activeProjectId, setActiveProjectId,
      createProject, updateProject, deleteProject,
      addFloor, updateFloor, deleteFloor, reorderFloors,
      addUnit, updateUnit, deleteUnit,
      addHotspot, updateHotspot, deleteHotspot,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
