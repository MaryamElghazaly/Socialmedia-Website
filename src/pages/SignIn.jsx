import { Input } from "@heroui/input";
import React, { useContext } from 'react';
import { EyeFilledIcon, EyeSlashFilledIcon } from "@heroui/shared-icons";
import { Alert, Button } from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema } from "../assets/helpers/singInValidationRules";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addToast, ToastProvider } from "@heroui/toast";
import { AuthContext } from "../contexts/AuthContext";
import { apiServices } from "../services/Api";
import { MoonIcon, SunIcon } from "../components/ThemeIcons";
import { ThemeContext } from "../contexts/ThemeContext";
import ChangePassword from "../components/ChangePassword";

export default function SignIn() {
  const [isVisible, setIsVisible] = useState(false);
  const toggleVisibility = () => setIsVisible(!isVisible);
  const [isLoading, setIsLoading] = useState(false);
  const [errMsg, setErrMsg] = useState("");
  const [isChangePasswordModalOpen, setIsChangePasswordModalOpen] = useState(false);

  const navigate = useNavigate();
  const { setUserToken } = useContext(AuthContext)
  const { theme, toggleTheme } = useContext(ThemeContext);

  const { handleSubmit, register, formState: { errors } } = useForm({
    resolver: zodResolver(signInSchema),
  });

  async function signIn(loginData) {
    setIsLoading(true);
    setErrMsg("");

    try {
      console.log("Data being sent:", loginData);

      const response = await apiServices.signIn(loginData);
      const token = response.data.data.token;
      localStorage.setItem("token", token);
      apiServices.setToken(token);
      setUserToken(token);



      addToast({
        title: "Welcome Back!",
        description: "Successfully logged in to your account.",
        color: "success",
      });

      // navigate("/feed");

    } catch (error) {
      if (error.response) {
        const errorData = error.response.data;
        const message = errorData.error || errorData.message || "Something went wrong";
        setErrMsg(typeof message === 'object' ? (message.message || JSON.stringify(message)) : message);
        console.log("Error response:", error.response.data);
      } else {
        setErrMsg(error.message);
      }
    } finally {
      setIsLoading(false);
    }
  }

  function getInputProps(label, type, field) {
    return {
      label,
      type,
      isInvalid: !!field,
      errorMessage: field?.message,
    };
  }

  return (
    <>

      <div className="min-h-screen grid md:grid-cols-2">

        {/* LEFT SIDE */}

        <div className="hidden md:flex flex-col justify-center p-16 bg-gradient-to-br from-indigo-600 to-purple-800 text-white">

          <div>

            <Button
              isIconOnly
              variant="light"
              onPress={toggleTheme}
              aria-label="Toggle theme"
              className="m-5"
            >
              {theme === 'light' ? <MoonIcon size={20} /> : <SunIcon size={20} />}
            </Button>
            <span className="px-4 py-1 text-sm bg-white/20 rounded-full">
              👋 WELCOME BACK
            </span>

            <h1 className="mt-10 text-5xl font-bold leading-tight">
              Great to see you again! Continue your journey with us.
            </h1>

            <p className="mt-6 text-lg text-white/80">
              Access your account to reconnect with friends, share updates, and explore new content.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-10">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl">
              <h3 className="text-xl font-semibold">Stay Connected</h3>
              <p className="text-white/70 mt-2">
                Pick up right where you left off with your network.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl">
              <h3 className="text-xl font-semibold">Secure Access</h3>
              <p className="text-white/70 mt-2">
                Your data is protected with industry-standard security.
              </p>
            </div>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-8">

          <form
            onSubmit={handleSubmit(signIn)}
            className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl space-y-5"
          >
            <div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                Welcome back
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Sign in to your Social Hub account
              </p>
            </div>

            {errMsg && (
              <Alert color="danger">
                {errMsg}
              </Alert>
            )}

            <Input
              {...register("email")}
              {...getInputProps("Email Address", "email", errors.email)}
            />

            <Input
              {...register("password")}
              {...getInputProps("Password", "password", errors.password)}
              type={isVisible ? "text" : "password"}
              endContent={
                <button type="button" onClick={toggleVisibility}>
                  {isVisible ? <EyeSlashFilledIcon /> : <EyeFilledIcon />}
                </button>
              }
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                <input type="checkbox" className="rounded" />
                Remember me
              </label>
              <span
                onClick={() => setIsChangePasswordModalOpen(true)}
                className="text-sm text-indigo-600 cursor-pointer font-medium hover:underline"
              >
                Forgot password?
              </span>
            </div>

            <Button
              isLoading={isLoading}
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold"
            >
              Sign In
            </Button>

            <p className="text-sm text-center text-gray-500">
              Don't have an account?{" "}
              <span
                onClick={() => navigate("/SignUp")}
                className="text-indigo-600 cursor-pointer font-medium"
              >
                Sign up
              </span>
            </p>

          </form>

        </div>
      </div>
      <ChangePassword
        isOpen={isChangePasswordModalOpen}
        onClose={() => setIsChangePasswordModalOpen(false)}
      />
    </>
  );
}