# ADR-001: Database Version Control using Flyway

## Status

Accepted

## Date

05-Jul-2026

---

## Context

SiteMind AI will evolve continuously.

The database schema will change frequently as new modules are introduced:

- Company
- Project
- Site
- Labour
- Inventory
- AI
- Dashboard

Using Hibernate ddl-auto would make schema evolution difficult to track across different environments.

---

## Decision

Flyway is selected as the database migration tool.

Every schema change must be introduced through a versioned SQL migration.

Example:

V1__create_company_table.sql

V2__create_project_table.sql

V3__add_company_logo.sql

---

## Consequences

Advantages

- Version-controlled database
- Easy rollback strategy
- Production-safe
- Works across environments
- Industry standard

Disadvantages

- Slightly more initial effort
- Developers must create migration scripts

---

## Alternatives Considered

Hibernate ddl-auto

Rejected because:

- No schema history
- Unsafe in production
- Difficult collaboration

Liquibase

Rejected because:

- More verbose
- XML/YAML complexity
- Flyway is simpler for this project