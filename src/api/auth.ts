import { supabase } from "@/lib/supabase.ts";

export const signUp = async (values: { email: string, password: string }) => {
    const { data, error } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
    });
    if (error) {
        throw error;
    }
    return data;
}

export const signIn = async (values: { email: string, password: string }) => {
    const { data, error } = await supabase.auth.signInWithPassword({
        email: values.email,
        password: values.password,
    });
    if (error) {
        throw error;
    }
    return data;
}

export const getCurrentUser = async () => {
    const { data, error } = await supabase.auth.getUser();
    if (error) {
        if (error.name === 'AuthSessionMissingError') {
            return null;
        }
        throw error;
    }
    return data.user;
}

export const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
        throw error;
    }
}