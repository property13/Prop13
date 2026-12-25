import { imageFallback, responsiveImage } from './responsiveMedia'
import DynamicConfigurationAccordion from './DynamicConfigurationAccordion'
import { configurationGroups } from './configurationGroups'
import Masterplan from './Masterplan'
import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import './ProjectDetail.css'

// Sections with the same group share a thumbnail strip. Ungrouped photos open in Overview.
function projectGroups(project) {
  const groups = new Map([['Overview', []]])
  for (const item of project.sections || []) {
    const name = item.group || 'Overview'
    if (!groups.has(name)) groups.set(name, [])
    groups.get(name).push(item)
  }
  const overview = groups.get('Overview')
  if (!overview.length) overview.push({ title: project.title, image: project.image })
  if (project.desc && !project.customSections) {
    const first = overview[0]
    overview[0] = {
      ...first, sub: project.subtitle, title: first.title === project.title ? 'Overview' : first.title,
      text: project.desc, note: first.text !== project.desc ? first.text : undefined,
      features: [...new Set([project.tag, first.sub, ...first.features || []]
        .filter(value => value && value !== project.subtitle))],
    }
    // Keep the full photo set accessible from the opening view.
    for (const item of project.sections || []) {
      if (item.image && !overview.some(photo => photo.image === item.image)) overview.push(item)
    }
  }
  if (!project.customSections && (project.specs || project.referencePrice)) {
    groups.set('Details', [...(groups.get('Details') || []), {
      title: 'Property details', sub: project.subtitle, image: project.image,
      onImageError: overview[0].onImageError, text: project.specs, facts: true,
    }])
  }
  return configurationGroups(project, Array.from(groups, ([name, items]) => ({ name, items })))
}

function ProjectPhoto({ item, alt }) {
  return <img {...responsiveImage(item.image, '(max-width: 720px) 91vw, (max-width: 960px) 61vw, 55vw')}
    alt={item.previewLabel || alt} decoding="async"
    onError={event => imageFallback(event, item.image, item.onImageError)}
    style={item.contain ? { objectFit: 'contain' } : undefined} />
}

function Gallery({ group, index, select, project, detailsUnlocked, onMoreDetails, enquiryUrl, configuration }) {
  const { name: section, items } = group
  const item = items[index]
  const { title, image, features } = item
  const name = item.label || title
  const reduced = useReducedMotion()
  const closed = { clipPath: 'inset(0 0 99% 0)' }
  return <>
    <AnimatePresence mode="wait" initial={!reduced && !configuration}>
      <motion.div className={project.isPlan ? "kw-spread kw-plan" : "kw-spread"} key={section + index}
        initial="closed" animate="open" exit="closed"
        transition={{ duration: reduced ? 0 : .22 }}>
        <motion.div className="kw-frame" style={item.aspectRatio ? { aspectRatio: item.aspectRatio } : undefined} variants={{
          closed: { ...closed, transition: { duration: reduced ? 0 : .22 } },
          open: { clipPath: 'inset(0 0 0% 0)', transition: { duration: reduced ? 0 : .72, ease: [.2,.75,.2,1] } }
        }}>
          {project.textCover ? <div className="kw-type-cover">
            <small>{project.subtitle}</small>
            <strong>{project.title}</strong>
            <span>{item.homes?.[0]?.area || (section === 'Amenities' ? 'Amenities' : project.microMarket === 'Golf Course Extension Road' ? 'Project information' : '3 & 4 BHK residences')}</span>
          </div> : item.interactive ? <Masterplan image={image} /> : image ? <ProjectPhoto item={item} alt={project.title + ' — ' + name} /> :
            <span>{section} · {name}<br />{name === 'Floor Plan' ? 'Plan' : 'Photography'} unavailable</span>}
          {item.illustration && !(project.id === 'dlf-the-dahlias' && section === 'Overview') && (
            <span className="kw-illustration">AI-generated illustration</span>
          )}
          {item.previewLabel && <span className="kw-illustration kw-preview-label">{item.previewLabel}</span>}
        </motion.div>
        <motion.aside aria-live="polite" transition={{duration: reduced ? 0 : .25}} variants={{ closed: { opacity: 0 }, open: { opacity: 1 } }}>
          <small>{item.sub || project.subtitle}</small>
          <h2>{title}</h2>
          {item.text && <p>{item.text}</p>}
          {item.areaLabel && item.homes?.length > 1 ?
            <table className="kw-variants">
              <thead><tr><th scope="col">{item.areaLabel}</th><th scope="col">Reference price</th></tr></thead>
              <tbody>{item.homes.map(home => <tr key={home.area}>
                <td>{home.area}</td><td>{home.price}</td>
              </tr>)}</tbody>
            </table> : item.homes && <dl className="kw-prices">
            {item.homes.map(home => <div key={home.type + (home.area || '')}>
              <dt>{home.variant || (configuration ? (home.area ? item.areaLabel || 'Area' : 'Price') : home.type)}</dt>
              {home.area && <dd>{home.area}</dd>}
              {home.rate && <dd>Indicative rate · {home.rate}</dd>}
              {home.price && <dd>{home.rate && 'From '}{home.price}</dd>}
            </div>)}
          </dl>}
          {configuration && !item.text && !item.homes?.some(home => home.price || home.rate) && <p>Price on Request</p>}
          {item.amenities && <ul className="kw-amenities">
            {item.amenities.map(({ label, icon, description }, i) =>
              <li key={label} style={{animationDelay: i * 55 + 'ms'}}>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={icon} />
                </svg>
                {description ? <span><strong>{label}</strong><em>{description}</em></span> : label}
              </li>)}
          </ul>}
          {features?.length > 0 && <ul>{features.map((feature,i) =>
            <li key={feature} style={{animationDelay: i * 55 + 'ms'}}>{feature}</li>)}</ul>}
          {item.note && <p>{item.note}</p>}
          {item.link && <a className="kw-next" href={item.link.href} target="_blank" rel="noopener noreferrer">{item.link.label} ↗</a>}
          {configuration ? <div className="kw-actions">
            <a href={enquiryUrl} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a>
          </div> : project.contact ? <div className="kw-actions">
            {item.next && <button onClick={() => select(0, true)}>{item.next}</button>}
            <a href={project.contact.href} target="_blank" rel="noopener noreferrer">{project.contact.label}</a>
          </div> : item.next && <button className="kw-next" onClick={() => select(0, true)}>{item.next}&emsp;→</button>}
          {item.facts && detailsUnlocked && <ul>
            <li>{project.price || project.referencePrice || 'Price on request'}</li>
            <li>{project.location || project.subtitle?.split(' · ').at(-1) || 'Location on request'}</li>
          </ul>}
          <button type="button" className="kw-lead" aria-haspopup="dialog" onClick={onMoreDetails}>
            More Details <span aria-hidden="true">↗</span>
          </button>
          {detailsUnlocked && !project.contact && !configuration &&
            <a className="kw-next" href={enquiryUrl} target="_blank" rel="noopener noreferrer">Enquire Now ↗</a>}
        </motion.aside>
      </motion.div>
    </AnimatePresence>
    {!project.textCover && (!configuration || items.length > 1) && <div className={project.isPlan ? "kw-strip kw-plan" : "kw-strip"} key={section}>
      {items.map(({ label, title, image, caption, onImageError },i) =>
        <button key={i} aria-label={label || title} title={label || title}
          aria-pressed={index === i} onClick={() => select(i)}>
          {image ? <img {...responsiveImage(image, '122px', { small: true })} loading="lazy" decoding="async"
            onError={event => imageFallback(event, image, onImageError)} alt="" /> : <span>{label || title}</span>}
          {caption && image && <span>{label}</span>}
        </button>)}
    </div>}
  </>
}

function ConfigurationGallery({ project, group, ...enquiry }) {
  const [index, setIndex] = useState(0)
  const url = new URL(enquiry.enquiryUrl)
  url.searchParams.set('text', `Hi Property Gallery, I’m interested in ${group.name} at ${project.title}. Please share the available layouts, pricing and site visit options.`)
  return <Gallery configuration project={project} group={group} index={index} select={setIndex}
    {...enquiry} enquiryUrl={url.href} />
}

export default function ProjectDetail({ project, onBack, headerHeight, ...enquiry }) {
  const [[active,index],setView] = useState([0,0])
  const groups = useMemo(() => projectGroups(project), [project])
  const section = groups[active].name
  return <main className="kw" style={{paddingTop: headerHeight}}>
    <div className="kw-layout">
      <button className="kw-back" onClick={onBack}>←&emsp;Properties</button>
      <nav aria-label="Project sections">
        {groups.map(({ name: label },i) => <button key={label} aria-pressed={i === active}
          onClick={() => setView([i,0])}>
          {active === i && <motion.i layoutId="project-section-marker" transition={{duration:.32}} />}
          {label}
        </button>)}
      </nav>
      <h1 key={section}>{active ? section : project.title}</h1>
      {groups[active].configurations ?
        <DynamicConfigurationAccordion configurations={groups[active].configurations}>
          {group => <ConfigurationGallery group={group} project={project} {...enquiry} />}
        </DynamicConfigurationAccordion> :
        <Gallery project={project} group={groups[active]} index={index} {...enquiry}
          select={(i,next) => setView([next ? Math.min(active + 1, groups.length - 1) : active, i])} />}
    </div>
  </main>
}


