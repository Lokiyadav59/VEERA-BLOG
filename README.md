🚀 VEERA BLOG

A Modern Full-Stack Blogging Platform

Created by VEERA YADAV

VEERA BLOG is a full-stack blogging platform where users can register, log in, publish blogs, explore stories, comment on posts, and manage their own content.

✨ Features

- User Registration and Login
- Secure Password Hashing
- JWT Authentication
- Create and Publish Blogs
- Blog Categories
- Explore Published Blogs
- Comment on Blog Posts
- Delete Your Own Blogs
- MongoDB Database Integration
- Responsive User Interface

🛠️ Technologies Used

Frontend

- HTML5
- CSS3
- JavaScript

Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens
- bcryptjs

📁 Project Structure

VEERA-BLOG/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md

⚙️ Installation

1. Clone this repository.
2. Open the backend folder.
3. Install dependencies:

npm install

4. Create a ".env" file inside the backend folder:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

5. Start the backend:

node server.js

6. Open "frontend/index.html" using Live Server.

🔐 Security

- Passwords are hashed using bcryptjs.
- Authentication uses JWT.
- Environment variables are stored separately.
- ".env" and "node_modules" are excluded from Git.

👨‍💻 Developer

VEERA YADAV

Project: VEERA BLOG

A Full-Stack Blogging Platform.

---

⭐ Thank you for visiting VEERA BLOG!
