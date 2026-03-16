# HomeVault

HomeVault is a robust, full-stack application designed to help you securely track and manage your personal inventory. It allows users to store detailed records of their belongings—including value, serial numbers, photos, and warranty information—for insurance, tax, or personal organization purposes.

## Project Layout

The repository is structured as a monorepo containing both the React frontend and the Node.js backend:

- **/backend**: Contains the Node.js API server.
  - `src/`: Core backend application code.
    - `index.ts`: The main entry point and Hono server configuration.
    - `routes/`: API endpoint definitions (`auth.ts`, `items.ts`, `upload.ts`).
    - `middleware/`: Custom middleware (e.g., JWT authentication `auth.ts`).
  - `prisma/`: Database schema and migration files (`schema.prisma`).
  - `uploads/`: Local directory where uploaded item images are securely stored.
- **/src**: Contains the React frontend web application.
  - `components/`: Reusable UI components (e.g., `InventoryForm.tsx`, `ProtectedRoute.tsx`).
  - `context/`: React context providers (e.g., `AuthContext.tsx` for managing user authentication state).
  - `layouts/`: Application layout wrappers (e.g., `MainLayout.tsx`).
  - `pages/`: Main application views (`Dashboard`, `Inventory`, `ItemDetails`, `Login`, `Register`).
  - `lib/`: Shared utilities (`api.ts` for making authenticated fetch requests).
  - `types/`: Shared TypeScript interface definitions (`index.ts`).

## Technologies & Frameworks

### Frontend
- **React 19** with **TypeScript** for building the user interface.
- **Vite** as the incredibly fast frontend build tool and development server.
- **Tailwind CSS v4** for modern, utility-first styling and animations.
- **React Router v7** for dynamic client-side application routing.
- **Lucide React** for crisp, scalable SVG icons.

### Backend
- **Node.js** with **TypeScript** for the server runtime.
- **Hono** as the ultra-fast web framework powering the REST API and static file serving.
- **Prisma ORM** for type-safe database access and schema management.
- **PostgreSQL** as the robust relational database.
- **JSON Web Tokens (JWT)** & **Bcrypt** for secure user authentication and password hashing.

## Database Management

The application uses **PostgreSQL**. The database schema is defined declaratively using **Prisma** within `backend/prisma/schema.prisma`. 

Whenever the schema changes (like adding new fields to an entity), the database is updated via migrations.
- **To update the database:** Run `npx prisma migrate dev --name <migration_name>` inside the `/backend` folder. This generates the necessary SQL files, pushes the schema changes to PostgreSQL, and automatically generates the type-safe Prisma client used by the server code.

## Development Setup & Commands

To work on this project locally, you need to run both the frontend and backend development servers simultaneously.

### 1. Backend Commands
Open a terminal and navigate to the `backend` directory:
```bash
cd backend
```

- **Start the development server:**
  ```bash
  npx tsx watch src/index.ts
  ```
- **Apply database migrations (if schema changes):**
  ```bash
  npx prisma migrate dev
  ```

### 2. Frontend Commands
Open a separate terminal and navigate to the root directory `HomeVault`:

- **Start the frontend development server:**
  ```bash
  npm run dev
  ```
- **Build the frontend for production:**
  ```bash
  npm run build
  ```

Once both servers are running, you can access the application through your browser (typically at `http://localhost:5173`) while the backend API securely fields requests on `http://localhost:3000`.
