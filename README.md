# Job Tracker – DevSecOps Project

## Project Overview
Job Tracker is a web application that helps users manage their job applications in one place. This project demonstrates DevSecOps practices by combining application development, containerization, automated testing, and CI/CD.

## Features
- User registration and login
- JWT-based authentication
- Create, view, update, and delete job applications
- Track application status
- Record follow-up dates
- Upload CVs in PDF format
- Download uploaded CVs
- Track CV versions
- User-specific data access

## Technologies Used

**Application**
- React.js
- Node.js
- Express.js
- MongoDB
- JWT

**DevSecOps**
- Docker
- Docker Compose
- GitHub Actions
- Jest

## Project Structure
- `client/` – React frontend
- `server/` – Node.js and Express backend
- `.github/workflows/` – GitHub Actions workflows
- `docker-compose.yml` – Multi-container configuration

## Run Locally

### Requirements
- Node.js
- Docker Desktop
- Git

### Run with Docker

Clone the repository:

```bash
git clone https://github.com/Https-Asad/job-tracker.git
cd job-tracker
```

Start the application:

```bash
docker compose up --build -d
```

Open the application:

- Frontend: http://localhost:3000
- Backend health: http://localhost:5000/api/health

Stop containers:

```bash
docker compose down
```

## Run Backend Tests

```bash
cd server
npm install
npm test
```

## CI Pipeline

GitHub Actions automatically runs on pushes and pull requests targeting the `main` branch.

The workflow:
1. Checks out the repository.
2. Sets up Node.js.
3. Runs backend tests.
4. Builds the frontend.
5. Builds backend and frontend Docker images.

## Future Improvements
- Automated deployment
- Post-deployment health checks
- Automatic rollback on deployment failure
- Security vulnerability scanning

## Author
Asadullah Rind
