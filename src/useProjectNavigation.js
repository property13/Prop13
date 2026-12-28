import { useCallback, useEffect, useState } from 'react'
import { cancelScrollMomentum } from './smoothScroll'

function readRoute() {
  const [, section, segment, category] = window.location.pathname.split('/')
  const saved = window.history.state?.propertyGallery
  if (section !== 'projects') return {
    aboutOpen: section === 'about', projectsOpen: false, projectId: null, categoryId: null, scroll: saved?.scroll ?? 0,
  }
  return {
    projectsOpen: true,
    projectId: segment && segment !== 'category' ? segment : null,
    categoryId: segment === 'category' ? category : saved?.categoryId ?? null,
    scroll: saved?.scroll ?? 0,
  }
}

export function useProjectNavigation(onBack) {
  const [view, setView] = useState(readRoute)

  useEffect(() => {
    const { history } = window
    const previousRestoration = history.scrollRestoration
    history.scrollRestoration = 'manual'
    const saveScroll = () => {
      history.replaceState({
        ...history.state,
        propertyGallery: { ...history.state?.propertyGallery, scroll: window.scrollY },
      }, '')
    }
    const restore = () => {
      cancelScrollMomentum()
      onBack()
      setView(readRoute())
    }
    window.addEventListener('popstate', restore)
    window.addEventListener('pagehide', saveScroll)
    return () => {
      history.scrollRestoration = previousRestoration
      window.removeEventListener('popstate', restore)
      window.removeEventListener('pagehide', saveScroll)
    }
  }, [onBack])

  const navigate = useCallback((projectsOpen, projectId = null, categoryId = null, aboutOpen = false, fromLocation = false) => {
    const { history, location } = window
    const path = aboutOpen ? '/about' : !projectsOpen ? '/' : projectId ? '/projects/' + encodeURIComponent(projectId)
      : categoryId ? '/projects/category/' + encodeURIComponent(categoryId) : '/projects'
    if (path !== location.pathname) {
      cancelScrollMomentum()
      const previous = history.state?.propertyGallery
      history.replaceState({
        ...history.state,
        propertyGallery: { ...previous, scroll: window.scrollY },
      }, '')
      const fromProjects = fromLocation || projectId != null && /^\/projects(?:\/category\/[^/]+)?\/?$/.test(location.pathname)
      history.pushState({ propertyGallery: { categoryId, fromProjects, scroll: 0 } }, '', path)
    }
    setView(current => Boolean(current.aboutOpen) === aboutOpen && current.projectsOpen === projectsOpen && current.projectId === projectId && current.categoryId === categoryId
      ? current : { aboutOpen, projectsOpen, projectId, categoryId, scroll: 0 })
  }, [])

  return [view, navigate]
}
