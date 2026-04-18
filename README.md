# project-management-portal

A full-stack web application to manage group-based academic project submissions.
Students upload a single project per group, while guides can view, download, and monitor all submissions.

🚀 Tech Stack
Frontend: React, Axios, React Router
Backend: Node.js, Express.js
Database: MongoDB (Atlas)
Auth: JWT (JSON Web Tokens)
File Upload: Multer (local) / Cloudinary (recommended)
🎯 Features
🔐 Secure login (Student / Guide)
👥 Group-based project system
📤 Upload project (one per group)
📥 Guide dashboard (view & download all projects)
🧾 Role-based access control


🧱 Scalable backend (ready for cloud + Docker)


flowchart TD
    A[Guide Login] --> B[Backend Auth]
    B --> C[Fetch All Projects]
    C --> D[Populate Groups]
    D --> E[Populate Members]
    E --> F[Display Dashboard]
    F --> G[Download Project]
