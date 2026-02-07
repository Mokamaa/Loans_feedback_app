# Loan Collections Feedback App

A lightweight, audit-safe feedback application for loan collections teams.

This app allows users to capture **full loan details at creation**, while strictly enforcing that **only the Cause of Arrears and Remedy fields can be updated afterward**.

Built for clarity, data integrity, and compliance.

---

## Key Features

* Create a complete loan feedback record in one go
* After creation, only **Cause of Arrears** and **Remedy** are editable
* All other fields are permanently read-only
* Automatic audit trail for every update
* PostgreSQL database with triggers enforcing business rules
* Fully containerized with Docker

---

## Tech Stack

* Backend: Node.js (Express)
* Database: PostgreSQL
* Frontend: HTML, CSS, Vanilla JavaScript
* Deployment: Docker & Docker Compose

---

## Business Rules (Enforced at All Levels)

* Full row editable **only on creation**
* After save, updates are restricted to:

  * Cause of Arrears
  * Remedy
* Database trigger blocks all other updates
* Every change is logged with old value, new value, user, and timestamp

---

## Project Structure

```
loan-feedback-app/
├── server.js
├── db.js
├── package.json
├── Dockerfile
├── docker-compose.yml
├── .env
├── sql/
│   └── init.sql
└── public/
    ├── index.html
    ├── edit.html
    ├── app.js
    └── style.css
```

---

## Getting Started

### Prerequisites

* Docker Desktop

### Run the App

```bash
docker compose up --build
```

### Open in Browser

```
http://localhost:3000
```

---

## Use Cases

* Loan collections follow-ups
* PAR / NPL monitoring
* Audit and compliance tracking
* Relationship Manager visibility (read-only)



MIT License

