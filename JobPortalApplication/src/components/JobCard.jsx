import { Link } from "react-router-dom";

const JobCard = ({ job }) => (
  <div className="card">
    <h3>{job.title}</h3>
    <p>{job.company}</p>
    <Link to={`/job/${job.id}`} className="btn">
      View Details
    </Link>
  </div>
);

export default JobCard;
