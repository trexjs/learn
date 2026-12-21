import mongoose from "mongoose";
import bcrypt from "bcrypt";

const { Schema } = mongoose;

export type SubscriberType = {
  name: string;
  email: string;
  gender: string;
  mobile: string;
  password: string;
};

const SubscriberSchema = new Schema(
  {
    name: { type: String, required: true },
    status: {
      type: String,
      required: true,
      default: "ACTIVE",
      enum: ["ACTIVE", "INACTIVE"],
    },
    email: {
      type: String,
      lowercase: true,
      required: true,
    },
    password: { type: String, trim: true, required: true },
    gender: { type: String, required: true },
    mobile: { type: String, required: true },
    dob: { type: Date, default: Date.now },
    address: {
      landmark: {
        addressSiteName: { type: String },
        floorNumber: { type: Number },
        streetName: { type: String },
        streetNumber: { type: Number },
      },
      district: { type: String },
      postalCode: { type: String },
      town: { type: String },
      state: { type: String },
      country: { type: String },
    },
    picture: { type: String },
  },
  {
    timestamps: true,
  }
);

SubscriberSchema.pre("save", async function (next) {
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

SubscriberSchema.methods.isValidPassword = async function (password: string) {
  try {
    return await bcrypt.compare(password, this.password);
  } catch (error) {
    console.log(error);
  }
};

const Subscriber = mongoose.model(
  "Subscriber",
  SubscriberSchema,
  "subscribers"
);

export default Subscriber;
