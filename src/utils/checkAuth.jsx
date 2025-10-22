import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { info } = useSelector(state => state.auth);
  const isOK = localStorage.getItem("isOK") === "true";
  const isAuth = info?.data || isOK;
  if (!isAuth) {
    localStorage.clear();
    return <Navigate to="/signin" replace />;
  }

  return children;
};

export default ProtectedRoute;
