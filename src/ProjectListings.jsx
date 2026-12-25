import { memo, useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useMotionValue, useReducedMotion } from 'framer-motion'
import ProjectFilters from './ProjectFilters'
import { imageFallback, responsiveImage } from './responsiveMedia'
import { galleryPhoto } from './galleryImages'
import { matchesProject, projectFilterOptions, projectStatuses } from './propertyFilters'
import { PROJECT_CATEGORIES } from './showcaseProjects'
import { golfCourseRoadGroups } from './golfCourseRoad'
import { waterside } from './waterside'
import { projectLocations, PROJECT_INDEX, ALL_FILTER_OPTIONS, dwarkaGroups, golfGroups, golfCourseRoadCardDetails, launchOrder, listingNames, propertyTypeNames } from './projectCatalogue'

const locationSlides = projectLocations.filter(item => item.id !== 'delhi-ncr')

const BG = '#000000'
const CREAM = '#ffffff'
const sans = 'Arial, sans-serif'
const V = n => `calc(var(--vh) * ${n})`

const previousCoverPreviews = import.meta.glob('./properties/**/*-preview.webp', { eager: true, import: 'default' })

function ListingCover({ property, preview = false }) {
  const image = property.listingImage ?? property.image;
  if (property.textCover && !image) return <span className="pg-type-cover">{property.title}</span>
  const previousPreview = preview && image?.endsWith('.webp')
    ? previousCoverPreviews['.' + image.replace(/\.webp$/, '-preview.webp')]
    : undefined
  return <>
    <img src={previousPreview ?? galleryPhoto(image)}
      onError={event => imageFallback(event, image)} alt={property.listingReferenceLabel || property.previewLabel || ''} loading="lazy" decoding="async"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectPosition: property.cardPosition, objectFit: property.isPlan ? 'contain' : 'cover', background: property.isPlan ? '#fff' : undefined }} />
    {property.listingReferenceLabel && <span style={{
      position: 'absolute', top: 10, right: 10, maxWidth: 'calc(100% - 20px)', borderRadius: 4,
      padding: '4px 6px', background: '#fff', color: '#171717', fontSize: 10,
    }}>{property.listingReferenceLabel}</span>}
  </>
}

function useListingStagger(container, properties, isMobile, reducedMotion) {
  useEffect(() => {
    if (reducedMotion || typeof IntersectionObserver === 'undefined') return;
    const rows = Array.from(container.current.querySelectorAll('.pg-more-row'));
    const active = new Set();
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const positions = Array.from(active, row => [row, row.getBoundingClientRect().top]);
      for (const [row, top] of positions) {
        const stagger = Math.max(0, Math.min(1, (top / height - .55) / .45));
        row.style.setProperty('--pg-more-stagger', stagger.toFixed(3));
      }
    };
    const schedule = () => { if (!frame && active.size) frame = requestAnimationFrame(update); };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.add(entry.target);
        else active.delete(entry.target);
      }
      schedule();
    });
    rows.forEach(row => observer.observe(row));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      rows.forEach(row => row.style.removeProperty('--pg-more-stagger'));
    };
  }, [container, properties, isMobile, reducedMotion]);
}

const PropertyGrid = memo(function PropertyGrid({ properties, isMobile, onOpen, cardDetails }) {
  return (
    <div style={{ display: 'grid', gap: isMobile ? 12 : 20 }}>
      {Array.from({ length: Math.ceil(properties.length / (isMobile ? 2 : 4)) }, (_, index) => {
        const columns = isMobile ? 2 : 4;
        const row = properties.slice(index * columns, (index + 1) * columns);
        return (
          <div className="pg-more-row" key={row[0].id} style={{
            display: 'grid', gridTemplateColumns: 'repeat(' + columns + ', minmax(0, 1fr))', gap: 'inherit',
          }}>
            {row.map((property, column) => (
            <button key={property.id} type="button" className="pg-more-property-card" onClick={() => onOpen(property)}
              aria-label={`View details for ${(listingNames[property.id] ?? property.title)}`}
              style={{
                '--pg-column': column, position: 'relative', display: 'block', textAlign: 'left', color: CREAM,
                background: '#141414', border: '1px solid rgba(192,192,192,.23)', borderRadius: 12,
                height: isMobile ? 'clamp(225px, 59vw, 320px)' : 'clamp(300px, 32vw, 480px)',
                padding: 0, overflow: 'hidden', cursor: 'pointer',
              }}>
              <ListingCover property={property} preview />
              <span style={{
                position: 'absolute', inset: 'auto 0 0', background: 'linear-gradient(transparent, rgba(0,0,0,.94))',
                display: 'block', padding: isMobile ? '56px 10px 12px' : '96px 16px 18px',
              }}>
                <span style={{
                  display: 'block', fontWeight: 700, fontSize: isMobile ? 17 : 'clamp(20px, 2.25vw, 32px)',
                  lineHeight: 1.1, overflowWrap: 'anywhere',
                }}>
                  {(listingNames[property.id] ?? property.title)}
                </span>
                <span style={{ display: 'block', marginTop: 4, fontSize: isMobile ? 10 : 14 }}>
                  {cardDetails?.get(property.id)?.location ?? property.cardLocation ?? (property === waterside ? property.subtitle : 'Lorem ipsum dolor sit amet.')}
                </span>
                {cardDetails?.get(property.id)?.summary && (
                  <span style={{ display: 'block', marginTop: 4, fontSize: isMobile ? 10 : 14 }}>
                    {cardDetails.get(property.id).summary}
                  </span>
                )}
              </span>
            </button>
            ))}
          </div>
        );
      })}
    </div>
  );
});

const locationSections = [
  [projectStatuses.ready, 'Ready to Move'],
  [projectStatuses.construction, 'Under Construction'],
  [projectStatuses.upcoming, 'Latest & Upcoming Projects'],
  [projectStatuses.marketed, 'Existing / Marketed Projects'],
  [null, 'More Properties'],
];

function AllProjectsView({ location, Showcase, isMobile, onOpen, filters, onFiltersChange }) {
  const reveal = useMotionValue(1);
  const listingsRef = useRef(null);
  const mainRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const listingSection = { scrollMarginTop: 96, maxWidth: 1760, margin: '64px auto 0', padding: isMobile ? '0 4vw' : '0 2vw' };
  const sectionHeading = { fontFamily: sans, fontSize: isMobile ? 'clamp(23px, 6.4vw, 30px)' : 42, fontWeight: 400, margin: 0 };
  const locationHeading = { ...sectionHeading, fontSize: isMobile ? 18 : 28, marginBottom: isMobile ? 12 : 20 };
  const gridProps = { isMobile, onOpen };
  const entries = location?.entries ?? PROJECT_INDEX;
  const options = useMemo(() => location ? projectFilterOptions(entries, propertyTypeNames) : ALL_FILTER_OPTIONS, [location, entries]);
  const properties = useMemo(() => entries.filter(entry => matchesProject(entry, filters)).map(entry => entry.project), [entries, filters]);
  useListingStagger(mainRef, properties, isMobile, reducedMotion);
  const byId = new Map(properties.map(property => [property.id, property]));
  function takeProjects(ids) {
    return ids.flatMap(id => {
      const project = byId.get(id);
      if (!project) return [];
      byId.delete(id);
      return [project];
    });
  }
  const sections = location ? locationSections.map(([status, title]) => ({
    title, projects: takeProjects(entries.filter(entry => entry.status === status).map(entry => entry.id)),
  })) : [];
  const launches = takeProjects(launchOrder);
  const dwarka = dwarkaGroups.map(({ id, title, ids }) => ({
    id, title, projects: takeProjects(ids),
  })).filter(group => group.projects.length);
  const golf = golfGroups.map(({ id, title, ids }) => ({
    id, title, projects: takeProjects(ids),
  })).filter(group => group.projects.length);
  const golfCourseRoad = golfCourseRoadGroups.map(({ id, title, ids }) => ({
    id, title, projects: takeProjects(ids),
  })).filter(group => group.projects.length);
  const other = [...byId.values()];
  return (
    <main ref={mainRef} style={{
      position: 'relative', zIndex: 10, background: BG, color: CREAM,
      minHeight: V(100), paddingBottom: isMobile ? 64 : 96,
    }}>
      <style>{`
        .pg-more-property-card {
          translate: 0 calc(var(--pg-more-stagger, 0) * var(--pg-column, 0) * clamp(20px, 4vw, 55px));
          transition: translate .14s ease-out;
        }
        @media (prefers-reduced-motion: reduce) { .pg-more-property-card { transition: none; } }
      `}</style>
      <div style={{ position: 'relative', height: '100svh' }}>
        <Showcase
          key={location?.id ?? 'locations'}
          locations={location ? [locationSlides.find(slide => slide.id === location.id) ?? location] : locationSlides}
          onLocation={location ? undefined : onOpen}
          banner={Boolean(location)}
          getImage={responsiveImage}
          reveal={reveal}
          isMobile={isMobile}
          enabled
          onExplore={() => listingsRef.current?.scrollIntoView({ behavior: 'smooth' })}
        />
      </div>

      <section ref={listingsRef} aria-labelledby="properties-heading" style={listingSection}>
        <h2 id="properties-heading" style={{ ...sectionHeading, marginBottom: 20 }}>{location?.title ?? 'More Properties'}</h2>
        <ProjectFilters filters={filters} onChange={onFiltersChange} options={options} fixedMarket={Boolean(location)}
          count={properties.length} total={entries.length} />
        {properties.length === 0 && <p role="status">No properties match these filters.</p>}
        {other.length > 0 && <PropertyGrid properties={other} {...gridProps} />}
      </section>
      {sections.map(({ title, projects }) => projects.length > 0 && (
        <section key={title} style={listingSection}>
          <h3 style={locationHeading}>{title} <small>({projects.length})</small></h3>
          <PropertyGrid properties={projects} cardDetails={golfCourseRoadCardDetails} {...gridProps} />
        </section>
      ))}
      {dwarka.length > 0 && (
        <section aria-labelledby="dwarka-heading" style={listingSection}>
          <h2 id="dwarka-heading" style={{ ...sectionHeading, marginBottom: 24 }}>Dwarka Expressway</h2>
          {dwarka.map(({ id, title, projects }, index) => id === 'more' ? (
            <PropertyGrid key={id} properties={projects} {...gridProps} />
          ) : (
            <section key={id} aria-labelledby={id + '-heading'} style={{ marginTop: index ? 48 : 0 }}>
              <h3 id={id + '-heading'} style={locationHeading}>{title}</h3>
              <PropertyGrid properties={projects} {...gridProps} />
            </section>
          ))}
        </section>
      )}
      {golf.length > 0 && (
        <section aria-labelledby="golf-heading" style={{ ...listingSection, marginTop: 0, display: 'flow-root' }}>
          <h2 id="golf-heading" style={{ ...sectionHeading, marginTop: 30, marginBottom: 24 }}>Golf Course Extension Road</h2>
          {golf.map(({ id, title, projects }, index) => (
            <section key={id} aria-labelledby={'golf-' + id + '-heading'} style={{ marginTop: index ? 48 : 0 }}>
              <h3 id={'golf-' + id + '-heading'} style={locationHeading}>
                {title} <small style={{ fontSize: '0.65em', opacity: .7 }}>({projects.length})</small>
              </h3>
              <PropertyGrid properties={projects} {...gridProps} />
            </section>
          ))}
        </section>
      )}
      {golfCourseRoad.length > 0 && (
        <section aria-labelledby="golf-course-road-heading" style={listingSection}>
          <h2 id="golf-course-road-heading" style={{ ...sectionHeading, marginBottom: 24 }}>Golf Course Road</h2>
          {golfCourseRoad.map(({ id, title, projects }, index) => (
            <section key={id} aria-labelledby={'golf-course-road-' + id + '-heading'} style={{ marginTop: index ? 48 : 0 }}>
              <h3 id={'golf-course-road-' + id + '-heading'} style={locationHeading}>{title}</h3>
              <PropertyGrid properties={projects} cardDetails={golfCourseRoadCardDetails} {...gridProps} />
            </section>
          ))}
        </section>
      )}
      {launches.length > 0 && (
        <section aria-labelledby="launches-heading" style={listingSection}>
          <h2 id="launches-heading" style={{ ...sectionHeading, marginBottom: 24 }}>New Launches</h2>
          <PropertyGrid properties={launches} {...gridProps} />
        </section>
      )}
    </main>
  );
}

function ProjectsView({ location, Showcase, isMobile, onOpen, categoryId, onBackToCategories, filters, onFiltersChange, restoreScroll }) {
  useLayoutEffect(() => { window.scrollTo(0, restoreScroll); }, [categoryId, location, restoreScroll]);
  const category = PROJECT_CATEGORIES.find(({ id }) => id === categoryId);
  const entries = useMemo(() => PROJECT_INDEX.filter(entry => entry.propertyTypes.includes(categoryId)), [categoryId]);
  const properties = useMemo(() => entries.filter(entry => matchesProject(entry, { ...filters, type: categoryId })).map(entry => entry.project), [categoryId, entries, filters]);
  const options = useMemo(() => projectFilterOptions(entries, propertyTypeNames), [entries]);
  if (!category) return <AllProjectsView location={location} Showcase={Showcase} isMobile={isMobile} onOpen={onOpen} filters={filters} onFiltersChange={onFiltersChange} />;

  return (
    <main style={{
      position: 'relative', zIndex: 10, background: BG, color: CREAM,
      minHeight: V(100), padding: isMobile ? '100px 0 64px' : '140px 0 96px',
    }}>
      <section aria-labelledby="properties-heading" style={{ maxWidth: 1520, margin: 'auto', padding: '0 6vw' }}>
        {category && <button type="button" onClick={onBackToCategories}
          style={{ background: 'transparent', color: CREAM, border: '1px solid currentColor', borderRadius: 6, padding: '8px 12px', cursor: 'pointer' }}>
          ← Back to Categories
        </button>}
        <h1 id="properties-heading"
          style={{ fontFamily: sans, fontSize: isMobile ? 32 : 52, fontWeight: 400, margin: '0 0 24px' }}>
          {category?.title ?? 'All Projects'}
        </h1>
        <ProjectFilters filters={filters} onChange={onFiltersChange} options={options}
          count={properties.length} total={entries.length} fixedType />
        {properties.length === 0 && <p role="status">No properties match these filters.</p>}
        <div style={{
          display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, minmax(0, 1fr))' : 'repeat(4, minmax(0, 1fr))',
          gap: isMobile ? 12 : 20,
        }}>
          {properties.map((property) => (
            <button key={property.id} type="button" onClick={() => onOpen(property)}
              aria-label={`View details for ${property.title}`}
              style={{
                position: 'relative', display: 'block', textAlign: 'left', color: CREAM,
                background: '#141414', border: '1px solid rgba(192,192,192,.23)', borderRadius: 12,
                height: isMobile ? 'clamp(225px, 59vw, 320px)' : 'clamp(300px, 32vw, 480px)',
                padding: 0, overflow: 'hidden', cursor: 'pointer',
              }}>
              <ListingCover property={property} />
              <span style={{ position: 'absolute', background: '#ffffff', color: '#111', borderRadius: 20, padding: '5px 9px', fontWeight: 700, top: isMobile ? 8 : 12, left: isMobile ? 8 : 12, fontSize: isMobile ? 8 : 10 }}>
                {property.tag}
              </span>
              <span style={{
                position: 'absolute', inset: 'auto 0 0', background: 'linear-gradient(transparent, rgba(0,0,0,.92))',
                display: 'block', padding: isMobile ? '56px 10px 12px' : '96px 16px 18px',
              }}>
                <span style={{
                  display: 'block', fontWeight: 700, fontSize: isMobile ? 17 : 'clamp(20px, 2.25vw, 32px)',
                  lineHeight: 1.1, overflowWrap: 'anywhere', marginBottom: 6,
                }}>
                  {property.title}
                </span>
                <span style={{ display: 'block', fontSize: isMobile ? 11 : 13 }}>{property.subtitle}</span>
              </span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

export default memo(ProjectsView)
