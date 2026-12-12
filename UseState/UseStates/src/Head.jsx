import { useState } from "react";

function Head() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    dob: "",
    register: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  return (
    <div className="page">
      <div className="card">
        <div className="card-header">
          <img className="card-logo" src="/logoa.jpg" alt="Logo" />
          <p className="card-badge">Student Portal</p>
          <h1 className="card-title">Registration Form</h1>
          <p className="card-subtitle">Please fill in your details below.</p>
        </div>

        <form className="card-form">
          <label className="field">
            <span className="field-label">Full Name</span>
            <input
              className="field-input"
              type="text"
              name="name"
              onChange={handleChange}
              value={formData.name}
              placeholder="Enter your name"
            />
          </label>

          <label className="field">
            <span className="field-label">Email Address</span>
            <input
              className="field-input"
              type="email"
              name="email"
              onChange={handleChange}
              value={formData.email}
              placeholder="Enter your email ID"
            />
          </label>

          <label className="field">
            <span className="field-label">Register Number</span>
            <input
              className="field-input"
              type="text"
              name="register"
              onChange={handleChange}
              value={formData.register}
              placeholder="Enter your register number"
            />
          </label>

          <label className="field">
            <span className="field-label">Date of Birth</span>
            <input
              className="field-input"
              type="date"
              name="dob"
              onChange={handleChange}
              value={formData.dob}
            />
          </label>
          <button aria-setsize={50}>SUBMIT</button>
        </form>
      </div>
    </div>
  );
}

export default Head;
