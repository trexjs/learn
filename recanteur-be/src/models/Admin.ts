import mongoose from "mongoose";
import bcrypt from "bcrypt";

const { Schema } = mongoose;

const AdminSchema = new Schema(
  {
    email: { type: String, required: true },
    password: { type: String, trim: true, required: true },
    name: { type: String, required: true },
    photo: { type: String, required: true },
    gender: { type: String, required: true },
    mobile: { type: String, required: true },
    status: {
      type: String,
      required: true,
      default: "ACTIVE",
      enum: ["ACTIVE", "INACTIVE"],
    },
  },
  {
    timestamps: true,
  }
);

AdminSchema.pre("save", async function (next) {
  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(this.password, salt);
    this.password = hashedPassword;
    next();
  } catch (error: any) {
    console.log(error);
    next(error);
  }
});

AdminSchema.methods.isValidPassword = async function (password: string) {
  try {
    return await bcrypt.compare(password, this.password);
  } catch (error) {
    console.log(error);
  }
};

const Admin = mongoose.model<any>("Admin", AdminSchema, "admin");

export default Admin;
