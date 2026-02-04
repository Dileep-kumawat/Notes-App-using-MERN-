# 📝 MERN Notes App

A full-stack Notes application built using the **MERN stack** (MongoDB, Express, React, Node.js).  
Users can create, view, update, and delete notes with data persisted in a MongoDB database.

🔗 **Live Demo:** https://mern-01-note-app.onrender.com/  
📦 **Source Code:** https://github.com/Dileep-kumawat/Notes-App-using-MERN-.git

---

## 🚀 Features

- Create new notes
- Edit existing notes
- Delete notes
- View all saved notes
- RESTful API with proper routes
- Full frontend–backend integration
- Deployed on Render

---

## 🛠️ Tech Stack

### Frontend
- React
- Axios
- CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Deployment
- Render (Frontend + Backend)

---

## 📂 Project Structure

```

Notes-App-using-MERN-
│
├── backend/
│   ├── models/
│   ├── config/
│   └── server.js
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md

````

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/Dileep-kumawat/Notes-App-using-MERN-.git
cd Notes-App-using-MERN-
````

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend server:

```bash
npm start
```

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm start
```

The app will run on:

```
http://localhost:3000
```

---

## 🔌 API Endpoints

| Method | Endpoint       | Description       |
| ------ | -------------- | ----------------- |
| GET    | /api/notes     | Fetch all notes   |
| POST   | /api/notes     | Create a new note |
| PUT    | /api/notes/:id | Update a note     |
| DELETE | /api/notes/:id | Delete a note     |

---

## 📸 Screenshots

![The Preview Image](./preview.png)
---

## 🧠 What I Learned

* Building a full CRUD application using MERN
* Connecting frontend and backend with REST APIs
* Managing MongoDB data using Mongoose
* Environment variable management
* Deploying a full-stack app on Render

---

## 👨‍💻 Author

Made with ❤️ by **Dileep kumawat** - Full-Stack Developer (MERN).
- GitHub: [https://github.com/Dileep-kumawat](https://github.com/Dileep-kumawat)
- 📧 [dileepkumawat525@gmail.com](mailto:dileepkumawat525@gmail.com)
- 🔗 [LinkedIn](https://www.linkedin.com/in/dileep-kumawat/)

---

## 📜 License

MIT © 2026

---