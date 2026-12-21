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
import { useCreateClusterMutation } from "@/services/cluster.services";
import { FormSchema } from "./formSchema";
import { toast } from "@/components/ui/use-toast";

const userId = localStorage.getItem("userId") as string;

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

const AddCluster = () => {
  const [logoPreview, setLogoPreview] = useState("");
  const [createCluster, { isSuccess, isError, error, isLoading }] =
    useCreateClusterMutation();
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      name: "",
      location: "",
      status: "active",
      mobile: "",
      contact_person_name: "",
      expiry_plan: "1",
      logo: "",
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

  const onSubmit = (data: any) => {
    // Handle form submission
    const formData = new FormData();
    formData.append("name", data?.name);
    formData.append("location", data?.location);
    formData.append("status", _.toUpper(data?.status));
    formData.append("mobile", data?.mobile);
    formData.append("contact_person_name", data?.contact_person_name);
    formData.append("expiry_plan", data?.expiry_plan);
    formData.append("logo", data?.logo);
    formData.append("admin_id", JSON.parse(userId));
    createCluster(formData);
  };

  useEffect(() => {
    if (isSuccess) {
      raiseToast("Cluster successfully created!", "default");
      form.reset();
      navigate("/cluster/list");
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
        <h1 className="font-bold text-lg"> Create Cluster </h1>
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
                  <FormLabel>Cluster Name</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      {...field}
                      placeholder="Enter Cluster Name"
                      className="bg-white text-black outline-none h-10"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      {...field}
                      placeholder="Enter Location"
                      className="bg-white text-black outline-none h-10"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="contact_person_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contact Person Name</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      {...field}
                      placeholder="Enter Contact Person"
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
                  <FormLabel>Status</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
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
                      placeholder="Enter Mobile"
                      className="bg-white text-black outline-none h-10"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="expiry_plan"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Expiry Plan</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="1 Month" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Month</SelectItem>
                        <SelectItem value="3">3 Months</SelectItem>
                        <SelectItem value="6">6 Months</SelectItem>
                        <SelectItem value="12">12 Months</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
            <div className="mb-2">
              <FormField
                control={form.control}
                name="logo"
                render={({ field: { onChange, value, ...rest } }) => (
                  <FormItem>
                    <FormLabel>Logo</FormLabel>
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

export default AddCluster;
