## 1. Product Overview
Benidorm.Cool is a curated, public discovery surface for verified local intelligence in Benidorm.
It provides calm, modern, coastal browsing for places, services, stays, guides, and lightweight community resources.
- Target users: visitors, residents, second-home owners, and local operators who want trusted, editorial-quality recommendations
- Value: faster, safer decisions through curated and verified listings (not crowdsourced noise)

## 2. Core Features

### 2.1 Feature Module
1. **Home**: curated highlights, featured entities across key categories, entry points into sections
2. **Places**: category browsing + searchable/filterable grid + detail pages for venues
3. **Services**: category browsing + searchable/filterable grid + detail pages for providers
4. **Stay**: curated stay listing shell + detail pages (conceptually connected to BENILETS; V1 uses mock curated data)
5. **Guides**: editorial content index + guide detail pages
6. **Community**: lightweight local resources (e.g., utilities, services, municipal info, helplines, transport tips); no forums

### 2.2 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Home | Header + nav | Global top navigation, mobile nav drawer, calm brand treatment |
| Home | Featured sections | “Featured Places”, “Featured Stays”, “Featured Services”, “Curated Highlights” using reusable card + grid components |
| Places (index) | Section hero | Section title, description, breadcrumb / context |
| Places (index) | Filter/search shell | Search input, filter pills (category, tags), sort; UI shell only, backed by mock data |
| Places (index) | Entity grid | Responsive grid of venue cards; pagination placeholder (optional) |
| Place (detail) | Detail layout | Image header, verified badge, key facts, location/contact, tags, last verified |
| Services (index) | Filter/search shell | Same reusable shell as Places, configured for services |
| Service (detail) | Detail layout | Same detail layout structure as Place, configured for service entities |
| Stay (index) | Stay discovery shell | Same list + grid patterns; V1 is integration-ready but uses mock data |
| Stay (detail) | Detail layout | Image-forward layout, key facts, contact/booking placeholder, verification metadata |
| Guides (index) | Editorial index | Card list/grid for guides, reading time, tags |
| Guide (detail) | Article layout | Typography-forward reading layout, sticky table-of-contents placeholder (optional) |
| Community | Resource directory | Curated resource groups, simple cards, no posting, no comments |

### 2.3 Non-Goals / Constraints (V1 Foundation)
- No authentication, accounts, payments, booking engines, reviews/ratings, chat, forums, social feeds, submissions, admin dashboards
- No multi-tenancy or SaaS billing
- No hardcoded backend assumptions; API is an abstraction layer with mock data loaders

## 3. Core Process
Primary discovery flows:
- Users land on Home, browse featured sets, then navigate into a section (Places/Services/Stay/Guides/Community)
- Users scan a section grid, refine with search/filters, open an entity detail page, then take an offline action (call, map, website)
- Users read guides to gain local understanding, then return to entity discovery

```mermaid
flowchart TD
  A["User lands on Home"] --> B["Browse featured sections"]
  B --> C["Navigate to section index (Places / Services / Stay / Guides / Community)"]
  C --> D["Scan grid/list"]
  D --> E["Refine via search/filters"]
  E --> F["Open detail page"]
  F --> G["Trust signals (verified + last verified)"]
  G --> H["Take action (call / website / maps)"]
  F --> I["Return to browsing"]
```

## 4. User Interface Design

### 4.1 Design Style
- Direction: modern coastal, editorial calm, curated intelligence
- Primary palette: sand/stone neutrals with sea-toned accents (teal/azure) and deep navy for contrast
- Typography: a distinctive editorial display serif for headings + a refined humanist sans for body
- Layout: top navigation, generous spacing, image-forward cards, soft shadows, restrained motion
- Motion: subtle hover lift, opacity/translate micro transitions, no over-animated UI
- Tone: trust-first; verification and last-verified metadata are present but not “dashboardy”

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Home | Hero + highlights | Calm hero headline, short tagline, curated highlight rail, section entry cards |
| Index pages | Filter/search shell | Sticky-on-scroll (optional), search field, category/tags pills, sort dropdown |
| Entity cards | Card system | Image, name, category, tags, verification badge, compact location line |
| Detail pages | Detail shell | Image header, key facts panel, “Verified” treatment, contact actions, map placeholder |
| Guides | Editorial layout | Wide margins, readable measure, headings hierarchy, subtle separators |

### 4.3 Responsiveness
- Mobile-first: single-column stacks, large touch targets, bottom-safe spacing, sticky section header (optional)
- Tablet: two-column grids, persistent filters row
- Desktop: larger multi-column grids, detail pages with sidebar key facts panel

## 5. Entity Model (V1 Shared Contract)
All public discovery content uses a reusable entity contract with type-specific extensions.

### 5.1 Shared Fields
- id
- slug
- name
- category
- description
- location
- contact
- images
- tags
- verification_status
- last_verified

### 5.2 Entity Types
- venue (Places)
- service (Services)
- rental (Stay; BENILETS integration-ready)
- guide (Guides)
- event (optional; can power highlights and guide references without building a “feed”)
- community-resource (Community)
