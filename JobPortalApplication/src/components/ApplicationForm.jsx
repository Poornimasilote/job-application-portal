import { useParams, useNavigate } from "react-router-dom";
import FormStep from "./FormStep";
import useForm from "../hooks/useForm";
import { useDispatch, useSelector } from "react-redux";
import { addApplication, editApplication } from "../redux/applicationSlice";
import { useState } from "react";
import "../app.css";

const ApplicationForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const applications = useSelector(state => state.applications.list);
  const existing = applications.find(app => app.jobId === Number(id));

  const [step, setStep] = useState(1);
  const [skillInput, setSkillInput] = useState("");

  const validate = (values) => {
    const errors = {};

    if (step === 1) {
      if (!values.name) errors.name = "Name required";
      if (!values.email) errors.email = "Email required";
      if (!values.phone) errors.phone = "Phone required";
    }

    if (step === 2) {
      if (!values.experience) errors.experience = "Experience required";
    }

    return errors;
  };

  const handleSubmitForm = (values) => {
    const payload = {
      ...values,
      id: existing ? existing.id : Date.now(),
      jobId: Number(id),
    };

    existing
      ? dispatch(editApplication(payload))
      : dispatch(addApplication(payload));

    navigate(`/applications/${payload.id}`);
  };

  const {
    values,
    errors,
    handleChange,
    handleSubmit,
    addSkill,
    removeSkill,
  } = useForm(
    existing || {
      name: "",
      email: "",
      phone: "",
      experience: "",
      skills: [],
      coverLetter: "",
      startDate: "",
    },
    validate,
    handleSubmitForm
  );

  const nextStep = () => {
    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length === 0) {
      setStep(step + 1);
    } else {
      // show validation errors using the hook's internal handler
      handleSubmit();
    }
  };

  return (
    <div className="container">
      <h2>Job Application — Step {step}/3</h2>

      {step === 1 && (
        <FormStep>
          <div className="input-group">
            <label>Name</label>
            <input name="name" value={values.name} onChange={handleChange} />
            <p className="error">{errors.name}</p>
          </div>

          <div className="input-group">
            <label>Email</label>
            <input name="email" value={values.email} onChange={handleChange} />
            <p className="error">{errors.email}</p>
          </div>

          <div className="input-group">
            <label>Phone</label>
            <input name="phone" value={values.phone} onChange={handleChange} />
            <p className="error">{errors.phone}</p>
          </div>

          <button onClick={nextStep} className="btn">Next</button>
        </FormStep>
      )}

      {step === 2 && (
        <FormStep>
          <div className="input-group">
            <label>Years of Experience</label>
            <input
              name="experience"
              value={values.experience}
              onChange={handleChange}
            />
            <p className="error">{errors.experience}</p>
          </div>

          <div className="input-group">
            <label>Skills</label>
            <input
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
            />
            <button
              className="btn"
              onClick={() => {
                addSkill(skillInput);
                setSkillInput("");
              }}
            >
              Add Skill
            </button>
          </div>

          <div>
            {values.skills.map((skill) => (
              <span
                key={skill}
                className="skill-tag"
                onClick={() => removeSkill(skill)}
              >
                {skill} &times;
              </span>
            ))}
          </div>

          <div className="button-row">
            <button onClick={() => setStep(step - 1)} className="btn-secondary">Back</button>
            <button onClick={nextStep} className="btn">Next</button>
          </div>

        </FormStep>
      )}

      {step === 3 && (
        <FormStep>
          <div className="input-group">
            <label>Cover Letter</label>
            <textarea
              name="coverLetter"
              value={values.coverLetter}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="input-group">
            <label>Preferred Start Date</label>
            <input
              type="date"
              name="startDate"
              value={values.startDate}
              onChange={handleChange}
            />
          </div>

          <div className="button-row">
            <button onClick={() => setStep(step - 1)} className="btn-secondary">Back</button>
            <button onClick={handleSubmit} className="btn">Submit</button>
          </div>

        </FormStep>
      )}
    </div>
  );
};

export default ApplicationForm;
