# Employee Management App

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` file in project root:
   ```env
   VITE_CLERK_PUBLISHABLE_KEY=your_clerk_key_here
   ```

3. Run development server:
   ```bash
   npm run dev
   ```

## Features
- Clerk authentication (sign in, sign out, user button)
- Employee form with validation (React Hook Form + Zod)
- AG Grid for displaying employees (sorting + filtering)
- LocalStorage persistence
- Tailwind CSS for styling

## Excluded (Optional Work)
- No backend
- No Firebase/Firestore
- No email triggers
