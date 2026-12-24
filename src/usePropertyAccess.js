import { useCallback, useEffect, useState } from 'react'

export function usePropertyAccess(enabled) {
  const [granted, setGranted] = useState(false)
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    if (!enabled || checked || granted) return
    const controller = new AbortController()
    fetch('/api/property-enquiry', { signal: controller.signal, cache: 'no-store' })
      .then(response => response.ok ? response.json() : null)
      .then(data => {
        if (!controller.signal.aborted) setGranted(current => current || data?.granted === true)
      })
      .catch(() => {})
      .finally(() => {
        if (!controller.signal.aborted) setChecked(true)
      })
    return () => controller.abort()
  }, [enabled, checked, granted])

  return [granted, useCallback(() => setGranted(true), [])]
}
