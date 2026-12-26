import { useEffect, useId, useRef, useState } from 'react'
import { Building2, ChevronDown, House, Layers, ScanLine, SlidersHorizontal, X } from 'lucide-react'
import { filterValues } from './propertyFilters'
import './ProjectFilters.css'

const tiles = [
  ['high-rise', 'Apartment', Building2],
  ['villas', 'Villa', House],
  ['plots', 'Plot', ScanLine],
  ['builder-floor', 'Builder Floor', Layers],
]
const tileNames = Object.fromEntries(tiles.map(([key, name]) => [key, name]))
const fields = [
  ['market', 'Location'],
  ['budget', 'Budget'],
  ['bhk', 'BHK'],
  ['type', 'Property Type'],
  ['status', 'Status'],
  ['sector', 'Sector'],
  ['developer', 'Developer'],
  ['size', 'Size'],
]

export default function ProjectFilters({ heading, filters, onChange, options, fixedMarket = false, fixedType }) {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(null)
  const toolbarId = useId()
  const popoverId = useId()
  const root = useRef(null)
  const trigger = useRef(null)
  const availableFields = fields.filter(([key]) => !(key === 'market' && fixedMarket) && !(key === 'type' && fixedType))
  const field = expanded?.key
  const values = filterValues(filters[field])
  const extraTypes = (options.type ?? []).filter(([value]) => !tileNames[value])
  const chips = Object.entries(filters).flatMap(([key, value]) => {
    if ((key === 'type' && fixedType) || (key === 'market' && fixedMarket)) return []
    return filterValues(key === 'query' ? value?.trim() : value).map(item => ({
      key, value: item,
      label: (key === 'type' && tileNames[item]) || options[key]?.find(([option]) => option === item)?.[1] || item,
    }))
  })

  function close(restoreFocus = false) {
    setExpanded(null)
    setOpen(false)
    if (restoreFocus) trigger.current?.focus()
  }

  useEffect(() => {
    if (!open) return
    const dismiss = event => { if (!root.current?.contains(event.target)) close() }
    const escape = event => {
      if (event.key !== 'Escape' || event.defaultPrevented) return
      if (expanded) {
        setExpanded(null)
        expanded.anchor.focus()
      } else {
        close(root.current?.contains(event.target))
      }
    }
    const dismissPopover = () => setExpanded(null)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', escape)
    window.addEventListener('resize', dismissPopover)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', escape)
      window.removeEventListener('resize', dismissPopover)
    }
  }, [open, expanded])

  function selectField(event, key, label) {
    if (field === key) return setExpanded(null)
    const anchor = event.currentTarget
    const toolbar = root.current.getBoundingClientRect()
    const width = Math.min(toolbar.width, key === 'type' ? 380 : 264)
    const offset = anchor.getBoundingClientRect().left - toolbar.left
    setExpanded({ key, label, anchor, width, left: Math.min(Math.max(0, offset), toolbar.width - width) })
  }

  function toggle(key, value) {
    const selected = filterValues(filters[key])
    onChange({ ...filters, [key]: selected.includes(value) ? selected.filter(item => item !== value) : [...selected, value] })
  }

  function removeChip(key, value) {
    const next = { ...filters }
    if (key === 'query') delete next[key]
    else next[key] = filterValues(filters[key]).filter(item => item !== value)
    onChange(next)
  }

  return (
    <div className="pg-project-filters" ref={root}>
      <div className="pg-project-filters-bar">
        {heading && <div className="pg-project-filters-heading">{heading}</div>}
        <div className="pg-filter-glass" data-open={open}>
          <div className="pg-filter-rail-window" inert={!open} aria-hidden={!open}>
            <div id={toolbarId} className="pg-filter-rail" aria-label="Project filter controls"
              onScroll={() => setExpanded(null)}>
          {availableFields.map(([key, label]) => {
            const selected = filterValues(filters[key]).length
            return <button key={key} type="button" className="pg-filter-select"
              disabled={!options[key]?.length} aria-expanded={field === key}
              aria-controls={field === key ? popoverId : undefined} data-selected={selected > 0}
              onClick={event => selectField(event, key, label)}>
              {label}{selected > 0 && <span className="pg-filter-badge">{selected}</span>}
              <ChevronDown size={13} aria-hidden="true" />
            </button>
          })}
          {chips.length > 0 && <button type="button" className="pg-filter-clear" onClick={() => { onChange({}); setExpanded(null) }}>Clear All</button>}
            </div>
          </div>
        </div>
        <button className="pg-filter-trigger" ref={trigger} type="button" aria-expanded={open} aria-controls={toolbarId}
          onClick={() => open ? close() : setOpen(true)}>
          <SlidersHorizontal size={17} aria-hidden="true" />
          <span>Filters</span>
        </button>
        {open && expanded && <div key={field} id={popoverId} className="pg-filter-popover"
          role="group" aria-label={expanded.label} style={{ left: expanded.left, width: expanded.width }}>
          <div className="pg-filter-popover-heading">{expanded.label}</div>
          {field === 'type' ? <>
            <div className="pg-filter-tiles">
              {tiles.map(([value, label, Icon]) => <button key={value} className="pg-filter-tile" type="button"
                aria-pressed={values.includes(value)} disabled={!options.type?.some(([type]) => type === value)}
                onClick={() => toggle(field, value)}>
                <Icon size={22} strokeWidth={1.55} aria-hidden="true" />{label}
              </button>)}
            </div>
            {extraTypes.length > 0 && <div className="pg-filter-extra-types">
              {extraTypes.map(([value, label]) => <button key={value} type="button" aria-pressed={values.includes(value)}
                onClick={() => toggle(field, value)}>{label}</button>)}
            </div>}
          </> : <div className="pg-filter-options">
            {options[field]?.map(([value, name]) => <label key={value}>
              <input type="checkbox" checked={values.includes(value)} onChange={() => toggle(field, value)} />
              <span>{name}</span>
            </label>)}
          </div>}
        </div>}
      </div>
      {chips.length > 0 && <div className="pg-filter-chips" aria-label="Applied filters">
        {chips.map(({ key, value, label }) => <button key={key + ':' + value} type="button"
          aria-label={'Remove ' + label + ' filter'} onClick={() => removeChip(key, value)}>
          {label}<X size={14} aria-hidden="true" />
        </button>)}
      </div>}
    </div>
  )
}
