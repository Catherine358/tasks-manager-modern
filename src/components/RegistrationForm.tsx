import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {type RegistrationFormValues, registrationSchema} from "@/schemas/registrationSchema.ts";
import {Label} from "@/components/ui/label.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {signUp} from "@/api/auth.ts";
import {useMutation} from "@tanstack/react-query";
import {Link, useNavigate} from "react-router-dom";

export default function RegistrationForm() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegistrationFormValues>({
        resolver: zodResolver(registrationSchema)
    });
    const navigate = useNavigate();

    const registerMutation = useMutation({
        mutationFn: signUp,
        onSuccess: () => {
            navigate('/login', { replace: true });
        },
        onError: (error) => {
            console.log(error);
        }
    })

    const onSubmit = async (values: RegistrationFormValues) => {
        registerMutation.mutate(values);
    }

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
          <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm password</Label>
              <Input
                  id="confirm-password"
                  type="password"
                  aria-invalid={!!errors.confirmPassword}
                  aria-describedby={
                      errors.confirmPassword ? 'confirm-password-error' : undefined
                  }
                  {...register('confirmPassword')}
              />
              {errors.confirmPassword && (
                  <p id="confirm-password-error" className="text-sm text-destructive">
                      {errors.confirmPassword.message}
                  </p>
              )}
          </div>
          <Button type="submit" disabled={isSubmitting}>
              {isSubmitting
                  ? 'Creating account...'
                  : 'Create account'}
          </Button>
          <div>
              <p>Already have an account?</p>
              <Link to="/login">Log in</Link>
          </div>
      </form>
    );
}