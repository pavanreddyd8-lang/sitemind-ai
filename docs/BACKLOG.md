# SiteMind AI Product Backlog

## UI / UX

### Authentication

- [ ] Redesign Login page with premium Apple-inspired UI
- [ ] Add subtle animations
- [ ] Password visibility toggle
- [ ] Loading state on login button
- [ ] Dark mode support
- [ ] Responsive mobile layout

---

### Dashboard

- [ ] Refine spacing
- [ ] Better project cards
- [ ] Skeleton loaders
- [ ] Dashboard animations
- [ ] Theme switch

---

### Projects

- [ ] Better project timeline
- [ ] Card/List view toggle
- [ ] Search & filters

---

### General

- [ ] Design system documentation
- [ ] SVG logo
- [ ] Custom icons
- [ ] Accessibility improvements

---

## Technical Debt

- [ ] Improve GlobalExceptionHandler
- [ ] JWT Authentication
- [ ] Email Verification
- [ ] OTP Login
- [ ] Refresh Tokens
- [ ] Audit Logging

---

## AI Features

- [ ] AI Daily Briefing
- [ ] AI Delay Prediction
- [ ] Material Consumption Prediction
- [ ] Labour Productivity Analysis
- [ ] Voice Assistant

---

## Nice to Have

- [ ] PWA Support
- [ ] Offline Mode
- [ ] Push Notifications
- [ ] Multi-language Support
- 
- 
  <AuthFooter
  question="Don't have an account?"
  actionText="Create Company Account"
  onAction={...}
  />
- Technical Debt (P1)

Enhance ApiResponse with timestamp
Include request path
Add optional errorCode for frontend handling
P2 Technical Debt

Refactor AuthService to depend on CompanyService/UserService instead of repositories.
For the MVP

Let's keep IllegalArgumentException for now and add this refactor to BACKLOG.md as a P1 technical improvement.
Instead of hardcoding:

"http://localhost:5173"

I'd like to make it configurable.

For example, in application.yml:

app:
cors:
allowed-origins:
- http://localhost:5173

Then inject it into SecurityConfig using @ConfigurationProperties.📌 Backlog (P1):

Introduce AuthContext
Remove direct localStorage usage