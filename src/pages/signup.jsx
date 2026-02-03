import { useState } from "react";
import InputField from "./components/InputField";
import Button from "../components/Button";
import { isValidEmail, isValidPassword, isValidName } from "../utils/validations";
import "../styles/auth.css";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!isValidName(form.name)) newErrors.name = "Name is required";
    if (!isValidEmail(form.email)) newErrors.email = "Invalid email";
    if (!isValidPassword(form.password)) newErrors.password = "Password too short";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Signup Successful");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Signup</h2>

        <InputField
          label="Name"
          type="text"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />

        <InputField
          label="Email"
          type="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        <InputField
          label="Password"
          type="password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />

        <Button text="Signup" />
      </form>
    </div>
  );
};

export default Signup;