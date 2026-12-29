import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TaskQueue from './pages/TaskQueue.tsx';
import TaskDetails from './pages/TaskDetails.tsx';
import './App.css';
import LoginForm from "@/components/LoginForm.tsx";
import RegistrationForm from "@/components/RegistrationForm.tsx";
import ProtectedRoutes from "@/components/ProtectedRoutes.tsx";
import GuestRoutes from "@/components/GuestRoutes.tsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
          <Route element={<GuestRoutes />}>
              <Route path="/login" element={<LoginForm />} />
              <Route path="/register" element={<RegistrationForm />} />
          </Route>
          <Route element={<ProtectedRoutes />}>
              <Route path="/" element={<TaskQueue />} />
              <Route path="/task/:id" element={<TaskDetails />} />
          </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
