---

# CRUD API - Item Management System

A full-stack MERN application demonstrating Complete CRUD (Create, Read, Update, Delete) operations with RESTful API architecture.

---

## 📋 Table of Contents

* [Features](#features)
* [Technologies Used](#technologies-used)
* [Project Structure](#project-structure)
* [Prerequisites](#prerequisites)
* [Installation & Setup](#installation--setup)
* [API Endpoints](#api-endpoints)
* [Functionalities Explained](#functionalities-explained)
* [Screenshots](#screenshots)
* [Troubleshooting](#troubleshooting)
* [Learning Resources](#learning-resources)
* [Concepts Covered](#concepts-covered)
* [Future Enhancements](#future-enhancements)
* [License](#license)
* [Author](#author)
* [Quick Start Commands](#quick-start-commands)

---

## ✨ Features

### **Backend Features**

* RESTful API architecture
* Complete CRUD operations
* MongoDB database integration
* Express.js server with proper routing
* MVC (Model-View-Controller) pattern
* Data validation with Mongoose
* Error handling middleware
* CORS enabled for frontend communication

### **Frontend Features**

* React-based user interface
* Create new items with form validation
* Display all items in a grid layout
* Edit existing items inline
* Delete items with confirmation
* Real-time updates without page refresh
* Responsive design for all devices
* Loading states and error handling

---

## 🛠 Technologies Used

### **Backend**

* Node.js
* Express.js
* MongoDB
* Mongoose
* CORS
* Dotenv

### **Frontend**

* React
* Axios
* CSS3

---

## 📁 Project Structure

```
crud-api-project/
│
├── backend/
│   ├── controllers/
│   │   └── itemController.js
│   ├── models/
│   │   └── Item.js
│   ├── routes/
│   │   └── itemRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ItemForm.js
│   │   │   └── ItemList.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
│
└── README.md
```

---

## 📋 Prerequisites

Before running this project, ensure you have installed:

* Node.js
* MongoDB (local or Atlas)
* npm or yarn

Verify installations:

```bash
node --version
npm --version
mongod --version
```

---

## 🚀 Installation & Setup

### **Step 1: Project Setup**

Create backend and frontend folders.

---

### **Step 2: Backend Setup**

```bash
cd backend
npm init -y
npm install express mongoose cors dotenv
npm install --save-dev nodemon
mkdir controllers models routes
```

Then create:

* `server.js`
* `models/Item.js`
* `controllers/itemController.js`
* `routes/itemRoutes.js`
* `.env`

Start MongoDB (local or Atlas), then:

```bash
npm run dev
```

Expected output:

```
Server running on port 5000
MongoDB Connected Successfully
```

---

### **Step 3: Frontend Setup**

```bash
cd frontend
npx create-react-app .
npm install axios
mkdir src/components
```

Add:

* `src/App.js`
* `src/App.css`
* `src/components/ItemForm.js`
* `src/components/ItemList.js`

Start frontend:

```bash
npm start
```

---

## 🔌 API Endpoints

| Method | Endpoint         | Description     |
| ------ | ---------------- | --------------- |
| GET    | `/api/items`     | Get all items   |
| GET    | `/api/items/:id` | Get single item |
| POST   | `/api/items`     | Create item     |
| PUT    | `/api/items/:id` | Update item     |
| DELETE | `/api/items/:id` | Delete item     |

---

## 🎯 Functionalities Explained

### 1. **CREATE**

* Submit form → POST `/api/items`

### 2. **READ**

* Fetch items on load → GET `/api/items`

### 3. **UPDATE**

* Edit item → PUT `/api/items/:id`

### 4. **DELETE**

* Delete item → DELETE `/api/items/:id`

### 5. **Error Handling**

* Validation
* CORS errors
* Network issues

### 6. **Data Validation**

* Mongoose schema enforces strict rules

---

## 📸 Screenshots

### **1. Items Create**

![alt text](screenshot/Create.png)

### **2. Items List Display**

![alt text](screenshot/List.png)

### **3. Items Edit Mode**

![alt text](screenshot/Edite.png)

### **4. Items Delete Mode**

![alt text](screenshot/Delete.png)

## 🐛 Troubleshooting

### **MongoDB Connection Error**

```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

### **Port Error**

```
Error: listen EADDRINUSE:5000
```

### **CORS Error**

```
Access to XMLHttpRequest has been blocked by CORS policy
```

---

## 📚 Learning Resources

* Express.js Docs
* MongoDB Docs
* Mongoose Docs
* React Docs
* REST API Best Practices

---

## 🎓 Concepts Covered

* REST API design
* MVC architecture
* CRUD operations
* React hooks
* Axios communication

---

## 🚀 Future Enhancements

* Authentication
* Pagination
* Search + Filter
* File uploads
* Deployment
* Socket real-time updates

---

## 📝 License

Open source for educational use.

---

## 👨‍💻 Author

Created as a learning project to demonstrate CRUD operations using MERN stack.

---

## ⚡ Quick Start Commands

### **Backend**

```bash
cd backend
npm install
npm run dev
```

### **Frontend**

```bash
cd frontend
npm install
npm start
```

---

### ✔ Frontend → [http://localhost:3000](http://localhost:3000)

### ✔ Backend API → [http://localhost:5000/api/items](http://localhost:5000/api/items)

---

