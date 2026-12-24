import { useEffect, useState } from 'react'

let catalogueRequest

export function loadProjectCatalogue() {
  catalogueRequest ??= import('./projectCatalogue').catch(error => {
    catalogueRequest = undefined
    throw error
  })
  return catalogueRequest
}

export function useProjectCatalogue(enabled) {
  const [result, setResult] = useState(null)
  useEffect(() => {
    if (!enabled || result) return
    let active = true
    loadProjectCatalogue().then(
      catalogue => { if (active) setResult({ catalogue }) },
      error => { if (active) setResult({ error }) },
    )
    return () => { active = false }
  }, [enabled, result])
  return result
}
