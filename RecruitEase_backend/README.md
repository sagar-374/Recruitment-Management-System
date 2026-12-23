# RecruitEase | Job Portal

**RecruitEase** is a full-stack Job Portal application designed to connect job seekers with potential employers. It provides a platform to explore job opportunities and manage recruitment-related information.

## 🚀 Project Overview

RecruitEase aims to simplify the recruitment process by providing an easy-to-use interface for job seekers and employers.

## 🛠️ Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap
- Vite

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- RESTful APIs

### Database
- MySQL

### Development Tools
- Eclipse IDE / Spring Tool Suite
- Visual Studio Code
- Postman
- Git & GitHub
- Maven

## ✨ Key Features

- User-friendly job portal interface.
- Browse available job opportunities.
- View job details, company names, and locations.
- Display job descriptions.
- REST API integration between frontend and backend.
- MySQL database connectivity.
- Responsive frontend design.

## 📂 Project Structure

```text
RecruitEase-Job-Portal/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── assets/
│   │   └── App.jsx
│   ├── package.json
│   └── index.html
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   └── pom.xml
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/sagar-374/RecruitEase-Job-Portal.git
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

### 3. Backend Setup

- Open the backend project in Eclipse or Spring Tool Suite.
- Configure your MySQL database.
- Update database credentials in `application.properties`.
- Run the Spring Boot application.

### 4. Database Configuration

Update `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/recruitease_db
spring.datasource.username=root
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

## 🔗 Application URLs

| Component | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8081 |
| Database | MySQL |

## 🎯 Project Objective

The main objective of RecruitEase is to develop a modern, user-friendly job portal that simplifies job searching and recruitment management through full-stack web development technologies.

## 👨‍💻 Developer

**Sagar Kate**

- GitHub: [sagar-374](https://github.com/sagar-374)
- LinkedIn: [Sagar Kate](https://www.linkedin.com/in/sagar-kate-sk007/)

## 📄 License

This project is developed for educational and learning purposes.
