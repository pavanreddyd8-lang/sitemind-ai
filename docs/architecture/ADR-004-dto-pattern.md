# ADR-004: DTO Pattern

## Status

Accepted

---

## Context

Entities represent persistence.

APIs represent contracts.

Mixing both creates security and maintenance issues.

---

## Decision

Every REST endpoint uses DTOs.

Request

↓

Service

↓

Entity

↓

Repository

↓

Entity

↓

Response DTO

---

## Consequences

Advantages

- Secure APIs
- Stable contracts
- Independent persistence layer
- Easier versioning

Disadvantages

- Additional DTO classes