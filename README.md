# JobSync UI

Frontend for **JobSync**, a full-stack job board platform with a LinkedIn-style permission system. Any user can create a company and post jobs, with ownership-based access control and no admin role.

> 🚧 Work in progress. The frontend is in early development.

**Backend repo:** [Jobsync-Backend](https://github.com/anjumhere/Jobsync-Backend)
**Production API:** https://jobsyc.bonto.run/api/v1/

## Tech Stack

| Layer | Technology |
| --- | --- |
| Library | React |
| Build tool | Vite |
| Styling | Tailwind CSS |
| Routing | React Router |

## What's Done So Far

- [x] Project setup with React, Vite and Tailwind CSS
- [x] Responsive-ready Navbar with logo, navigation links and Login / Signup buttons
- [x] Client-side routing with React Router (no page reloads)
- [x] Page components created for the main screens
- [x] 404 (Not Found) route

## Pages and Routes

| Route | Page | Status |
| --- | --- | --- |
| `/` | Home | Placeholder |
| `/jobs` | Jobs | Placeholder |
| `/companies` | Companies | Placeholder |
| `/login` | Login | Placeholder |
| `/register` | Register | Placeholder |
| `*` | Not Found | Done |

## Getting Started

```bash
# Clone the repository
git clone https://github.com/anjumhere/JobSync_Ui.git
cd JobSync_Ui

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app runs at `http://localhost:5173` by default.

## Project Structure

```
src/
├── components/
│   └── Navbar.jsx
├── pages/
│   ├── Home.jsx
│   ├── Jobs.jsx
│   ├── Companies.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   └── NotFound.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Roadmap

- [ ] Connect to the backend API with axios (cookies enabled)
- [ ] Login and Register forms with avatar, cover and resume upload
- [ ] Auth state and an auth-aware Navbar (avatar and logout when logged in)
- [ ] Jobs list with search, filters (job type, location, salary) and pagination
- [ ] Job detail page with Apply and Save actions
- [ ] Company list and company profile pages
- [ ] Protected routes for logged-in pages
- [ ] User profile, saved jobs and my applications
- [ ] Owner dashboard: manage companies, jobs and review applicants
- [ ] Mobile menu and sticky Navbar

## Author

**Anjum**
GitHub: [@anjumhere](https://github.com/anjumhere)
