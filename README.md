# 📝 Notes Application - Full Stack Challenge

This is a single-page web application (SPA) that allows users to register, log in, and manage their personal notes. Users can create, edit, delete, archive, and unarchive notes through a clean and user-friendly interface.

---

## 🚀 Tech Stack & Versions

This project is built with a modern JavaScript stack and fully dockerized for ease of development and deployment. The main technologies used are:

| Category         | Technology      | Version    |
|------------------|------------------|------------|
| Containerization | Docker Engine    | 20.10.x    |
|                  | Docker Compose   | v2.x       |
| Backend          | Node.js          | 20.11.0    |
|                  | Express.js       | 4.18.2     |
|                  | PostgreSQL       | 15         |
|                  | Sequelize        | 6.35.2     |
|                  | JWT              | 9.0.2      |
| Frontend         | React            | 18.2.0     |
|                  | Vite             | 5.0.8      |
|                  | Tailwind CSS     | 3.4.1      |
| Dev Tools        | npm              | 10.2.4     |

---

## 📦 Requirements

Before running the application, make sure the following tools are installed on your system:

- [Docker](https://www.docker.com/) and Docker Compose
- [Git](https://git-scm.com/)

---

## 🛠️ Running the Application

You can start the application with a single command that handles everything: builds images, creates containers, and links services.

### 1. Clone the repository

```bash
git clone https://github.com/hirelens-challenges/MolinaDiaz-28f1d7.git
cd your-repository
```

### 2. Make the script executable (only once)

```bash
chmod +x run.sh
```

### 3. Run the application
```bash
./run.sh
```
## 🚀 Script Description

This script:

- Checks if Docker is running.
- Stops any previously running instance of the app.
- Creates the `.env` file needed for the backend.
- Builds and starts the frontend, backend, and database services.
- Shows unified logs from all services.

---

## 🌐 Application Access

Once started, the application will be available at:

- **Frontend**: [http://localhost:5173](http://localhost:5173)  
- **Backend API**: [http://localhost:3000](http://localhost:3000)

---

## 👤 Default Credentials

You can log in with the following credentials:

- **Email**: `admin@example.com`  
- **Password**: `admin123`

---

## 🌐 API Endpoints

The backend exposes the following REST endpoints for note management:s:

### 🔐 Auth Routes

| Method | Route       | Description                 | Protected |
| ------ | ----------- | --------------------------- | --------- |
| POST   | `/register` | Register a new user         | ❌ No      |
| POST   | `/login`    | Log in and receive token    | ❌ No      |
| POST   | `/logout`   | Log out current user        | ✅ Yes     |
| GET    | `/profile`  | Get current user's profile  | ✅ Yes     |
| GET    | `/verify`   | Verify authentication token | ❌ No      |

### 📝 Notes API

| Method | Route                 | Description                      | Protected |
| ------ | --------------------- | -------------------------------- | --------- |
| POST   | `/api/notes`          | Create a new note                | ✅ Yes     |
| GET    | `/api/notes`          | Get all active notes             | ❌ No      |
| GET    | `/api/notes/user/all` | Get user-specific filtered notes | ✅ Yes     |
| GET    | `/api/notes/:id`      | Get a specific note by ID        | ✅ Yes     |
| PUT    | `/api/notes/:id`      | Update an existing note          | ✅ Yes     |
| DELETE | `/api/notes/:id`      | Delete a note                    | ✅ Yes     |

### 🗂️ Categories API

| Method | Route                 | Description           | Protected |
| ------ | --------------------- | --------------------- | --------- |
| POST   | `/api/categories`     | Create a new category | ✅ Yes     |
| GET    | `/api/categories`     | Get all categories    | ❌ No      |
| GET    | `/api/categories/:id` | Get category by ID    | ✅ Yes     |
| PUT    | `/api/categories/:id` | Update category       | ✅ Yes     |
| DELETE | `/api/categories/:id` | Delete category       | ✅ Yes     |

### 👥 Users API

| Method | Route            | Description     | Protected |
| ------ | ---------------- | --------------- | --------- |
| GET    | `/api/users`     | Get all users   | ❌ No      |
| GET    | `/api/users/:id` | Get user by ID  | ✅ Yes     |
| POST   | `/api/users`     | Create new user | ✅ Yes     |
| PUT    | `/api/users/:id` | Update user     | ✅ Yes     |
| DELETE | `/api/users/:id` | Delete user     | ✅ Yes     |
