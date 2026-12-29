import {useCurrentUser} from "@/hooks/useCurrentUser.ts";
import {Navigate, Outlet} from "react-router-dom";

export default function GuestRoutes() {
    const { data: user, isPending, isError } = useCurrentUser();
    if (isPending) {
        return <p>Checking authentication...</p>
    }
    if (isError) {
        return <p>Something went wrong.</p>;
    }
    if (user) {
        return <Navigate to="/" replace />
    }
    return <Outlet />
}