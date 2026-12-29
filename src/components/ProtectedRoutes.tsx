import {useCurrentUser} from "@/hooks/useCurrentUser.ts";
import {Navigate, Outlet, useLocation} from "react-router-dom";

export default function ProtectedRoutes() {
    const { data: user, isLoading, isError } = useCurrentUser();
    const location = useLocation();
    if (isLoading) {
        return <p>Checking authentication...</p>
    }
    if (isError) {
        return <p>Could not verify your session.</p>;
    }
    if (!user) {
       return (
           <Navigate to="/login" replace state={{ from: location }} />
       )
    }
    return <Outlet />;
}