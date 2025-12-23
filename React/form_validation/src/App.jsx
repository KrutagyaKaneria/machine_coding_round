import { useState } from "react";

function UltraForm() {
  const [formdata, setformdata] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handle = (e) => {
    const { name, value } = e.target;

    setformdata({
      ...formdata,
      [name]: value,
    });

    // Clear error while typing
    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const validation = () => {
    let newerror = {};

    if (!formdata.email) {
      newerror.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formdata.email)) {
      newerror.email = "Invalid email format";
    }

    if (!formdata.password) {
      newerror.password = "Password is required";
    } else if (formdata.password.length < 6) {
      newerror.password = "Password must be at least 6 characters";
    }

    setErrors(newerror);
    return Object.keys(newerror).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validation()) {
      alert("Form submitted successfully");
      console.log(formdata);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto" }}>
      <h2>Login Form</h2>

      <form onSubmit={handleSubmit}>
        {/* Email */}
        <div style={{ marginBottom: "15px" }}>
          <input
            type="text"
            name="email"
            placeholder="Email"
            value={formdata.email}
            onChange={handle}
          />
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div style={{ marginBottom: "15px" }}>
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formdata.password}
            onChange={handle}
          />
          {errors.password && (
            <p style={{ color: "red" }}>{errors.password}</p>
          )}
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default UltraForm;
