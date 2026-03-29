# 📝 Notesly (Simple CRUD Notes App)

A full-stack Notes application where users can create, view, update, and delete notes. This project focuses on core CRUD operations without authentication.

---

## 🚀 Live Demo

* 🌐 Frontend: https://notesly-eight.vercel.app
* 🔗 Backend API: https://notesly-9lkr.onrender.com/api

---

## ⚙️ Tech Stack

### Frontend

* React.js
* Tailwind CSS
* Axios
* React Router
* React Hot Toast

### Backend

* Node.js
* Express.js
* MongoDB
* CORS
* Rate Limiting

---

## ✨ Features

* 📝 Create Notes
* 📖 View All Notes
* ✏️ Update Notes
* 🗑️ Delete Notes
* 📅 Formatted Date Display
* ⚡ Real-time UI updates (without refresh)
* 🔔 Toast Notifications

---

## ⚠️ Limitations

* ❌ No authentication (all users see same notes)
* ❌ No user-specific data separation
* ❌ No authorization or security layer

---

## 📁 Project Structure

```id="p9p9e7"
frontend/
 ├── src/
 │   ├── components/
 │   ├── pages/
 │   └── lib/

server/
 └── src/
     ├── config/
     ├── controllers/
     ├── db/
     ├── middleware/
     ├── models/
     ├── routes/
     └── server.js
```

---

## 🔌 API Endpoints

| Method | Endpoint       | Description    |
| ------ | -------------- | -------------- |
| GET    | /api/notes     | Get all notes  |
| GET    | /api/notes/:id | Get note by ID |
| POST   | /api/notes     | Create note    |
| PUT    | /api/notes/:id | Update note    |
| DELETE | /api/notes/:id | Delete note    |

---

## 🛠️ Installation & Setup

### 1️⃣ Clone the repository

```bash id="jfsqfl"
git clone https://github.com/your-username/notesly.git
cd notesly
```

---

### 2️⃣ Backend Setup

```bash id="ru0kzc"
cd server
npm install
```

Create `.env` file:

```id="cux7jj"
MONGO_URI=your_mongodb_connection_string
PORT=8000
```

Run backend:

```bash id="hf9b0m"
npm run dev
```

---

### 3️⃣ Frontend Setup

```bash id="d6zhtk"
cd frontend
npm install
npm run dev
```

---

## ⚠️ Challenges Faced

* CORS issues during deployment
* Rate limiting blocking valid requests
* Deployment differences between frontend and backend

---




## 💡 Author

Developed by **Siddharth Maurya**

---
