import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {type LoginFormValues, loginSchema} from "@/schemas/loginSchema.ts";
import {useMutation} from "@tanstack/react-query";
import {signIn} from "@/api/auth.ts";
import {Label} from "@/components/ui/label.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Link, useLocation, useNavigate} from "react-router-dom";

export default function LoginForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema)
    });
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/';

    const loginMutation = useMutation({
        mutationFn: signIn,
        onSuccess: () => {
            navigate(from, { replace: true });
        }
    });

    const onSubmit = (values: LoginFormValues) => {
        loginMutation.mutate(values);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                    id="email"
                    type="email"
                    aria-invalid={!!errors.email}
                    aria-describedby={
                        errors.email ? 'email-error' : undefined
                    }
                    {...register('email')}
                />
                {errors.email && (
                    <p id="email-error" className="text-sm text-destructive">
                        {errors.email.message}
                    </p>
                )}
            </div>
            <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                    id="password"
                    type="password"
                    aria-invalid={!!errors.password}
                    aria-describedby={
                        errors.password ? 'password-error' : undefined
                    }
                    {...register('password')}
                />
                {errors.password && (
                    <p id="password-error" className="text-sm text-destructive">
                        {errors.password.message}
                    </p>
                )}
            </div>
            {loginMutation.isError && (
                <p role="alert" className="text-sm text-destructive">
                    {loginMutation.error.message}
                </p>
            )}
            <Button type="submit" disabled={loginMutation.isPending}>
                {loginMutation.isPending
                    ? 'Logging in...'
                    : 'Login'}
            </Button>
            <div>
                <p>Don't have an account?</p>
                <Link to="/register">Create an account</Link>
            </div>
        </form>
    );
}