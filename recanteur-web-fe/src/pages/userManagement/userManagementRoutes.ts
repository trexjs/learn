import KothakarList from "./kothakar";
import ManagerList from "./manager";

export const userManagementRoutes = [
  {
    path: "/manager",
    element: ManagerList,
  },
  {
    path: "/kothakar",
    element: KothakarList,
  },
];
