import Sidebar from "@/components/sidebar";
import { Outlet, Navigate } from "react-router-dom";

const PrivateRoutes = () => {
  const accessToken = localStorage.getItem("accessToken");
  return accessToken ? (
    <Sidebar>
      <Outlet />
    </Sidebar>
  ) : (
    <Navigate to="/login?user=manager" />
  );
};

export default PrivateRoutes;
