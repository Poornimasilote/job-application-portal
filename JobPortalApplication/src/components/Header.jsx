import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const Header = () => {
  const { user } = useContext(UserContext);

  return (
    <header>
      <div className="container">
        <nav>
          <Link to="/">Jobs</Link>
          <Link to="/applications">Applications</Link>
          <Link to="/profile">Profile</Link>
        </nav>
        <p>{user.username} ({user.email})</p>
      </div>
    </header>
  );
};

export default Header;
