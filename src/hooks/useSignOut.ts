import {useMutation, useQueryClient} from "@tanstack/react-query";
import {signOut} from "@/api/auth.ts";

export const useSignOut = () => {
  const queryClient = useQueryClient();

  return useMutation({
      mutationFn: signOut,
      onSuccess: () => {
          queryClient.setQueryData(['auth', 'user'], null);
      }
  })
};