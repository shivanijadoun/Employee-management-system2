import { Navigate, Outlet } from "react-router-dom";

import Login from "./pages/Login.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import EmployeeDashboard from "./pages/EmployeeDashboard.jsx";
import AdminSummary from "../src/components/dashboard/AdminSummary.jsx";
import DepartmentList from "./components/departments/DepartmentList.jsx";
import PrivateRoute from "./utils/PrivateRoute.jsx";
import RoleBaseRoute from "./utils/RoleBaseRoute.jsx";
import AddDepartment from "./components/departments/AddDepartment.jsx";

export const routes = [
  {
    path: "/",
    element: <Navigate to="/admin-dashboard" />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/admin-dashboard",
    element: (
      <PrivateRoute>
        <RoleBaseRoute requiredRole={["admin"]}>
          <AdminDashboard />
        </RoleBaseRoute>
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: <AdminSummary />,
      },
      {
        path: "/admin-dashboard/departments",
        element: <DepartmentList />,
      },
      {
        path: "/admin-dashboard/add-department",
        element: <AddDepartment />,
      },
    ],
  },
  {
    path: "/employee-dashboard",
    element: (
      <PrivateRoute>
        <RoleBaseRoute requiredRole={["employee"]}>
          <EmployeeDashboard />
        </RoleBaseRoute>
      </PrivateRoute>
    ),
  },
];

function App() {
  return <Outlet />;
}

export default App;
