import mongoose, { ObjectId } from "mongoose";
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
dayjs.extend(utc);
dayjs.extend(timezone);

const { Schema } = mongoose;

const ClusterSchema = new Schema(
  {
    admin_id: { type: Schema.Types.ObjectId, ref: "Admin" },
    name: { type: String, required: true, unique: true },
    mobile: { type: Number, required: true },
    location: { type: String, required: true },
    logo: {
      type: String,
      default:
        "https://dhcoreclientimages.s3.ap-south-1.amazonaws.com/acc-be/organization/logo1702273481352bcZxs.png",
    },
    contact_person_name: { type: String, required: true },
    status: {
      type: String,
      required: true,
      default: "ACTIVE",
      enum: ["ACTIVE", "INACTIVE"],
    },
    // associated_managers: [
    //   {
    //     _id: false,
    //     cluster_id: { type: Schema.Types.ObjectId, ref: "Cluster" },
    //     manager_id: { type: Schema.Types.ObjectId, ref: "Manager" },
    //   },
    // ],
    // associated_kotahkars: [
    //   {
    //     _id: false,
    //     kotahkar_id: { type: Schema.Types.ObjectId, ref: "Kotahkar" },
    //   },
    // ],
    associated_managers: [{ type: Schema.Types.ObjectId, ref: "Manager" }],
    associated_kothakars: [{ type: Schema.Types.ObjectId, ref: "Kothakar" }],
    expiry_plan: {
      type: String,
      required: true,
      default: 1,
      enum: [1, 3, 6, 12], // in months
    },
    expiry_date: { type: String },
  },
  {
    timestamps: true,
  }
);

const Cluster = mongoose.model<any>("Cluster", ClusterSchema, "cluster");

export default Cluster;
