import { LoginForm } from "@/pages/auth/LoginForm";
import { Route, Routes } from "react-router-dom";
import PrivateRoutes from "./PrivateRoutes";
import { customRouteConfig } from "./customRouteConfig";

const CustomRoutes = () => {
  return (
    <Routes>
      <Route element={<PrivateRoutes />}>
        {customRouteConfig.map(
          (ele: { path: string; element: any }, idx: number) => (
            <Route key={idx} path={ele.path} Component={ele.element} />
          )
        )}
      </Route>
      <Route path="/login" element={<LoginForm />} />
    </Routes>
  );
};

export default CustomRoutes;
