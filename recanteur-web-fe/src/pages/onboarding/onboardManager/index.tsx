import { useState, ChangeEvent, useEffect } from "react";
import { ArrowLeftCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import CircularProgress from "@/components/progressBar/CircularProgress";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import _ from "lodash";
import { FormSchema } from "./formSchema";
import { toast } from "@/components/ui/use-toast";
import { useOnboardManagerMutation } from "@/services/onboarding.services";

const getImageData = (event: ChangeEvent<HTMLInputElement>) => {
  // FileList is immutable, so we need to create a new one
  const dataTransfer = new DataTransfer();

  // Add newly uploaded images
  Array?.from(event.target.files!).forEach((image: any) =>
    dataTransfer?.items?.add(image)
  );

  const files = dataTransfer?.files;
  const displayUrl = URL?.createObjectURL(event?.target?.files![0]);

  return { files, displayUrl };
};

const OnboardManager = () => {
  const userId = localStorage.getItem("userId") as string;
  const [logoPreview, setLogoPreview] = useState("");
  const [onboardManager, { isSuccess, isError, error, isLoading }] =
    useOnboardManagerMutation();
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      email: "",
      name: "",
      gender: "MALE",
      status: "ACTIVE",
      mobile: "",
      password: "",
      confirmPassword: "",
      photo: "",
    },
  });

  const raiseToast = (
    msg: string,
    variant: "default" | "destructive" | null | undefined
  ) =>
    toast({
      title: msg,
      variant,
    });

  const onSubmit = (data: z.infer<typeof FormSchema>) => {
    // Handle form submission
    const formData = new FormData();
    formData.append("name", data?.name);
    formData.append("gender", data?.gender);
    formData.append("status", _.toUpper(data?.status));
    formData.append("mobile", data?.mobile);
    formData.append("email", data?.email);
    formData.append("password", data?.password);
    formData.append("confirm_password", data?.confirmPassword);
    formData.append("photo", data?.photo?.[0]);
    formData.append("admin_id", JSON.parse(userId));
    onboardManager(formData);
    console.log("data", data);
    console.log("JSON.parse(userId)", JSON.parse(userId));
  };
  useEffect(() => {
    if (isSuccess) {
      raiseToast("Manager Onboarded Successfully!", "default");
      form.reset();
      navigate("/manager");
    }
    if (isError) {
      raiseToast(error?.response?.data?.message, "destructive");
    }
  }, [isSuccess, isError, error?.response?.data?.message, form, navigate]);

  return (
    <div className="container mx-auto py-10 bg-white min-h-screen">
      {/* Heading */}
      <div className="flex items-center ">
        <Link to="/cluster/list">
          <ArrowLeftCircleIcon className="text-customColors-primary_semi_dark mr-3" />
        </Link>
        <h1 className="font-bold text-lg"> Onboard Manager </h1>
      </div>
      {/* Form */}
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="mx-10 md:w-2/3 mt-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      {...field}
                      placeholder="Enter Name"
                      className="bg-white text-black outline-none h-10"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Gender</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="MALE">Male</SelectItem>
                      <SelectItem value="FEMALE">Female</SelectItem>
                    </SelectContent>
                  </Select>

                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="mobile"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mobile</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      {...field}
                      placeholder="Enter Mobile Number"
                      className="bg-white text-black outline-none h-10"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      {...field}
                      placeholder="Enter email"
                      className="bg-white text-black outline-none h-10"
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
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      {...field}
                      placeholder="Enter Password"
                      className="bg-white text-black outline-none h-10"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      {...field}
                      placeholder="Confirm Password"
                      className="bg-white text-black outline-none h-10"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Staus</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="ACTIVE">Active</SelectItem>
                      <SelectItem value="INACTIVE">Inactive</SelectItem>
                    </SelectContent>
                  </Select>

                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="mb-2">
              <FormField
                control={form.control}
                name="photo"
                render={({ field: { onChange, value, ...rest } }) => (
                  <FormItem>
                    <FormLabel>Photo</FormLabel>
                    <FormControl>
                      <Input
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp"
                        {...rest}
                        onChange={(event) => {
                          const { files, displayUrl } = getImageData(event);
                          setLogoPreview(displayUrl);
                          onChange(files);
                        }}
                      />
                    </FormControl>
                    <FormMessage className="text-red-400" />
                  </FormItem>
                )}
              />
            </div>
            {logoPreview && (
              <img
                src={logoPreview}
                alt="Logo Preview"
                className="mt-2 max-h-40"
              />
            )}
          </div>

          <Button
            disabled={form.formState.isSubmitting || isLoading} // here
            type="submit"
            size="lg"
            className="w-full md:w-2/4 bg-customColors-primary_dark hover:bg-customColors-primary_semi_dark mt-12 h-12"
            variant="default"
          >
            Submit
            {isLoading && <CircularProgress />}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default OnboardManager;
