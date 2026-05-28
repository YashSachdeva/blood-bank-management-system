# Contributing to Blood Bank Management System

Thank you for helping improve this project. This guide explains how to set up the app, make changes safely, and submit clean pull requests.

## Project Links

Production frontend:

```text
https://frontend-lake-one-eje86qfjix.vercel.app
```

Production auth page:

```text
https://frontend-lake-one-eje86qfjix.vercel.app/auth
```

Production backend API:

```text
https://backend-rose-beta-52.vercel.app
```

Production health check:

```text
https://backend-rose-beta-52.vercel.app/api/health
```

Production API documentation:

```text
https://backend-rose-beta-52.vercel.app/api/doc
```

Vercel project dashboards:

```text
Frontend: https://vercel.com/yashsachdevas-projects/frontend
Backend:  https://vercel.com/yashsachdevas-projects/backend
```

GitHub repository:

```text
Add repository URL after the GitHub remote is configured.
```

## Code of Conduct

Be respectful, practical, and constructive. Keep discussions focused on improving the project and helping people collaborate well.

## How to Contribute

You can contribute by:

- Fixing bugs
- Improving UI and accessibility
- Adding tests
- Improving documentation
- Refactoring existing code without changing behavior
- Adding backend validation and safer error handling
- Improving API documentation
- Enhancing donor, hospital, blood lab, or admin workflows

## Local Setup

1. Fork and clone the repository:

```bash
git clone <your-fork-url>
cd blood-bank-management-system-main
```

2. Install backend dependencies:

```bash
cd backend
npm install
```

3. Install frontend dependencies:

```bash
cd ../frontend
npm install
```

4. Create `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/blood-bank-management-system
JWT_SECRET=replace_this_with_a_strong_secret
```

5. Optional frontend environment:

```env
VITE_API_URL=http://localhost:5000
VITE_WEBSITE_NAME=Blood Bank Management System
```

6. Run the backend:

```bash
cd backend
npm start
```

7. Run the frontend:

```bash
cd frontend
npm run dev
```

## Branch Naming

Use short, descriptive branch names:

```text
feature/add-donor-filter
fix/hospital-request-status
docs/update-readme
refactor/auth-middleware
```

## Commit Guidelines

Write clear commits that describe the change:

```text
fix: correct hospital donor contact route
feat: add blood stock filter controls
docs: improve local setup instructions
refactor: simplify facility approval logic
```

Prefer small commits that are easy to review.

## Pull Request Checklist

Before opening a pull request:

- Run `npm run lint` in `frontend` when changing frontend code.
- Run the backend locally when changing API code.
- Test the role affected by your change.
- Update documentation if setup, routes, scripts, or behavior changed.
- Do not commit `.env`, `node_modules`, logs, database dumps, or generated build output.
- Keep the pull request focused on one issue or feature.

## Frontend Guidelines

- Follow the existing React and Vite structure.
- Keep pages inside `frontend/src/pages`.
- Keep shared layout and UI pieces inside `frontend/src/components`.
- Use role-based route behavior consistently with `ProtectedRoute` and `DashboardLayout`.
- Prefer clear loading, empty, success, and error states for dashboard pages.
- Keep API URLs consistent. If adding new requests, prefer the existing project pattern and document any required proxy behavior.

## Backend Guidelines

- Add routes in `backend/routes`.
- Put business logic in `backend/controllers`.
- Put Mongoose schemas in `backend/models`.
- Use middleware for authentication and role checks.
- Validate incoming request data before saving it.
- Return useful status codes and JSON messages.
- Do not expose passwords, secrets, tokens, or internal stack traces in API responses.

## Environment and Secrets

Never commit secrets. Keep these values local:

- `MONGO_URI`
- `JWT_SECRET`
- API keys
- Production URLs
- Admin credentials

If a secret is accidentally committed, rotate it immediately.

## Testing Suggestions

The project does not currently include a full automated test suite. Until tests are added, manually verify the workflow you changed:

- Register and log in as the relevant role
- Check protected dashboard access
- Confirm API requests succeed and fail correctly
- Verify database records are created or updated as expected
- Check the browser console and backend terminal for errors

Good future contributions include unit tests for controllers, integration tests for API routes, and frontend tests for role dashboards.

## API Documentation

Backend API documentation is available at:

```text
http://localhost:5000/api/doc
```

The deployed API documentation is available at:

```text
https://backend-rose-beta-52.vercel.app/api/doc
```

If you add or change an endpoint, update the OpenAPI documentation in `backend/openapi`.

## Docker Changes

If your change affects Docker behavior, test:

```bash
docker compose up --build
```

Confirm these services still start:

- Frontend on `http://localhost`
- Backend on `http://localhost:3000`
- MongoDB on `localhost:27017`

## Deployment Changes

If your change affects deployment, update `README.md` and verify the affected service settings:

- Frontend root directory: `frontend`
- Frontend build command: `npm run build`
- Frontend output directory: `dist`
- Backend root directory: `backend`
- Backend build command: `npm install`
- Backend start command: `node server.js`

Confirm any new environment variables are documented and that no secrets are committed.

Current Vercel production URLs:

```text
Frontend: https://frontend-lake-one-eje86qfjix.vercel.app
Backend:  https://backend-rose-beta-52.vercel.app
```

## Reporting Bugs

When reporting a bug, include:

- What you expected to happen
- What actually happened
- Steps to reproduce
- Screenshots if it is UI related
- Terminal or browser console errors
- Your operating system and Node.js version

## Requesting Features

For feature requests, describe:

- The user role affected
- The problem being solved
- The proposed behavior
- Any API, database, or UI changes you expect

## License

By contributing, you agree that your contributions will be licensed under the project license.
