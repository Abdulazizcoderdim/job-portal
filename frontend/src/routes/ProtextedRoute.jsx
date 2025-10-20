import { Outlet } from "react-router-dom";

const ProtextedRoute = ({ requiredRole }) => {
  return <Outlet />;
};

export default ProtextedRoute;
