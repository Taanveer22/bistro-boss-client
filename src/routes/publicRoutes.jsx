import Root from "../layouts/Root";
import { createBrowserRouter } from "react-router";
import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import HomePage from "../pages/HomePage";
import MenuPage from "../pages/MenuPage";
import ShopPage from "../pages/ShopPage";
import Dashboard from "../layouts/Dashboard";
import MyCart from "../components/user/MyCart";
import PrivateRoute from "./PrivateRoute";
import AllUsers from "../components/admin/AllUsers";
import AdminRoute from "./AdminRoute";
import UserHome from "../components/user/UserHome";
import AdminHome from "../components/admin/AdminHome";
import AddItems from "../components/admin/AddItems";
import ManageItems from "../components/admin/ManageItems";
import UpdateItem from "../components/admin/UpdateItem";
import MyPayment from "../components/user/MyPayment";
import PaymentHistory from "../components/user/PaymentHistory";

const publicRoutes = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        element: <HomePage></HomePage>,
      },
      {
        path: "menu",
        element: <MenuPage></MenuPage>,
      },
      {
        path: "shop/:menuCategory",
        element: <ShopPage></ShopPage>,
      },
      {
        path: "login",
        element: <Login></Login>,
      },
      {
        path: "signup",
        element: <SignUp></SignUp>,
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <Dashboard />
      </PrivateRoute>
    ),
    children: [
      {
        path: "user/home",
        element: <UserHome></UserHome>,
      },
      {
        path: "user/myCart",
        element: <MyCart></MyCart>,
      },
      {
        path: "user/myPayment",
        element: <MyPayment></MyPayment>,
      },
      {
        path: "user/paymentHistory",
        element: <PaymentHistory></PaymentHistory>,
      },
      {
        path: "admin/home",
        element: (
          <AdminRoute>
            <AdminHome></AdminHome>
          </AdminRoute>
        ),
      },
      {
        path: "admin/allUsers",
        element: (
          <AdminRoute>
            <AllUsers></AllUsers>
          </AdminRoute>
        ),
      },
      {
        path: "admin/addItems",
        element: (
          <AdminRoute>
            <AddItems></AddItems>
          </AdminRoute>
        ),
      },
      {
        path: "admin/manageItems",
        element: (
          <AdminRoute>
            <ManageItems></ManageItems>
          </AdminRoute>
        ),
      },
      {
        path: "admin/UpdateItem/:id",
        element: (
          <AdminRoute>
            <UpdateItem></UpdateItem>
          </AdminRoute>
        ),
      },
    ],
  },
]);

export default publicRoutes;
