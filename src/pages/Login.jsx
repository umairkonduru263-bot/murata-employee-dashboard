import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    mobile: "",
  });

  const [errors, setErrors] = useState({});
  const timestamp = new Date().toLocaleString();

  const validate = () => {
    const newErrors = {};
    const nameRegex = /^[A-Za-z ]+$/;

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    } else if (form.name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    } else if (!nameRegex.test(form.name)) {
      newErrors.name = "Only alphabets and spaces allowed";
    }

    if (!form.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^\d{10}$/.test(form.mobile)) {
      newErrors.mobile = "Mobile number must be exactly 10 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      localStorage.setItem("userName", form.name);
      localStorage.setItem("loginTime", new Date().toISOString());
      navigate("/dashboard");
    }
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2>Murata Login</h2>

        <label>Name</label>
        <input
          type="text"
          value={form.name}
          placeholder="Enter your name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <label>Mobile Number</label>
        <input
          type="text"
          value={form.mobile}
          placeholder="Enter mobile number"
          maxLength="10"
          onChange={(e) =>
            setForm({ ...form, mobile: e.target.value.replace(/\D/g, "") })
          }
        />
        {errors.mobile && <p className="error">{errors.mobile}</p>}

        <label>Current Timestamp</label>
        <input type="text" value={timestamp} readOnly />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;