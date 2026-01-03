import { useNavigate } from "react-router-dom";

const ApplicationSummary = ({ application }) => {
  const navigate = useNavigate();

  if (!application) {
    return <p>Application not found.</p>;
  }

  return (
    <div className="container">
      <div className="card">

        <h2>Application Submitted Successfully!</h2>
        <p>You can edit your application anytime.</p>
        <hr style={{ margin: "12px 0" }} />
        
        <h2>Application Summary</h2>

        <p><strong>Name:</strong> {application.name}</p>
        <p><strong>Email:</strong> {application.email}</p>
        <p><strong>Phone:</strong> {application.phone}</p>
        <p><strong>Experience:</strong> {application.experience}</p>
        <p><strong>Skills:</strong> {application.skills.join(", ")}</p>
        <p><strong>Cover Letter:</strong> {application.coverLetter}</p>
        <p><strong>Start Date:</strong> {application.startDate}</p>

        <button className="btn" onClick={() => navigate(`/apply/${application.jobId}`)}>
          Edit Application
        </button>
      </div>
    </div>
  );
};

export default ApplicationSummary;
