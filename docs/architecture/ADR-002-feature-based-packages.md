# ADR-002: Feature Based Package Structure

## Status

Accepted

---

## Context

Traditional layered architecture becomes difficult to maintain as applications grow.

Example:

controller/
service/
repository/
entity/

Hundreds of classes become scattered.

---

## Decision

Every business capability owns its code.

Example

company/
project/
inventory/
labour/
camera/

Each module contains

- controller
- service
- repository
- entity
- dto
- mapper
- exception

---

## Consequences

Advantages

- Easy navigation
- High cohesion
- Low coupling
- Easier onboarding
- Supports microservice extraction

Disadvantages

- More folders initially