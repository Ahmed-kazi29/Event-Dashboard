import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

interface ApiMutationOptions {
  endpoint: string;
  method?: "POST" | "PUT" | "PATCH" | "DELETE";
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
  invalidateQueries?: string[];
}

export function useApiMutation({
  endpoint,
  method = "POST",
  onSuccess,
  onError,
  invalidateQueries = [],
}: ApiMutationOptions) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: any) => {
      const response = await api({
        url: endpoint,
        method,
        data,
      });
      return response.data;
    },
    onSuccess: (data) => {
      // Invalidate specified queries
      invalidateQueries.forEach((queryKey) => {
        queryClient.invalidateQueries({ queryKey: [queryKey] });
      });

      if (onSuccess) {
        onSuccess(data);
      }
    },
    onError: (error) => {
      if (onError) {
        onError(error);
      }
    },
  });
}
