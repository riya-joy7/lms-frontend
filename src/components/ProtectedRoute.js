import { Navigate } from "react-router-dom";

function ProtectedRoute({ children,allowedRoles}) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  if (!token) {
    return <Navigate to="/" />;
  }
if (allowedRoles && !allowedRoles.includes(Number(role))) {
   const redirectByRole = () => {
  if (role == 1) return "/admin";
  if (role == 2) return "/instructor";
  return "/dashboard";
};

return <Navigate to={redirectByRole()} />;
  }
  return children;
}

export default ProtectedRoute;