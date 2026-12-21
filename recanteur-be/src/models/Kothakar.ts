import mongoose, { ObjectId } from "mongoose";
import bcrypt from "bcrypt";
const { Schema } = mongoose;

export type KotahkarType = {
  organizationId: string;
  name: string;
  email: string;
  photo: string;
  gender: string;
  mobile: string;
  password: string;
  confirm_password: string;
  dob?: string;
  address?: {
    landmark: {
      addressSiteName: string;
      floorNumber: number;
      streetName: string;
      streetNumber: number;
    };
    district: string;
    postalCode: string;
    town: string;
    state: string;
    country: string;
  };
  picture?: string;
  onborded_manager?: ObjectId;
  createdAt: Date;
};

const KothakarSchema = new Schema(
  {
    cluster_id: { type: Schema.Types.ObjectId, ref: "Cluster" },
    status: {
      type: String,
      required: true,
      default: "ACTIVE",
      enum: ["ACTIVE", "INACTIVE"],
    },
    name: { type: String, required: true },
    email: { type: String, required: true },
    gender: { type: String, required: true },
    mobile: { type: String, required: true },
    password: { type: String, trim: true, required: true },
    dob: { type: Date, default: Date.now },
    address: {
      landmark: { type: String },
      district: { type: String },
      postalCode: { type: String },
      town: { type: String },
      state: { type: String },
      country: { type: String },
    },
    photo: { type: String },
    manager_id: { type: Schema.Types.ObjectId, ref: "Manager" },
  },
  {
    timestamps: true,
  }
);

KothakarSchema.pre("save", async function (next) {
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

KothakarSchema.methods.isValidPassword = async function (password: string) {
  try {
    return await bcrypt.compare(password, this.password);
  } catch (error) {
    console.log(error);
  }
};

const Kothakar = mongoose.model<any>("Kothakar", KothakarSchema, "kothakars");

export default Kothakar;
