import * as z from "zod";

export const FormSchema = z.object({
  mobile: z.string().length(10, {
    message: "Mobile number must be at least 10 characters.",
  }),
  password: z.string().min(6, {
    message: "password must be at least 6 characters.",
  }),
});
