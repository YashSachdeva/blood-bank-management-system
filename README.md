# Blood Bank Management System

A full-stack Blood Bank Management System for connecting donors, hospitals, blood labs, and administrators in one workflow. The app helps manage donor registrations, facility approvals, blood inventory, donation camps, and hospital blood requests through role-based dashboards.

## Live Demo

Frontend app:

```text
https://frontend-lake-one-eje86qfjix.vercel.app
```

Registration and login page:

```text
https://frontend-lake-one-eje86qfjix.vercel.app/auth
```

Backend API:

```text
https://backend-rose-beta-52.vercel.app
```

Backend health check:

```text
https://backend-rose-beta-52.vercel.app/api/health
```

Backend API documentation:

```text
https://backend-rose-beta-52.vercel.app/api/doc
```

Vercel projects:

```text
Frontend: https://vercel.com/yashsachdevas-projects/frontend
Backend:  https://vercel.com/yashsachdevas-projects/backend
```

## Features

- Donor registration, login, profile management, camp discovery, and donation history
- Hospital dashboard for blood stock visibility, donor directory access, and blood request tracking
- Blood lab dashboard for inventory management, donation camp management, donor search, recent donations, and hospital request approvals
- Admin dashboard for facility verification, donor listings, facility listings, and system-level statistics
- JWT-based authentication with protected role dashboards
- MongoDB data models for users, facilities, donors, camps, blood stock, and requests
- Swagger API documentation available from the backend
- Docker Compose setup for frontend, backend, and MongoDB

## Tech Stack

**Frontend**

- React 19
- Vite
- React Router
- Tailwind CSS
- Axios
- Framer Motion
- Lucide React

**Backend**

- Node.js
- Express 5
- MongoDB and Mongoose
- JSON Web Tokens
- Bcrypt
- Swagger UI

**DevOps**

- Docker
- Docker Compose
- Nginx for the production frontend container

## Project Structure

```text
.
+-- backend
|   +-- config
|   +-- controllers
|   +-- middlewares
|   +-- models
|   +-- openapi
|   +-- routes
|   +-- seedAdmin.js
|   +-- server.js
+-- frontend
|   +-- public
|   +-- src
|   |   +-- components
|   |   +-- pages
|   |   +-- utils
|   +-- vite.config.js
+-- docker-compose.yml
+-- CONTRIBUTING.md
+-- LICENSE
+-- README.md
```

## Getting Started

### Prerequisites

Install these before running the project locally:

- Node.js 18 or newer
- npm
- MongoDB running locally, or a MongoDB Atlas connection string
- Docker and Docker Compose, optional

### 1. Clone the Repository

```bash
git clone [<repository-url>](https://github.com/YashSachdeva/blood-bank-management-system)
cd blood-bank-management-system-main
```

### 2. Configure Environment Variables

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/blood-bank-management-system
JWT_SECRET=replace_this_with_a_strong_secret
```

Create `frontend/.env` if you want the frontend to call the backend directly:

```env
VITE_API_URL=http://localhost:5000
VITE_WEBSITE_NAME=Blood Bank Management System
```

Some frontend pages use relative `/api/...` requests, so a proxy or same-origin deployment may be needed for those routes in production.

### 3. Install Dependencies

Backend:

```bash
cd backend
npm install
```

Frontend:

```bash
cd ../frontend
npm install
```

### 4. Run the App Locally

Start MongoDB first, then run the backend:

```bash
cd backend
npm start
```

The backend runs on:

```text
http://localhost:5000
```

In a second terminal, run the frontend:

```bash
cd frontend
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

## Docker Setup

You can run the complete stack with Docker Compose:

```bash
docker compose up --build
```

Services:

- Frontend: `http://localhost`
- Backend: `http://localhost:3000`
- MongoDB: `mongodb://localhost:27017`

The backend container maps internal port `5000` to host port `3000`.

## Deployment

This project can be deployed as three services:

- Frontend: Vite React app
- Backend: Node.js Express API
- Database: MongoDB Atlas or a managed MongoDB service

### Recommended Hosting Setup

Use this setup for a simple production deployment:

- Frontend on Vercel, Netlify, or any static hosting platform
- Backend on Render, Railway, Fly.io, or any Node.js hosting platform
- Database on MongoDB Atlas

### Backend Deployment Settings

Use these settings when deploying the backend:

```text
Root directory: backend
Build command: npm install
Start command: node server.js
```

Required environment variables:

```env
MONGO_URI=your_production_mongodb_connection_string
JWT_SECRET=your_strong_production_secret
PORT=5000
```

After deployment, the API documentation should be available at:

```text
https://your-backend-domain/api/doc
```

### Frontend Deployment Settings

Use these settings when deploying the frontend:

```text
Root directory: frontend
Build command: npm run build
Output directory: dist
```

Required environment variables:

```env
VITE_API_URL=https://your-backend-domain
VITE_WEBSITE_NAME=Blood Bank Management System
```

Current Vercel frontend URL:

```text
https://frontend-lake-one-eje86qfjix.vercel.app
```

Current Vercel backend URL:

```text
https://backend-rose-beta-52.vercel.app
```

Current production API health check:

```text
https://backend-rose-beta-52.vercel.app/api/health
```

### Backend on Vercel

The backend includes a Vercel serverless entrypoint at `backend/api/index.js` and a `backend/vercel.json` rewrite file. Deploy the backend from the `backend` directory as a separate Vercel project and set:

```env
MONGO_URI=your_production_mongodb_connection_string
JWT_SECRET=your_strong_production_secret
FRONTEND_URL=https://frontend-lake-one-eje86qfjix.vercel.app
CORS_ORIGINS=https://frontend-lake-one-eje86qfjix.vercel.app
```

After the backend is deployed, set this frontend environment variable in Vercel and redeploy the frontend:

```env
VITE_API_URL=https://backend-rose-beta-52.vercel.app
```

### Production Checklist

- Use MongoDB Atlas or another production-ready MongoDB instance.
- Set a strong `JWT_SECRET`.
- Update backend CORS origins to include the production frontend URL.
- Make sure frontend API requests point to the deployed backend.
- Do not deploy seed admin credentials as production credentials.
- Confirm protected routes work for donor, hospital, blood lab, and admin users.

## Admin Seed

The backend includes a seed script at `backend/seedAdmin.js` for creating a local admin account.

```bash
cd backend
node seedAdmin.js
```

After using the seeded credentials for local development, change them before using this project in any shared or deployed environment.

## API Documentation

Swagger documentation is served by the backend at:

```text
http://localhost:5000/api/doc
```

Production API documentation is available at:

```text
https://backend-rose-beta-52.vercel.app/api/doc
```

Main API groups:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`
- `/api/donor`
- `/api/facility`
- `/api/admin`
- `/api/blood-lab`
- `/api/hospital`

## Available Scripts

Backend:

```bash
npm start
```

Starts the Express server with Nodemon.

Frontend:

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## User Roles

**Donor**

- Manage profile
- View available blood camps
- Track donation history

**Hospital**

- Request blood from labs
- View blood request history
- Check available inventory
- Browse donor directory

**Blood Lab**

- Add and remove blood stock
- Create and manage donation camps
- Review hospital blood requests
- Search donors and mark donations

**Admin**

- Approve or reject registered facilities
- View donors and facilities
- Monitor system statistics

## Development Notes

- Keep `JWT_SECRET` private and strong.
- Do not commit `.env` files.
- Facility accounts may need admin approval before full access.
- The backend CORS configuration currently allows `http://localhost:5173` and `http://localhost:5174`.
- API calls are split between `VITE_API_URL` based requests and relative `/api` requests; align this before production deployment.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Repository

Git remote is not configured in this local workspace yet. After pushing the project to GitHub, add the repository URL here:

```text
GitHub: add repository URL after first push
```

Production links:

```text
Frontend:      https://frontend-lake-one-eje86qfjix.vercel.app
Auth page:     https://frontend-lake-one-eje86qfjix.vercel.app/auth
Backend API:   https://backend-rose-beta-52.vercel.app
Health check:  https://backend-rose-beta-52.vercel.app/api/health
API docs:      https://backend-rose-beta-52.vercel.app/api/doc
Vercel front:  https://vercel.com/yashsachdevas-projects/frontend
Vercel back:   https://vercel.com/yashsachdevas-projects/backend
```

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
