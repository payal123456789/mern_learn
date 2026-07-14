# Customer Management System

A beginner-friendly MERN stack project for learning CRUD operations with a modern admin dashboard.

## Tech Stack
- React + Vite
- Node.js + Express
- MongoDB + Mongoose
- Tailwind CSS
- Axios
- React Router
- React Icons

## Project Structure
```bash
client/
server/
```

## Prerequisites
Make sure you have installed:
- Node.js and npm
- MongoDB
- MongoDB Compass (optional, but helpful for viewing data)

## 1. Clone or Open the Project
Open the project folder in your terminal:

```bash
cd d:\xampp\htdocs\mern_learn
```

## 2. Install Client Dependencies
```bash
cd client
npm install
```

## 3. Install Server Dependencies
```bash
cd ../server
npm install
```

## 4. Start MongoDB
If MongoDB is installed locally, start the MongoDB service.

On Windows, you can usually start it from the Services panel or using the MongoDB installed service.

If you use MongoDB Compass, connect to:
```bash
mongodb://127.0.0.1:27017
```

## 5. Run the Server
In the server folder, start the backend API:

```bash
npm run dev
```

The server will run at:
```bash
http://localhost:5000
```

## 6. Run the Client
Open a new terminal and run:

```bash
cd d:\xampp\htdocs\mern_learn\client
npm run dev
```

The frontend will run at:
```bash
http://localhost:5173
```

## 7. Open the App
Open your browser and visit:
```bash
http://localhost:5173
```

## API Endpoints
The backend provides these endpoints:

- GET /api/customers
- POST /api/customers
- PUT /api/customers/:id
- DELETE /api/customers/:id

## Troubleshooting
### MongoDB connection error
If you see a MongoDB connection error, make sure:
- MongoDB service is running
- The connection string in server/.env is correct

### Port already in use
If port 5000 or 5173 is already in use, stop the other process or change the port.

## Notes
This project is designed for learning purposes and demonstrates:
- React + Express integration
- CRUD operations with MongoDB
- responsive dashboard UI
- reusable React components
- API communication using Axios
