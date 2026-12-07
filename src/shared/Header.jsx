import { Link, NavLink } from "react-router";
import Container from "./Container";
import useAuth from "../hooks/useAuth";
import { FaShoppingCart } from "react-icons/fa";
import useCartData from "../hooks/useCartData";
import useAdminRole from "../hooks/useAdminRole";

const Header = () => {
  const { user, signOutUser } = useAuth();
  const [isAdmin] = useAdminRole();
  const [cartData] = useCartData();

  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/menu">Menu</NavLink>
      </li>
      <li>
        <NavLink to="/shop/offered">Shop</NavLink>
      </li>
      <li>
        <NavLink to="/dashboard">
          <FaShoppingCart size={20}></FaShoppingCart>
          <div className="badge badge-sm badge-secondary">
            {cartData.length}
          </div>
        </NavLink>
      </li>
      {user && isAdmin && (
        <li>
          <NavLink to="/dashboard/admin/home">Admin Dashboard</NavLink>
        </li>
      )}
      {user && !isAdmin && (
        <li>
          <NavLink to="/dashboard/user/home">User Dashboard</NavLink>
        </li>
      )}
    </>
  );

  const handleSignOutUser = async () => {
    try {
      await signOutUser();
      console.log("Logout successful");
    } catch (error) {
      console.log("Logout failed:", error);
    }
  };

  return (
    <div className="fixed top-0 z-50 w-full bg-black/30 text-white">
      <Container>
        <div className="navbar">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  aria-label="Menu"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex={-1}
                className="menu menu-sm dropdown-content bg-base-300 text-black rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                {links}
              </ul>
            </div>
            <Link to="/" className="btn btn-soft text-xl">
              Bistro Boss
            </Link>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal items-center px-1">{links}</ul>
          </div>
          <div className="navbar-end">
            {user ? (
              <div className="flex gap-2 items-center justify-center">
                <h2 className="text-xl font-semibold">{user?.displayName}</h2>
                <button
                  onClick={handleSignOutUser}
                  className="btn btn-soft"
                  type="button"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link className="btn btn-soft" to="/login">
                Login
              </Link>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Header;
