# Property Gallery catalogue update

Reviewed on December 23, 2026. The [inventory source file](src/golfInventory.js) records the source links, classification, and evidence notes for each Golf Course Extension entry. The pasted shortlist was available. The two inventory images mentioned in it were absent from the supplied attachment folder.

## Inventory

| Scope | Before | After |
| --- | ---: | ---: |
| Full catalogue | 91 | 101 |
| Golf Course Extension Road | 42 | 52 |

| Golf Course Extension Road section | Projects |
| --- | ---: |
| Existing Ready-to-Move Projects | 22 |
| Existing / Marketed Projects | 10 |
| Already Launched / Under-Construction Projects | 14 |
| Latest & Upcoming Projects (2026–2027) | 6 |

The last section includes both recent launches and upcoming projects. Their individual status filters distinguish the two.

### New entries

- Anant Raj The Estate Plots
- M3M St. Andrews, Sector 65
- M3M Sky City
- Emaar The Palm Drive
- Adani Samsara Ivana 2.0
- Birla Navya Avik Phase 2
- M3M Marina
- TREVOC Royal Residences
- Elan The Statement
- Smartworld Orchard Street

M3M Marina, TREVOC Royal Residences and Elan The Statement use supplied local covers. Adani Samsara Ivana 2.0 uses the supplied Ivana recreation as a labeled reference, as requested. The Sector 65 M3M St. Andrews and M3M Sky City, along with Emaar The Palm Drive, Anant Raj The Estate Plots and Birla Navya Avik Phase 2, use recreated covers based on subsequently supplied references. Smartworld Orchard Street uses the supplied Orchard Street visual. The residential Smartworld Orchard listing card also displays the previous recreation as a labeled Orchard Street reference, while its detail page keeps a text cover pending a residential image. The existing Birla Navya Anaika took Amoda's listing slot at the user's request and retains its own assets and status.

### Placement and data corrections

- **M3M Altitude** replaces the M3M Latitude listing at the user's request. Its card and status filter identify it as Under Construction, and it appears once in the catalogue.

- **Trump Towers Delhi NCR** moved from the supplied marketed shortlist to Ready to Move based on developer-reported handovers. [M3M possession report](https://www.youtube.com/watch?v=LWN2usbb5O0)
- **Anant Raj The Estate Plots and Ansal Esencia** appear in Existing / Marketed with unverified project-wide status. The records cover distinct pockets or phases. **Ireo The Corridors** is also held in this section pending phase-specific confirmation. [Estate Plots RERA](https://haryanarera.gov.in/view_project/searchprojectDetail/3656) · [Esencia RERA](https://haryanarera.gov.in/view_project/view_certificate/Njkz#page=1) · [Ireo Phase 2 RERA](https://haryanarera.gov.in/view_project/searchprojectDetail/2941)
- **Oberoi Three Sixty North, Max Estates The Bungalows, DLF The Aureva, Godrej Verano and The Estate One** remain visible in the latest-project section with an Under Construction status. Developer sell-out notices for The Aureva and the first phase of The Bungalows are recorded in their evidence notes. [Oberoi RERA](https://haryanarera.gov.in/project/view_uploaded_Document_open/9f30293103NzA0MDg%3D#page=1) · [Max Estates](https://maxestates.in/residential-projects/gurgaon/the-bungalows-golf-course-road-sector-59) · [DLF announcement](https://www.dlf.in/home_press_releases/dlf_announces_complete_sell_out_of_the_aureva_october_2026.pdf) · [Godrej Properties](https://www.godrejproperties.com/gurugram/residential/godrej-verano) · [Anant Raj disclosure](https://blob.anantrajlimited.com/anantraj/1786450456829-Intimation_Investor_Presentation_11082026.pdf#page=18)
- **BRABUS Residences by M3M** uses the name in Haryana RERA's application notice and is marked Upcoming / Pre-launch. A registered project number was unconfirmed. [Haryana RERA notice](https://haryanarera.gov.in/login/viewPdf/NDM1OQ%3D%3D#page=1)
- **M3M St. Andrews, Sector 65** has a separate ID from the existing Sector 113 property. [Sector 65 project](https://m3mindia.com/residential/m3m-st-andrews) · [Sector 113 project](https://m3mindia.com/scda/m3m-st-andrews)
- **M3M Golf Estate SkySuites** now uses the developer-listed area and Price on Request. **Anant Raj The Estate Floors** shows independent floors and Price on Request. The earlier apartment sizes and prices corresponded to the separate Estate Residences listing. [SkySuites developer page](https://m3mindia.com/residential/m3m-skysuites) · [Estate Floors](https://www.anantrajlimited.in/residential/estate-floors) · [Estate Residences RERA](https://haryanarera.gov.in/view_project/searchprojectDetail/2567)
- **Smartworld Orchard** and **Smartworld Orchard Street** use separate residential and commercial records. [Residential RERA](https://haryanarera.gov.in/view_project/searchprojectDetail/1750) · [Commercial RERA](https://haryanarera.gov.in/view_project/searchprojectDetail/2683)

### Review before publication

The public evidence is partial. In addition to the phase-specific entries above, check occupancy scope for Mahindra Luminare, Smartworld Orchard, Birla Navya Drisha 1B, The Estate Floors, Emaar Emerald Hills, Emaar The Palm Drive, Emaar Marbella, Ireo Victory Valley and Emaar Emerald Estate. Check active availability separately for the marketed shortlist and give particular attention to Avik Phase 1, Amoda, Signature Global City 63A and Samsara Vilasa 2.0. Confirm the BRABUS registration and obtain approved marketing assets for the text-cover entries. Forty-two catalogue records have no normalized status and remain discoverable through the status-unverified option. Existing screenshot prices are indicative. Unit quotes and contract terms require confirmation, as do unrecorded launch dates, possession dates and registration numbers.

## Implementation and checks

- `src/App.jsx` connects the shared index to the all-projects view, category views and header search. Filters persist by listing view when opening details and returning.
- `src/propertyFilters.js` normalizes statuses, locations, sectors, developers, property types, configurations and numeric ranges. Combined filters use known configuration-level data. Per-square-foot rates and unavailable prices stay out of total-budget calculations.
- `src/ProjectFilters.jsx` and `src/ProjectFilters.css` provide dynamic options, project counts, reset, an empty state and a mobile drawer.
- `src/golfInventory.js` stores shortlist order, verification notes and new records. `src/golfCourseExtension.js` connects those records to the existing detail component. `src/ProjectDetail.jsx` supports text covers and Price on Request. Added supplied assets are under `public/properties/golf-course-extension-road/`.
- The production build passed. Targeted lint passed for the new filter, inventory and affected detail modules. Repository-wide lint still reports 11 existing errors in the application shell, earth canvas, enquiry module and Vite config.
- The catalogue checks exercised every generated option, combinations, unit matching, Indian-currency and area conversion, uniqueness, search discovery and server-side detail rendering for all 104 records, all 45 Golf Course Extension image covers and the 10 text-cover entries.
- The in-app browser verified the final count, desktop filtering, empty state, reset, filtered detail navigation, back-navigation persistence, global search, the enquiry dialog, and the drawer at 390 px and 768 px without horizontal overflow. A physical-device and multi-engine browser matrix remains unverified.
- The enquiry API, MongoDB wiring, Vercel configuration, and property access implementation were outside the edited files. Live MongoDB writes were not tested. The working tree check found no candidate file over 100 MB. No push or deployment was performed.
