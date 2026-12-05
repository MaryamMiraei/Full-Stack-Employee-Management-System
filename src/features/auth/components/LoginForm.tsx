"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import useLogin from "../hooks/useLogin";
import Link from "next/link";
import { useAuth } from "@/contexts/hooks/useAuth";
import { toast } from "react-toastify";

interface ILoginFormProps {
  role: UserRole;
}

const demoAccounts = {
  admin: {
    email: "admin@example.com",
    password: "123456",
  },
  employee: {
    email: "maryam@example.com",
    password: "maryam123",
  },
};

const LoginForm = ({ role }: ILoginFormProps) => {
  const [isShowPassword, setIsShowPassword] = useState(false);

  const router = useRouter();
  const { refreshSession } = useAuth();

  const { mutate: login, isPending } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ILoginRequest>({
    defaultValues: demoAccounts[role],
  });

  useEffect(() => {
    const sessionExpired = sessionStorage.getItem("session-expired");

    if (sessionExpired) {
      toast.warning("Your session has expired. Please log in again.");
      sessionStorage.removeItem("session-expired");
    }
  }, []);



  const handleLogin = (data: ILoginRequest) => {
    login(
      { ...data, role_type: role },
      {
        onSuccess: async (response) => {
          toast.success("Login successful!");

          await refreshSession();

          if (response.user.role === "admin") {
            router.replace("/admin/dashboard");
          } else {
            router.replace("/employee/dashboard");
          }
        },

        onError: () => {
          toast.error("Invalid email or password.");
        },
      },
    );
  };

  return (
    <div className="w-full md:w-1/2 relative overflow-y-auto min-h-screen">
      <div className="p-5 flex justify-end" />

      <div
        className="flex flex-col items-center justify-center p-2 sm:p-8 lg:p-12"
        dir="ltr"
      >
        <div className="w-full max-w-md animate-fade-in">
          <Link
            href="/login"
            className="flex items-center gap-2 text-slate-400 hover:text-slate-700 text-sm mb-10 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
            Back to portal
          </Link>

          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-medium text-zinc-800">
              {role === "admin" ? "Admin Portal" : "Welcome Back"}
            </h1>

            <p className="text-slate-500 text-sm sm:text-base mt-2">
              {role === "admin"
                ? "Sign in to manage the organization"
                : "Select your portal to securely access the system."}
            </p>
          </div>

          <form onSubmit={handleSubmit(handleLogin)} className="space-y-5">
            <Input
              id="email"
              label="Email address"
              type="email"
              dir="ltr"
              placeholder="john@example.com"
              autoComplete="username"
              error={errors.email?.message}
              {...register("email", {
                required: "Entering an email address is required.",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "The email is not valid.",
                },
              })}
            />

            <div className="relative">
              <Input
                id="password"
                label="Password"
                dir="ltr"
                type={isShowPassword ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="current-password"
                error={errors.password?.message}
                {...register("password", {
                  required: "Entering password is required.",
                  minLength: {
                    value: 6,
                    message: "The password must be at least 6 characters long.",
                  },
                })}
              />

              <button
                type="button"
                onClick={() => setIsShowPassword((prev) => !prev)}
                className="absolute right-3 top-9 text-slate-400 hover:text-slate-600 flex justify-end items-center"
                aria-label={isShowPassword ? "Hide password" : "Show password"}
              >
                <FontAwesomeIcon icon={isShowPassword ? faEyeSlash : faEye} />
              </button>
            </div>

            <Button
              type="submit"
              fullWidth
              disabled={isPending}
              className="min-w-full"
            >
              {isPending ? "Signing in..." : "Sign in"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
