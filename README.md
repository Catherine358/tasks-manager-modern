# Task Queue Dashboard - React + TypeScript + Vite + Supabase

A responsive task management application built with React and TypeScript. The application allows users to manage tasks, filter them by status, and view task statistics. It includes user authentication, protected routes, and database-level access control using Supabase Row Level Security (RLS).

## Features

- View and filter tasks by statuses (new, done, escalated)
- Create and update tasks
- Validate form inputs with clear error messages
- Manage task forms with React Hook Form and Zod
- Manage shared UI state with Jotai
- Store task data in a Supabase PostgreSQL database
- Displays current weather based on location
- Visual representation of task by status
- Add missing data (e.g. birthdate)
- Data fetching & caching with React Query
- Works on desktop and mobile devices
- Keyboard navigation support

## Authentication & Authorization
- User registration and login with Supabase Auth. 
- Persistent authentication sessions. 
- Logout functionality. 
- Protected routes for authenticated users.
- Redirect users to their originally requested page after login. 
- User-specific task ownership. 
- Row Level Security (RLS) policies to restrict access to tasks. 
- Shared tasks without an owner can be viewed by authenticated users.

## Tech Stack

- React 19
- Typescript
- Tailwind CSS
- Shadcn/ui
- React Query
- Vite
- Eslint/ Prettier
- Jotai
- Supabase
- React Hook Form
- Zod

## Setup

1. Clone repository
2. cd tasks-manager-shadcn
3. npm install
4. Create a supabase database
5. Create a .env.local file in the project root and add your Supabase credentials.
6. Configure the Supabase database using the SQL schema and access policies required by the application.
7. npm run dev
