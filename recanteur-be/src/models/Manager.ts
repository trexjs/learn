import mongoose, { CallbackError, Error, ObjectId } from "mongoose";
import bcrypt from "bcrypt";

const { Schema } = mongoose;

export type ManagerType = {
  name: string;
  email: string;
  gender: string;
  photo: string;
  mobile: string;
  password: string;
  confirm_password: string;
  createdAt: Date;
};

const ManagerSchema = new Schema(
  {
    // associated_clusters: [
    //   {
    //     _id: false,
    //     cluster_id: { type: Schema.Types.ObjectId, ref: "Cluster" },
    //     manager_id: { type: Schema.Types.ObjectId, ref: "Manager" },
    //   },
    // ],
    associated_clusters: [{ type: Schema.Types.ObjectId, ref: "Cluster" }],
    status: {
      type: String,
      required: true,
      default: "ACTIVE",
      enum: ["ACTIVE", "INACTIVE"],
    },
    name: { type: String, required: true },
    photo: { type: String, required: true },
    email: {
      type: String,
      lowercase: true,
      required: true,
    },
    address: {
      landmark: { type: String },
      district: { type: String },
      postalCode: { type: String },
      town: { type: String },
      state: { type: String },
      country: { type: String },
    },
    gender: { type: String, required: true },
    mobile: { type: String, required: true },
    password: { type: String, required: true },
    associated_kotahkars: [
      {
        _id: false,
        kotahkar_id: { type: Schema.Types.ObjectId, ref: "Kotahkar" },
      },
    ],
    // associated_kotahkars: [{ type: Schema.Types.ObjectId, ref: "Kotahkar" }],
    admin_id: { type: Schema.Types.ObjectId, ref: "Admin" },
  },
  { timestamps: true }
);

ManagerSchema.pre("save", async function(next) {
  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(this.password, salt);
    this.password = hashedPassword;
    next();
  } catch (error) {
    console.log(error);
    next(error as any);
  }
});

ManagerSchema.methods.isValidPassword = async function(password: string) {
  try {
    return await bcrypt.compare(password, this.password);
  } catch (error) {
    console.log(error);
  }
};

const Manager = mongoose.model<any>("Manager", ManagerSchema, "managers");

export default Manager;
