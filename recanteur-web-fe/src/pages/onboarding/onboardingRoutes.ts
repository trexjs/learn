import OnboardKothakar from "./onboardKothakar";
import OnboardManager from "./onboardManager";

export const onboardingRoutes = [
  {
    path: "/onboard/manager",
    element: OnboardManager,
  },
  {
    path: "/onboard/kothakar",
    element: OnboardKothakar,
  },
];
