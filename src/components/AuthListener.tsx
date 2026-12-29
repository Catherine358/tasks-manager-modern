import {useQueryClient} from "@tanstack/react-query";
import {useEffect} from "react";
import {supabase} from "@/lib/supabase.ts";

export default function AuthListener() {
    const queryClient = useQueryClient();

    useEffect(() => {
     const { data: { subscription }} = supabase.auth.onAuthStateChange((_event, session) => {
        queryClient.setQueryData(
            ['auth', 'user'],
            session?.user ?? null
        );
     });
     return () => {
         subscription.unsubscribe();
     }
    }, [queryClient]);

    return null;
}