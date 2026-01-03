import { useParams, useNavigate } from "react-router-dom";
import jobs from "../data/jobs";
import "../app.css";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = jobs.find((j) => j.id === Number(id));

  return (
    <div className="container">
      <div className="card">
        <h2>{job.title}</h2>
        <p><strong>Company:</strong> {job.company}</p>
        <p><strong>Salary:</strong> {job.salary}</p>
        <p><strong>Description:</strong> {job.description}</p>
        <p><strong>Requirements:</strong> {job.requirements}</p>

        <button className="btn" onClick={() => navigate(`/apply/${job.id}`)}>
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default JobDetails;
