import { useRouter } from "next/navigation";
import { useApiMutation } from "./useApi";
import { toast } from "react-toastify";

interface LoginData {
  email: string;
  password: string;
}

export function useLogin() {
  const router = useRouter();
  return useApiMutation({
    endpoint: "/auth/login",
    method: "POST",
    onSuccess: (data) => {
      window.localStorage.setItem("userData", JSON.stringify(data?.user));
      router.push("/");
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Something went wrong");
    },
  });
}
