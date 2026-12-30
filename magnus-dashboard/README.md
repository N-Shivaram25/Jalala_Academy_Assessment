# Magnus Dashboard

Magnus is an employee management dashboard for viewing and managing employee records.

## Technology Stack

- Frontend: React, JavaScript, Vite, React Router, Tailwind CSS, Axios, Lucide React, React Toastify
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, Joi

## Run the Frontend

Open a terminal in the project folder and run:

```powershell
npm install
npm run dev
```

Open the URL Vite prints in the terminal. It is usually:

```text
http://localhost:5173/
```

The dashboard page loads without the backend. Employee data and CRUD actions need the backend and MongoDB running.

## Run the Backend (Optional)

In a second terminal:

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Edit `backend/.env` and set `MONGODB_URI` and a private `JWT_SECRET`. Then start the API:

```powershell
npm run dev
```

The API uses `http://localhost:5000` by default. Open **Sign in** in Magnus, then create an account to use employee management. Never share or commit your `.env` secrets.
