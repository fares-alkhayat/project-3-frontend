import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { logout, user } = useAuth();
  return (
    
    <nav className="site-nav">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
      <link href="https://fonts.googleapis.com/css2?family=Audiowide&display=swap" rel="stylesheet"></link>
      <Link className="nav-brand" to='/'>After Hours<span> / EATS</span></Link>
      {user 
      ? 
      (<>
      <Link to='/dashboard'>Dashboard</Link>
      <Link to='/restaurants'>Restaurants</Link>
      <button onClick={logout}>Sign Out</button>
      </>) : 
      (<>
        <Link to='/sign-up'>Sign Up</Link>
        <Link to='/sign-in'>Sign In</Link>
      </>)}
             {user?.role === "admin" ? (
        <div>
          <Link to="/admin/category">categories</Link>
          <Link to="/admin/create/category">Create a category</Link>
          <Link to="/admin/users">Users</Link>
          <Link to="/admin/restaurants">Restaurants</Link>
        </div>
      ) : null}

    </nav>
  );
}

export default Navbar;
