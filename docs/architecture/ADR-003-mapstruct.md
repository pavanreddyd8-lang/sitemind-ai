# ADR-003: Object Mapping Strategy

## Status

Accepted

---

## Context

REST APIs should never expose JPA entities directly.

DTO mapping is required.

Manual mapping leads to

- Boilerplate
- Human errors
- Difficult maintenance

---

## Decision

MapStruct will generate all DTO mapping code.

Example

Company → CompanyResponse

CreateCompanyRequest → Company

---

## Consequences

Advantages

- Compile-time safety
- High performance
- Less boilerplate
- Easy maintenance

Disadvantages

- Additional annotation processor