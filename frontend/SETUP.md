# Frontend Setup Instructions

## Prerequisites
Make sure Node.js (v18 or higher) and npm are installed and available in your PATH.

## Installation Steps

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Initialize shadcn/ui (after npm install completes):**
   ```bash
   npx shadcn@latest init -y -d
   ```

3. **Add required shadcn components:**
   ```bash
   npx shadcn@latest add button card input label textarea select dialog dropdown-menu navigation-menu accordion badge separator tabs table form checkbox radio-group calendar
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`

## Backend Setup
Make sure the Django backend is running on `http://localhost:8000` for API calls to work.

## Notes
- The project has been migrated from Create React App to Vite for better performance
- Tailwind CSS v4 is configured with shadcn/ui components
- React Router v7 is used for navigation