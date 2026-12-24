# VEERA BLOG – Blog Platform with Comments

A full-stack blog platform that allows users to register, log in, create blog posts, edit and delete their posts, and interact through comments.

## 🌐 Live Demo

https://veera-blog.onrender.com

## 📌 Project Overview

VEERA BLOG is a web-based blogging application developed to provide users with a simple and interactive platform for sharing ideas, knowledge, and experiences.

Users can create accounts, publish blog posts, manage their content, and engage with other users through comments.

## ✨ Features

- User Registration and Login
- Secure User Authentication
- Create New Blog Posts
- Edit and Delete Blog Posts
- Add Comments to Blog Posts
- View All Published Blogs
- REST API Integration
- MongoDB Database Connectivity
- Responsive User Interface

## 🛠️ Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Tools**
- Visual Studio Code
- Git and GitHub
- Render

## 📂 Project Structure

```text
VEERA-BLOG/
│
├── frontend/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── middleware/
├── models/
├── routes/
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Lokiyadav59/VEERA-BLOG.git
```

### 2. Navigate to Project Folder

```bash
cd VEERA-BLOG
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string.

### 5. Start the Application

```bash
node server.js
```

### 6. Open in Browser

```text
http://localhost:5000
```

## 🔗 API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/posts` | Get blog posts |
| POST | `/api/posts` | Create blog post |
| DELETE | `/api/posts/:id` | Delete blog post |

*Additional routes may be available for editing posts and managing comments.*

## 🎯 Project Objective

The main objective of VEERA BLOG is to develop a full-stack web application that demonstrates practical knowledge of frontend development, backend programming, database integration, REST APIs, and user authentication.

## 🚀 Future Enhancements

- Like and Share Blog Posts
- Search and Filter Blogs
- User Profile Management
- Image Upload Support
- Admin Dashboard
- Improved Security Features

## 👨‍💻 Developer

**VEERA YADAV**

GitHub: https://github.com/Lokiyadav59

## 📄 License

This project is developed for educational and learning purposes.
