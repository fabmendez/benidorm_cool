## 1. Architecture Design
Benidorm.Cool V1 is a frontend-first curated discovery app with a thin, configurable API abstraction. In V1 foundation, data comes from mock curated sources, but the API layer is shaped for future integration without hardcoding backend assumptions.

```mermaid
flowchart TB
  UI["Frontend UI (React)"] --> ROUTER["Routing (react-router-dom)"]
  UI --> DS["Design System (tokens + components)"]
  UI --> PAGES["Pages (Home / Index / Detail)"]
  PAGES --> DATA["Data Access Layer"]
  DATA --> API["API Client (baseUrl + fetch wrapper)"]
  DATA --> MOCK["Mock Curated Data (local TS/JSON)"]
  API --> BE["Future Backends (BENILETS / BAR-SAAS / Benidorm IT)"]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + Vite
- Routing: react-router-dom (shallow route structure, no lazy imports for routes)
- Styling: tailwindcss@3 (design tokens via CSS variables + Tailwind config)
- State: zustand (lightweight; primarily for filter UI state and cached results)
- Backend: None in V1 foundation (API client exists; it can call any configured base URL later)
- Data: mock curated data in code (typed) with an interface-compatible loading layer

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home discovery landing |
| /places | Places index (grid + search/filter shell) |
| /places/:slug | Place detail |
| /services | Services index (grid + search/filter shell) |
| /services/:slug | Service detail |
| /stay | Stay index (grid + search/filter shell) |
| /stay/:slug | Stay detail |
| /guides | Guides index |
| /guides/:slug | Guide detail |
| /community | Community resources |

## 4. API Definitions (Frontend Abstraction)
V1 implements a thin client that can be backed by:
- mock curated data loaders (default)
- HTTP calls to a future backend, using a configurable base URL

### 4.1 Core Types (TypeScript)
```ts
export type VerificationStatus = "unverified" | "verified" | "needs_review"

export type EntityType =
  | "venue"
  | "service"
  | "rental"
  | "guide"
  | "event"
  | "community-resource"

export type EntityCategory =
  | "bars"
  | "restaurants"
  | "cafes"
  | "beach-clubs"
  | "nightlife"
  | "electricians"
  | "plumbers"
  | "cleaners"
  | "removals"
  | "legal-admin"
  | "property-services"
  | "tech-support"

export type EntityImage = {
  url: string
  alt?: string
}

export type GeoLocation = {
  area?: string
  address?: string
  lat?: number
  lng?: number
}

export type ContactInfo = {
  phone?: string
  website?: string
  email?: string
  whatsapp?: string
  instagram?: string
  googleMapsUrl?: string
}

export type BaseEntity = {
  id: string
  type: EntityType
  slug: string
  name: string
  category: EntityCategory
  description?: string
  location?: GeoLocation
  contact?: ContactInfo
  images: EntityImage[]
  tags: string[]
  verification_status: VerificationStatus
  last_verified?: string
}

export type VenueEntity = BaseEntity & {
  type: "venue"
  priceBand?: "$" | "$$" | "$$$"
}

export type ServiceEntity = BaseEntity & {
  type: "service"
  serviceArea?: string
}

export type RentalEntity = BaseEntity & {
  type: "rental"
  bedrooms?: number
  sleeps?: number
}

export type GuideEntity = BaseEntity & {
  type: "guide"
  contentMarkdown: string
  readingTimeMinutes?: number
}

export type EventEntity = BaseEntity & {
  type: "event"
  startDate?: string
  endDate?: string
}

export type CommunityResourceEntity = BaseEntity & {
  type: "community-resource"
  resourceGroup?: string
}
```

### 4.2 API Client Surface (No Backend Assumptions)
```ts
export type ListQuery = {
  q?: string
  category?: string
  tags?: string[]
  limit?: number
  cursor?: string
}

export type ApiResult<T> = {
  data: T
  meta?: {
    cursor?: string
  }
}

export interface BenidormCoolApi {
  listPlaces(query?: ListQuery): Promise<ApiResult<VenueEntity[]>>
  getPlaceBySlug(slug: string): Promise<ApiResult<VenueEntity | null>>
  listServices(query?: ListQuery): Promise<ApiResult<ServiceEntity[]>>
  getServiceBySlug(slug: string): Promise<ApiResult<ServiceEntity | null>>
  listStays(query?: ListQuery): Promise<ApiResult<RentalEntity[]>>
  getStayBySlug(slug: string): Promise<ApiResult<RentalEntity | null>>
  listGuides(query?: ListQuery): Promise<ApiResult<GuideEntity[]>>
  getGuideBySlug(slug: string): Promise<ApiResult<GuideEntity | null>>
  listCommunityResources(query?: ListQuery): Promise<ApiResult<CommunityResourceEntity[]>>
}
```

## 5. Data Model (Conceptual)
Benidorm.Cool uses a flexible entity contract with shared fields and type-specific extensions. Content is curated-first and verification metadata is first-class.

```mermaid
erDiagram
  BASE_ENTITY {
    string id
    string type
    string slug
    string name
    string category
    string description
    string verification_status
    string last_verified
  }
  BASE_ENTITY ||--o{ ENTITY_IMAGE : "has"
  BASE_ENTITY ||--o| CONTACT_INFO : "has"
  BASE_ENTITY ||--o| GEO_LOCATION : "has"

  ENTITY_IMAGE {
    string url
    string alt
  }
  CONTACT_INFO {
    string phone
    string website
    string email
    string whatsapp
    string instagram
    string googleMapsUrl
  }
  GEO_LOCATION {
    string area
    string address
    float lat
    float lng
  }
```

## 6. Project Organization (Target)
The V1 foundation prioritizes reusable primitives and shallow routing.

- src/app: app shell, routes, layout, global providers
- src/pages: route-level pages (Home, section index, detail)
- src/components: reusable UI (cards, grids, nav, section headers, filter/search shell)
- src/entities: entity types, adapters, mock data, entity helpers
- src/services: API client abstraction, mock loaders, configuration
- src/styles: design tokens, global styles
