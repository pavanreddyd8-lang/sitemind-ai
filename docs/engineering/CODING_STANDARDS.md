# SiteMind AI Engineering Standards

Version: 1.0

---

# 1. Package Structure

Feature-first architecture.

Example

company/
controller/
service/
repository/
entity/
dto/
request/
response/
mapper/
validator/
exception/

Never create global controller/service/repository packages.

---

# 2. Entity Naming

Entities use singular names.

✅ Company
✅ Project
✅ Site

❌ Companies
❌ Projects

Table names

Snake case + plural

companies
projects
sites

---

# 3. Field Naming

Java

camelCase

companyName

companyEmail

createdAt

updatedAt

Database

snake_case

company_name

company_email

created_at

updated_at

Always use explicit @Column(name="...")

---

# 4. API Naming

Always RESTful.

POST    /api/v1/companies

GET     /api/v1/companies/{id}

PUT     /api/v1/companies/{id}

DELETE  /api/v1/companies/{id}

Never

/createCompany

/getCompany

/deleteCompany

---

# 5. DTO Naming

Request DTO

CreateCompanyRequest

UpdateCompanyRequest

Response DTO

CompanyResponse

CompanySummaryResponse

---

# 6. Repository

Repository interfaces extend JpaRepository.

Never write SQL if JPA query methods are sufficient.

Prefer

existsByCompanyEmail()

findByCompanyEmail()

---

# 7. Validation

Use Bean Validation first.

@NotBlank

@Email

@Pattern

Business validation belongs inside validators.

Never inside controllers.

---

# 8. Service Layer

Controller never talks to Repository.

Controller

↓

Service

↓

Validator

↓

Repository

---

# 9. Mapper

Use MapStruct.

Never manually map DTOs.

---

# 10. Exception Handling

Never throw RuntimeException.

Use BusinessException or custom exceptions.

GlobalExceptionHandler handles all exceptions.

---

# 11. Database

Flyway only.

Never use

ddl-auto=update

Every schema change requires migration.

---

# 12. Logging

Never use System.out.println()

Use SLF4J.

Example

log.info("Company created successfully : {}", companyId);

---

# 13. Git Commits

feat(company): create company module

fix(company): validate duplicate email

refactor(company): move validation to validator

docs: add architecture decision record

---

# 14. Branches

main

develop

feature/company

feature/project

feature/dashboard

---

# 15. Code Reviews

Every PR should check

Naming

Validation

Security

Exception handling

Logging

Performance

---

# Golden Rule

Readable code is more important than clever code.