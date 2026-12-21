import { profileRoutes } from "@/pages/Profile/profileRoutes";
import { clusterRoutes } from "@/pages/cluster/clusterRoutes";
import { cmsRoutes } from "@/pages/cms/cms-routes";
import Home from "@/pages/home";
import { onboardingRoutes } from "@/pages/onboarding/onboardingRoutes";
import { userManagementRoutes } from "@/pages/userManagement/userManagementRoutes";

export const customRouteConfig = [
  {
    path: "/",
    element: Home,
  },
  {
    path: "/dashboard-overview",
    element: Home,
  },
  ...cmsRoutes,
  ...clusterRoutes,
  ...onboardingRoutes,
  ...userManagementRoutes,
  ...profileRoutes,
];
