import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import "../app.css";

const Profile = () => {
  const { user, updateUser } = useContext(UserContext);

  const handleChange = (e) => {
    updateUser({ ...user, [e.target.name]: e.target.value });
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Profile</h2>

        <div className="input-group">
          <label>Name</label>
          <input name="username" value={user.username} onChange={handleChange} />
        </div>

        <div className="input-group">
          <label>Email</label>
          <input name="email" value={user.email} onChange={handleChange} />
        </div>
      </div>
    </div>
  );
};

export default Profile;
