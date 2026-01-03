import jobs from "../data/jobs";
import JobCard from "../components/JobCard";
import "../app.css";

const Home = () => (
  <div className="container">
    <h2>Available Jobs</h2>
    {jobs.map(job => (
      <JobCard key={job.id} job={job} />
    ))}
  </div>
);

export default Home;
