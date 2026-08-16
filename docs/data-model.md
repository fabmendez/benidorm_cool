# Data Model

Benidorm.Cool uses a shared curated entity contract for public directory content.

## Shared Fields

- `id`
- `type`
- `slug`
- `name`
- `category`
- `description`
- `location`
- `contact`
- `images`
- `tags`
- `verification_status`
- `last_verified`

## Entity Types

- `venue` - places
- `service` - local service providers
- `rental` - stay listings
- `guide` - editorial guidance
- `event` - reserved optional type
- `community-resource` - lightweight local resources

## Current Data Source

Sprint 003 remains mock-first. Mock entities live in `src/entities/mock` and are accessed through `src/services/api`.

## Future Integration Boundary

WordPress may become the public directory/CMS layer, and PostgreSQL may support structured data later. Those systems are external to this frontend repo and are not required for current development.
