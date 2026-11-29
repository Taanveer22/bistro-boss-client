import { Navigate, useLocation } from "react-router";
import useAuth from "../hooks/useAuth";

const PrivateRoute = ({ children }) => {
  //step1: useAuth, useLocation hooks
  const { user, loading } = useAuth();
  const location = useLocation();

  //step2: loading & user state handle
  if (loading) {
    return <progress className="progress w-56"></progress>;
  }

  if (user) {
    return children;
  }

  // step3: navigate to location & state
  return <Navigate to="/login" state={{ from: location }} replace></Navigate>;
};

export default PrivateRoute;
