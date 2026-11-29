import { Navigate, useLocation } from "react-router";
import useAdminRole from "../hooks/useAdminRole";
import useAuth from "../hooks/useAuth";

const AdminRoute = ({ children }) => {
  // step1: useAuth, useAdminRole, useLocation hooks
  const { user, loading } = useAuth();
  const [isAdmin, isAdminPending] = useAdminRole();
  const location = useLocation();

  //step2: loading & user state handle
  if (loading || isAdminPending) {
    return <progress className="progress w-56"></progress>;
  }

  if (user && isAdmin) {
    return children;
  }
  // step3: navigate to location & state
  return <Navigate to="/login" state={{ from: location }} replace></Navigate>;
};

export default AdminRoute;
