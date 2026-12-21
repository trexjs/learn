"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/use-toast";
import Logo from "@/shared/presentation/assets/svg/logo.svg";
import { FormSchema } from "@/shared/presentation/validations/LoginForm";
import { useLoginMutation } from "@/services/auth.services";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import CircularProgress from "@/components/progressBar/CircularProgress";
import { jwtDecode } from "jwt-decode";
import _ from "lodash";

export function LoginForm() {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      mobile: "",
      password: "",
    },
  });
  const [searchParams]: any = useSearchParams();
  const navigate = useNavigate();
  const [login, { data, isError, error, isLoading, isSuccess }]: any =
    useLoginMutation();
  const [user, setUser] = useState("manager");
  const [showPassword, setShowPassword] = useState(false);

  const raiseToast = (msg: string) =>
    toast({
      title: msg,
      variant: "destructive",
    });

  function onSubmit(payload: z.infer<typeof FormSchema>) {
    const obj = { user };
    login({ ...payload, ...obj });
  }

  useEffect(() => {
    if (isSuccess) {
      localStorage.setItem("accessToken", JSON.stringify(data?.access_token));
      localStorage.setItem(
        "logginSession",
        JSON.stringify(new Date().getTime())
      );
      const decodedObj: { userRole: string; aud: string } = jwtDecode(
        data?.access_token
      );
      localStorage.setItem("user", decodedObj?.userRole);
      localStorage.setItem("userId", JSON.stringify(decodedObj?.aud));
      localStorage.setItem("refreshToken", JSON.stringify(data?.refresh_token));
      navigate("/");
    }
    if (isError) {
      raiseToast(error?.response?.data?.message);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isError, isSuccess]);

  useEffect(() => {
    if (searchParams.get("user")) {
      setUser(searchParams.get("user"));
    }
  }, [searchParams]);

  const onShowPassword = (e: any) => {
    e.preventDefault();
    setShowPassword((prev) => !prev);
  };

  return (
    <div
      className="h-screen  flex justify-center items-center bg-white"
      style={{ width: "100%" }}
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mx-10 md:w-1/3">
          <img className="h-14 w-full object-fit" src={Logo} alt="Logo" />
          <FormField
            control={form.control}
            name="mobile"
            render={({ field }) => (
              <FormItem className="my-4">
                <FormLabel className="text-white">Mobile Number</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    className="bg-white text-black outline-none h-12"
                    placeholder={`Enter ${user} mobile number`}
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="relative">
                <FormLabel className="text-white">Password</FormLabel>
                <FormControl>
                  <Input
                    className="bg-white text-black outline-none h-12 "
                    placeholder="Enter password"
                    type={showPassword ? "text" : "password"}
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-red-400" />
                <button
                  className="absolute right-4 top-9 cursor-pointer"
                  onClick={onShowPassword}
                >
                  {showPassword ? <Eye /> : <EyeOff />}
                </button>
              </FormItem>
            )}
          />

          <Button
            type="submit"
            size="lg"
            className="w-full bg-customColors-primary_dark hover:bg-customColors-primary_semi_dark mt-12 h-12"
            variant="default"
            disabled={isLoading}
          >
            Submit{" "}
            {isLoading && (
              <span className="mx-2 w-2">
                <CircularProgress />
              </span>
            )}
          </Button>
          <p className="mt-4">
            To sign in as{" "}
            <span className="font-semibold">
              {user === "manager"
                ? _.capitalize("admin")
                : _.capitalize("manager")}
            </span>
            , please click{" "}
            <Link
              to={`/login?user=${user === "manager" ? "admin" : "manager"}`}
            >
              <span className="text-blue-400">here</span>
            </Link>
          </p>
        </form>
      </Form>
    </div>
  );
}
