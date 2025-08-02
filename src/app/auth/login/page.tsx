"use client";

import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Input, Button } from "@/components/ui";
import { useLogin } from "@/hooks";

// Validation schema using Yup
const loginSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export default function LoginPage() {
  const loginMutation = useLogin();

  const handleSubmit = (values: { email: string; password: string }) => {
    loginMutation.mutate(values);
  };

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <div className="w-full max-w-md p-4 md:p-8 rounded-2xl border border-white shadow-md shadow-gray-500">
        <h1 className="text-2xl font-bold text-center mb-6">Login</h1>

        <Formik
          initialValues={{
            email: "",
            password: "",
          }}
          validationSchema={loginSchema}
          onSubmit={handleSubmit}
        >
          {() => (
            <Form className="space-y-4">
              <Input
                name="email"
                label="Email"
                type="email"
                placeholder="Enter your email"
              />

              <Input
                name="password"
                label="Password"
                type="password"
                placeholder="Enter your password"
              />

              <Button type="submit" disabled={loginMutation.isPending}>
                {loginMutation.isPending ? "Logging in..." : "Login"}
              </Button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
