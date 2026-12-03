import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { logout, user } = useAuth();
  return (
    <nav className="site-nav">
      <Link className="nav-brand" to="/">Quick Bite<span> / EATS</span></Link>
      <div className="nav-links">
        {user ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/restaurants">Restaurants</Link>
            <Link to="/cart">Cart</Link>
            {user.role === "admin" && (
              <>
                <Link to="/admin/category">Categories</Link>
                <Link to="/admin/create/category">Create Category</Link>
                <Link to="/admin/users">Users</Link>
                <Link to="/admin/restaurants">Approvals</Link>
              </>
            )}
            <button onClick={logout}>Sign Out</button>
          </>
        ) : (
          <>
            <Link to="/sign-up">Sign Up</Link>
            <Link to="/sign-in">Sign In</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
