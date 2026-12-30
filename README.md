# EduSphere – Smart Student Management System

A responsive student administration dashboard backed by a REST API built with **Node.js, Express.js and MySQL**. The interface supports creating, viewing, searching, filtering, editing and deleting student records. Dashboard statistics are calculated from the live database.

## Features
- Responsive admin dashboard with summary cards and department distribution.
- Student registration, listing, single-record retrieval, update and delete.
- Search by student name, student ID, email or department.
- Filter by status and department.
- CSV export of the currently displayed records.
- MySQL connection verification at server startup.
- Input validation, parameterised SQL queries and consistent JSON responses.
- Ready-to-import Postman collection.

## Requirements
- Node.js 18 or newer
- MySQL Server 8 (or compatible MySQL release)
- Postman (for API testing)

## Setup on Windows

1. **Create the database**
   - Start MySQL using MySQL Workbench or your MySQL service.
   - Open the `database/schema.sql` file in MySQL Workbench and execute it.
   - This creates `edusphere_db`, the `students` table and six sample records.

2. **Configure environment variables**
   - In the project root, copy `.env.example` and rename the copy to `.env`.
   - Update `DB_USER` and `DB_PASSWORD` to match your local MySQL account.
   - Keep `DB_HOST=localhost`, `DB_PORT=3306`, and `DB_NAME=edusphere_db` unless your setup differs.

3. **Install and run**
   ```bash
   npm install
   npm start
   ```
   You should see `MySQL database connected` and `EduSphere running at http://localhost:5000`.

4. **Open the dashboard**
   - Visit http://localhost:5000 in your browser.
   - Add, edit, search, filter and delete records from the dashboard.

## REST API reference
Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check server status |
| POST | `/api/students` | Register a student |
| GET | `/api/students` | Retrieve students |
| GET | `/api/students/:id` | Retrieve one student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |
| GET | `/api/students/stats` | Dashboard statistics |

### Query parameters
`GET /api/students?search=aarav&status=Active&department=Computer%20Science&page=1&limit=10`

All query parameters are optional. `search` matches name, student code, email and department. `status` accepts `Active`, `Inactive` or `Graduated`.

### Example request body
```json
{
  "student_code": "ES2026100",
  "full_name": "Nila Kumar",
  "email": "nila@example.com",
  "phone": "9876543210",
  "department": "Computer Science",
  "course": "B.E. Computer Science",
  "year_level": 2,
  "status": "Active"
}
```
Required fields: `student_code`, `full_name`, `email`, `department`, `course`, `year_level`.

## Postman testing
1. Open Postman and choose **Import**.
2. Select `postman/EduSphere.postman_collection.json`.
3. Start the server before sending requests.
4. Run **Health check**, **Create student**, **Get all students**, **Get student by ID**, **Update student**, **Dashboard statistics**, and **Delete student**.
5. Set the collection variable `studentId` to the ID returned by Create student before testing update and delete. The included default value `1` is only a sample.

## Project structure
```text
EduSphere-Student-Management/
├── database/schema.sql
├── postman/EduSphere.postman_collection.json
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── src/
│   ├── config/db.js
│   ├── middleware/errorHandler.js
│   ├── routes/students.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Troubleshooting
- **Access denied for user**: check `DB_USER` and `DB_PASSWORD` in `.env`.
- **ECONNREFUSED**: start MySQL and confirm the port in `.env`.
- **Unknown database**: execute `database/schema.sql` first.
- **Port 5000 already in use**: change `PORT` in `.env` and restart the server.
- **Duplicate entry**: student code and email must be unique.

## Security and scope
SQL statements use placeholders for user-provided query values. The project is an educational admin demo and does not include login/authentication or role-based access control. Add authentication and HTTPS before deploying it for real student data. Do not commit `.env` or real student personal information to GitHub.

## Author
Add your name, institution and project submission details here before publishing.
