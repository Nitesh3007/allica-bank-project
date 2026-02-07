# Customer Management Application

## Overview

This is a simple full-stack Customer Management application built as a time-boxed engineering assignment.
The application allows users to create and view customer records consisting of:

* First Name
* Last Name
* Date of Birth

---

## Tech Stack

### Backend

* **Language:** Python
* **Framework:** FastAPI
* **ORM:** SQLAlchemy
* **Database:** SQLite (in-memory)
* **API Style:** REST

### Frontend

* **Framework:** React 19
* **Language:** TypeScript
* **Build Tool:** Vite

---

## Architecture Overview

```
customer-management-app/
├── backend/
│   ├── app/
│   │   ├── main.py        # FastAPI application entry point
│   │   ├── database.py    # Database configuration
│   │   ├── models.py      # SQLAlchemy models
│   │   ├── schemas.py     # Pydantic schemas
│   │   └── routes.py      # API routes
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/           # API abstraction layer
│   │   ├── components/    # React components
│   │   └── App.tsx
└── README.md
```

---

## Backend Design Decisions

### Why FastAPI?

* Built-in request validation using Pydantic
* Automatic Swagger/OpenAPI documentation
* High performance and async-ready
* Clean dependency injection model

### Why SQLite In-Memory Database?

The assignment suggested **H2 (in-memory)**, which is JVM-specific.
Since Python was the preferred backend language, **SQLite in-memory** was chosen as a lightweight embedded alternative that satisfies the same requirement.

### Important Technical Detail

SQLite in-memory databases are **connection-scoped**.
To ensure data persists across API requests, SQLAlchemy’s `StaticPool` is used so that the same database connection is reused.

This ensures:

* Tables are created once
* Data remains available while the server is running

---

## API Endpoints

### Create Customer

**POST** `/customers`

![Postman POST Request](./frontend/src/assets/PostRequest.png)

---

### Get All Customers

**GET** `/customers`

![Postman GET Request](./frontend/src/assets/GetRequest.png)

Swagger UI is available at:
```
http://localhost:8000/docs
```

---

## Frontend Overview

The frontend provides:

* A form to create customers
* A list view to display customers
* Type-safe API communication
* Basic validation and loading states

The frontend communicates with the backend using a dedicated API layer to keep UI components clean and maintainable.

![UI of Localhost](./frontend/src/assets/UI_localhost.png)

---

## How to Run the Application

### Prerequisites

* Node.js (v18+)
* Python (v3.10+)

---

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend runs at:

```
http://localhost:8000
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## Production Readiness Improvements

If this application were extended for production use, the following improvements would be implemented:

### Backend

* Replace in-memory database with PostgreSQL
* Add authentication and authorization
* Centralized error handling
* Pagination and filtering for APIs
* Structured logging and monitoring
* Unit and integration tests
* Dockerization
* CI/CD pipeline

### Frontend

* Client-side form validation
* Improved UI/UX
* Error boundaries
* Environment-based configuration
* End-to-end tests

---




