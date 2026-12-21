import {
  ACCEPTED_IMAGE_MIME_TYPES,
  MAX_FILE_SIZE,
} from "@/shared/presentation/constants/image";
import { PhoneRegex } from "@/shared/presentation/validations/phone-number";
import * as z from "zod";

export const FormSchema = z
  .object({
    name: z.string().min(3, {
      message: "Name must be at least 3 characters.",
    }),
    dob: z.string(),
    managerInfo: z.string(),
    clusterInfo: z.string(),
    gender: z.enum(["MALE", "FEMALE"]),
    status: z.enum(["ACTIVE", "INACTIVE"]),
    mobile: z.string().regex(PhoneRegex, "Invalid Number!"),
    password: z.string(),
    confirmPassword: z.string(),
    // password: z
    //   .string()
    //   .min(8, "The password must be at least 8 characters long")
    //   .max(32, "The password must be a maximun 32 characters")
    //   .regex(
    //     /^(?!.*\s)(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[~`!@#$%^&*()--+={}[\]|\\:;"'<>,.?/_₹]).{10,16}$/
    //   ),
    // confirmPassword: z
    //   .string()
    //   .min(8, "The password must be at least 8 characters long")
    //   .max(32, "The password must be a maximun 32 characters"),
    photo: z
      .any()
      .refine((files) => {
        return files?.[0]?.size <= MAX_FILE_SIZE;
      }, `Max image size is 5MB.`)
      .refine(
        (files) => ACCEPTED_IMAGE_MIME_TYPES.includes(files?.[0]?.type),
        "Only .jpg, .jpeg, .png and .webp formats are supported."
      ),
    email: z.string().email(),
  })
  .refine(({ confirmPassword, password }) => password === confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });
