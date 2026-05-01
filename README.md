# Second Brain App 🧠

A full-stack **Second Brain Application** that allows users to save, organize, and manage useful content links (YouTube, Twitter/X, LinkedIn) in one place.

Users can:

* Sign up / Sign in securely
* Save content links
* View saved content in a dashboard
* Delete saved content
* Generate shareable brain links (Backend completed)

Frontend share feature UI is planned for future implementation.

---

## 🚀 Features

### Authentication

* User Signup
* User Signin
* Password hashing using entity["software","bcryptjs","JavaScript password hashing library"]
* JWT Authentication using entity["software","JWT","Authentication standard"]
* Protected routes

### Content Management

* Add content links
* Store YouTube videos
* Store Twitter/X posts
* Store LinkedIn posts
* Fetch all saved content
* Delete content

### Share Brain (Backend Completed)

* Generate unique share link
* Public route to access shared brain

Example:

```bash
/api/v1/brain/share
/api/v1/brain/:shareLink
```

Frontend integration for this feature is pending.

---

## 🛠 Tech Stack

### Frontend

* entity["software","React","JavaScript library"]
* entity["software","TypeScript","Programming language"]
* Tailwind CSS
* Axios
* React Router DOM

### Backend

* entity["software","Node.js","JavaScript runtime"]
* entity["software","Express","Web framework"]
* entity["software","MongoDB","Database platform"]
* entity["software","Mongoose","MongoDB ODM"]
* entity["software","JWT","Authentication standard"]
* entity["software","Zod","TypeScript-first schema validation library"]
* entity["software","bcryptjs","JavaScript password hashing library"]

---

## 📂 Project Structure

```bash
second-brain/
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── hooks/
│
├── backend/
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── db.ts
│   │   └── index.ts
│
└── README.md
```

---

## API Endpoints

### Auth Routes

```bash
POST /api/v1/signup
POST /api/v1/signin
```

### Content Routes

```bash
POST /api/v1/content
GET /api/v1/content
DELETE /api/v1/content/:id
```

### Brain Share Routes

```bash
POST /api/v1/brain/share
GET /api/v1/brain/:shareLink
```

---

## Installation & Setup

### Clone Repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```env
MONGO_URL=your_mongodb_url
JWT_SECRET=your_secret_key
PORT=3000
```

Run backend:

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## Future Improvements

* Frontend integration for share brain
* Search functionality
* Tag-based filtering
* Edit content feature
* Better state management
* Deploy frontend and backend

---

## What I Learned

While building this project, I learned:

* Backend authentication flow
* JWT authorization
* MongoDB relationships
* Building REST APIs
* Full-stack integration
* Handling frontend/backend communication
* Debugging real-world issues

---
