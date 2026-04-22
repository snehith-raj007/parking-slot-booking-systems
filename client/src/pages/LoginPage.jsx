import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const { data } = await api.post("/auth/login", form);
      login(data);
      navigate(data.role === "admin" ? "/admin" : data.role === "owner" ? "/owner" : "/locations");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Login failed");
    }
  };

  return (
    <section className="auth-simple">
      <form className="auth-simple__card" onSubmit={handleSubmit}>
        <p className="section-kicker">Login</p>
        <h1>Welcome back</h1>
        {error && <p className="message message--error">{error}</p>}

        <label className="field">
          <span>Email</span>
          <input name="email" type="email" onChange={handleChange} required />
        </label>
        <label className="field">
          <span>Password</span>
          <input name="password" type="password" onChange={handleChange} required />
        </label>

        <button className="button" type="submit">
          Login
        </button>
        <p className="helper-text">
          New user? <Link to="/register">Create account</Link>
        </p>
      </form>
    </section>
  );
}

export default LoginPage;
