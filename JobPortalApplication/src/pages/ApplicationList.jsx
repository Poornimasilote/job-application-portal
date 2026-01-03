import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "../app.css";

const ApplicationList = () => {
  const apps = useSelector((state) => state.applications.list);

  return (
    <div className="container">
      <h2>Submitted Applications</h2>

      {apps.map((app) => (
        <div key={app.id} className="card">
          <h3>{app.name}</h3>
          <p>Job ID: {app.jobId}</p>
          <Link to={`/applications/${app.id}`} className="btn">
            View
          </Link>
        </div>
      ))}
    </div>
  );
};

export default ApplicationList;
