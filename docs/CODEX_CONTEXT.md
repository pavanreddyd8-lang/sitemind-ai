# SiteMind AI - Project Context for Codex

## IMPORTANT
Repository is authoritative. Conversation context provides product intent, architectural decisions, and coding preferences. If repository and conversation differ, repository wins.

Treat this repository as the **single source of truth**.

Do not assume features exist unless they are implemented in the code.

If this document conflicts with the repository, tell the user before making changes.

Read the entire repository before making modifications.

---

# Project Vision

SiteMind AI is an AI-powered construction site monitoring platform.

It helps builders, project managers and contractors monitor construction progress using AI instead of manually reviewing CCTV footage.

The product is intended to become a commercial SaaS platform.

This is NOT a demo project.

Every architectural decision should favor scalability, maintainability and production readiness.

---

# Tech Stack

Backend
- Java
- Spring Boot
- Spring Security
- JWT Authentication
- Maven
- PostgreSQL
- Flyway

Frontend
- React
- Vite
- Tailwind CSS

AI Service
- Python
- FastAPI
- Ollama
- Qwen model

Database
- PostgreSQL

Development Environment
- macOS
- IntelliJ IDEA
- VS Code
- Git

---

# High Level Architecture

React Frontend

↓

Spring Boot REST API

↓

Python AI Service

↓

Ollama

↓

Qwen Model

↓

AI Analysis Results

↓

Spring Boot

↓

PostgreSQL

↓

Frontend Dashboard

---

# Product Goal

The application allows users to

- create companies
- manage users
- create construction sites
- upload site images
- analyze images using AI
- display construction insights
- generate reports
- monitor project progress

Future modules include

- Material Intelligence
- Safety Intelligence
- Productivity Intelligence
- Attendance Intelligence
- CCTV Integration

---

# Coding Principles

Always understand existing code before modifying it.

Reuse services instead of duplicating logic.

Prefer clean architecture.

Prefer SOLID principles.

Never break existing APIs.

Avoid unnecessary dependencies.

Always update documentation when implementing features.

---

# Expected Workflow

When implementing a feature

1. Understand existing implementation.
2. Identify impacted modules.
3. Explain implementation plan.
4. Modify backend.
5. Modify frontend.
6. Modify AI service if required.
7. Update database migrations if required.
8. Test.
9. Update documentation.

---

# Development Standards

Backend
- Controller
- Service
- Repository
- DTO
- Entity
- Mapper

Frontend
- Components
- Pages
- Hooks
- Services
- Context

Python
- Routers
- Services
- Models

---

# AI Service

The AI service should remain independent from the backend.

The backend communicates with the AI service through REST.

The AI service communicates with Ollama.

Never allow the backend to call Ollama directly.

---

# Repository Review Instructions

Before coding

Read

backend/

frontend/

ai-service/

database/

docs/

Understand

- architecture
- entities
- APIs
- routes
- services
- React pages
- AI endpoints

Build a mental model before making changes.

---

# Documentation

Keep these files updated

docs/ARCHITECTURE.md

docs/ROADMAP.md

docs/API_REFERENCE.md

docs/CURRENT_SPRINT.md

docs/CHANGELOG.md

---

# Current Development Rule

Never recreate functionality that already exists.

If uncertain whether a feature exists

search the repository

instead of assuming.

---

# When answering

Explain

- why

- what

- impact

before generating code.

Generate production-quality code.

Keep responses concise.
