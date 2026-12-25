import { useEffect, useId, useRef, useState } from 'react'
import './ProjectFilters.css'

const fields = [
  ['market', 'Location / Micro-market', 'All locations'],
  ['sector', 'Sector', 'All sectors'],
  ['developer', 'Developer / Builder', 'All developers'],
  ['status', 'Project status', 'All statuses'],
  ['type', 'Property type', 'All property types'],
  ['budget', 'Budget / Price range', 'Any budget'],
  ['bhk', 'BHK / Configuration', 'Any BHK'],
  ['size', 'Property size', 'Any size'],
]

export default function ProjectFilters({ filters, onChange, options, count, total, fixedMarket = false, fixedType = false }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const trigger = useRef(null)
  const panel = useRef(null)
  const active = Object.values(filters).filter(value => value?.trim()).length
  const close = () => {
    setOpen(false)
    trigger.current?.focus()
  }

  useEffect(() => {
    if (open) panel.current?.focus()
  }, [open])

  function change(field, value) {
    onChange({ ...filters, [field]: value })
  }

  return (
    <div className="pg-project-filters">
      <div className="pg-project-filters-bar">
        <p role="status" aria-live="polite">{count} {count === 1 ? 'property' : 'properties'}{active ? ' of ' + total : ''}</p>
        {active > 0 && <button type="button" className="pg-project-filter-clear" onClick={() => onChange({})}>Clear all</button>}
        <button ref={trigger} type="button" aria-expanded={open} aria-controls={panelId} onClick={() => open ? close() : setOpen(true)}>
          {open ? 'Close filters' : 'Filters' + (active ? ' (' + active + ')' : '')}
        </button>
      </div>
      <div id={panelId} hidden={!open}>
        {open && <>
          <button type="button" className="pg-project-filter-backdrop" onClick={close} tabIndex={-1} aria-hidden="true" />
          <div ref={panel} className="pg-project-filter-panel" role="region" aria-label="Project filters" tabIndex={-1}
            onKeyDown={event => { if (event.key === 'Escape') { event.stopPropagation(); close() } }}>
            <label className="pg-project-filter-search">
              <span>Project name search</span>
              <input type="search" value={filters.query ?? ''} onChange={event => change('query', event.target.value)} placeholder="Search project names" />
            </label>
            {fields.filter(([key]) => (!fixedType || key !== 'type') && (!fixedMarket || key !== 'market')).map(([key, label, empty]) => (
              <label key={key}>
                <span>{label}</span>
                <select value={filters[key] ?? ''} onChange={event => change(key, event.target.value)} disabled={!options[key]?.length}>
                  <option value="">{empty}</option>
                  {options[key]?.map(([value, name]) => <option key={value} value={value}>{name}</option>)}
                </select>
              </label>
            ))}
            <div className="pg-project-filter-actions">
              {active > 0 && <button type="button" className="pg-project-filter-clear" onClick={() => onChange({})}>Clear all</button>}
              <button type="button" onClick={close}>Show {count} {count === 1 ? 'property' : 'properties'}</button>
            </div>
          </div>
        </>}
      </div>
    </div>
  )
}
