import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user"
  });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const { data } = await api.post("/auth/register", form);
      login(data);
      navigate(data.role === "admin" ? "/admin" : data.role === "owner" ? "/owner" : "/locations");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Registration failed");
    }
  };

  return (
    <section className="auth-simple">
      <form className="auth-simple__card" onSubmit={handleSubmit}>
        <p className="section-kicker">Register</p>
        <h1>Create your account</h1>
        {error && <p className="message message--error">{error}</p>}

        <label className="field">
          <span>Name</span>
          <input name="name" onChange={handleChange} required />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" onChange={handleChange} required />
        </label>
        <label className="field">
          <span>Password</span>
          <input name="password" type="password" onChange={handleChange} required />
        </label>
        <label className="field">
          <span>Role</span>
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="user">User</option>
            <option value="owner">Parking Owner</option>
            <option value="admin">Admin</option>
          </select>
        </label>

        <button className="button" type="submit">
          Register
        </button>
        <p className="helper-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </section>
  );
}

export default RegisterPage;
