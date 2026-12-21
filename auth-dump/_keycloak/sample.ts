import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
dayjs.extend(utc);
dayjs.extend(timezone);

const user = "3";
const createdDate = dayjs().tz("Asia/Kolkata").format("YYYY-MM-DD");
const seletectedDate = dayjs()
  .add(parseInt(user), "month")
  .tz("Asia/Kolkata")
  .format("YYYY-MM-DD");

console.log("today", createdDate);
console.log("seletected day", seletectedDate);
