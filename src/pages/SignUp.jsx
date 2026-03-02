import { Input } from "@heroui/input";
import React from 'react';
import { EyeFilledIcon, EyeSlashFilledIcon } from "@heroui/shared-icons";
import { Select, SelectItem } from "@heroui/select";
import { Alert, Button } from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema } from "../assets/helpers/singUpValidationRules";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addToast } from "@heroui/toast";
import { apiServices } from "../services/Api";

export default function SignUp() {
  const [isVisible, setIsVisible] = useState(false);
  const toggleVisibility = () => setIsVisible(!isVisible);
  const [isLoading, setIsLoading] = useState(false);
  const [errMsg, setErrMsg] = useState("");
  const navigate = useNavigate();


  const { handleSubmit, register, formState: { errors } } = useForm({
    resolver: zodResolver(signUpSchema),
  });

  async function signUp(registerData) {
    setIsLoading(true);
    setErrMsg("");

    try {
      console.log("Data being sent:", registerData);

      const response = await apiServices.signUp(registerData);
      console.log("Success:", response.data);

      addToast({
        title: "Account Created Successfully",
        description: "You can now sign in with your new account.",
        color: "success",
      })

      navigate("/SignIn");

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
        {/* <Button
          isIconOnly
          variant="light"
          onPress={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <MoonIcon size={20} /> : <SunIcon size={20} />}
        </Button> */}
        <div className="hidden md:flex flex-col justify-centre p-16 bg-gradient-to-br from-indigo-600 to-purple-800 text-white">
          <div>
            <span className="px-4 py-1 text-sm bg-white/20 rounded-full">
              ✨ NEW ERA OF NETWORKING
            </span>

            <h1 className="mt-10 text-5xl font-bold leading-tight">
              Join our community today. Sign up now and start your journey!</h1>

            <p className="mt-6 text-lg text-white/80">
              Join millions of users sharing moments, ideas, and building meaningful connections every day          </p>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-5">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl">
              <h3 className="text-xl font-semibold">Join 10,000+ creators</h3>
              <p className="text-white/70 mt-2">
                Growing every day across 50+ countries.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl">
              <h3 className="text-xl font-semibold">Real-time Chat</h3>
              <p className="text-white/70 mt-2">
                Instant messaging with friends and followers, keeping you connected 24/7.
              </p>
            </div>
          </div>



        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-8">

          <form
            onSubmit={handleSubmit(signUp)}
            className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl space-y-5"
          >
            <div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                Create your account
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Start your journey with Social Hub.
              </p>
            </div>

            {errMsg && (
              <Alert color="danger">
                {errMsg}
              </Alert>
            )}

            <Input
              {...register("name")}
              {...getInputProps("Full Name", "text", errors.name)}
            />

            <Input
              {...register("email")}
              {...getInputProps("Email Address", "email", errors.email)}
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                {...register("dateOfBirth")}
                {...getInputProps("Date of Birth", "date", errors.dateOfBirth)}
              />

              <Select
                {...register("gender")}
                {...getInputProps("Gender", undefined, errors.gender)}
              >
                <SelectItem key="male">Male</SelectItem>
                <SelectItem key="female">Female</SelectItem>
              </Select>
            </div>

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

            <Input
              {...register("rePassword")}
              {...getInputProps("Confirm Password", "password", errors.rePassword)}
              type={isVisible ? "text" : "password"}
            />

            <Button
              isLoading={isLoading}
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold"
            >
              Create Account
            </Button>

            <p className="text-sm text-center text-gray-500">
              Already have an account?{" "}
              <span
                onClick={() => navigate("/SignIn")}
                className="text-indigo-600 cursor-pointer font-medium"
              >
                Log in
              </span>
            </p>

          </form>

        </div>
      </div>
    </>
  );

}