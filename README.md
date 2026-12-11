# Personal Project Tracker

## Project Description

Personal Project Tracker is a web application designed to help users organize and manage personal projects in one place. Users can create projects, organize them by category and status, and manage project information.

The application is designed for students, developers, writers, game designers, and anyone who works on multiple personal projects.

## Features

- Create projects
- View projects
- Edit project information
- Delete projects
- Organize projects by category
- Track project status
- Search projects by name
- Filter projects by category
- Filter projects by status

## Technology Stack

### Frontend
- HTML
- CSS
- JavaScript

### Development Tools
- Git
- GitHub
- Docker
- GitHub Actions
- Visual Studio Code

### Containerization
- Docker
- Nginx

## Running the Application Locally

1. Clone the GitHub repository.
2. Open the project folder.
3. Open `frontend/index.html` in a web browser.

## Docker

The project uses Docker and Nginx Alpine to serve the frontend application.

Build the Docker image:

```bash
docker build -t personal-project-tracker .
```

Run the container:

```bash
docker run -d -p 8080:80 --name personal-project-tracker-container personal-project-tracker
```

Open `http://localhost:8080` in a browser.

## CI/CD

GitHub Actions is used to automate project validation. The CI workflow checks required project files and validates the HTML and JavaScript files. Automated tests are also included in the workflow.

## Git and GitHub Workflow

The project uses feature branches to organize development. Changes are committed with descriptive messages, pushed to GitHub, reviewed