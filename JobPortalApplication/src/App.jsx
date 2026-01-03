
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import JobDetails from "./pages/JobDetails";
import ApplicationForm from "./components/ApplicationForm";
import ApplicationList from "./pages/ApplicationList";
import ApplicationSummary from "./components/ApplicationSummary";
import Profile from "./pages/Profile";
import Header from "./components/Header";
import { useSelector } from "react-redux";

const SummaryWrapper = () => {
  const id = Number(window.location.pathname.split("/").pop());
  const app = useSelector((state) =>
    state.applications.list.find((a) => a.id === id)
  );
  return <ApplicationSummary application={app} />;
};

const App = () => {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/job/:id" element={<JobDetails />} />
        <Route path="/apply/:id" element={<ApplicationForm />} />
        <Route path="/applications" element={<ApplicationList />} />
        <Route path="/applications/:id" element={<SummaryWrapper />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
