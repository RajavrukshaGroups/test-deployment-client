import React, { useState } from "react";

// const API_URL = "http://localhost:3500/contact";
const API_URL = "http://server.bouncyboxstudio.in/contact";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

const HomeComponent = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const validate = (values) => {
    const errs = {};

    if (!values.name.trim()) errs.name = "Name is required.";
    if (!values.phone.trim()) errs.phone = "Phone is required.";
    else if (!/^\+?[0-9]{7,15}$/.test(values.phone.trim()))
      errs.phone = "Enter a valid phone number (digits only, optional +).";

    if (!values.email.trim()) errs.email = "Email is required.";
    else if (
      !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(
        values.email.trim()
      )
    )
      errs.email = "Enter a valid email address.";

    if (!values.message.trim()) errs.message = "Message is required.";

    return errs;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    setSuccessMsg("");
    setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setErrorMsg("");

    const validation = validate(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setLoading(true);

    try {
      const resp = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // include credentials only if backend requires cookies/auth:
        // credentials: "include",
        body: JSON.stringify(form),
      });

      const data = await resp.json();

      if (!resp.ok) {
        // show backend error message if available
        const msg = data?.message || "Failed to submit contact details.";
        throw new Error(msg);
      }

      setSuccessMsg(data?.message || "Contact details saved successfully.");
      setForm(initialForm);
      setErrors({});
    } catch (err) {
      console.error("Contact submit error:", err);
      setErrorMsg(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Contact Us</h1>

      <form onSubmit={handleSubmit} style={styles.form} noValidate>
        <label style={styles.label}>
          Name
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            style={styles.input}
            placeholder="Your name"
            required
          />
          {errors.name && <div style={styles.errText}>{errors.name}</div>}
        </label>

        <label style={styles.label}>
          Phone
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            style={styles.input}
            placeholder="+919876543210"
            required
          />
          {errors.phone && <div style={styles.errText}>{errors.phone}</div>}
        </label>

        <label style={styles.label}>
          Email
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            style={styles.input}
            placeholder="name@example.com"
            required
          />
          {errors.email && <div style={styles.errText}>{errors.email}</div>}
        </label>

        <label style={styles.label}>
          Message
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            style={{ ...styles.input, height: 120 }}
            placeholder="How can we help you?"
            required
          />
          {errors.message && <div style={styles.errText}>{errors.message}</div>}
        </label>

        <div style={styles.row}>
          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>
        </div>

        {successMsg && <div style={styles.success}>{successMsg}</div>}
        {errorMsg && <div style={styles.error}>{errorMsg}</div>}
      </form>
    </div>
  );
};

/* Basic inline styles - feel free to replace with Tailwind / CSS files */
const styles = {
  container: {
    maxWidth: 680,
    margin: "40px auto",
    padding: 20,
    borderRadius: 8,
    boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial',
  },
  heading: {
    marginBottom: 20,
    textAlign: "center",
  },
  form: {
    display: "grid",
    gap: 12,
  },
  label: {
    display: "flex",
    flexDirection: "column",
    fontSize: 14,
  },
  input: {
    marginTop: 6,
    padding: "10px 12px",
    borderRadius: 6,
    border: "1px solid #d0d7de",
    fontSize: 14,
    outline: "none",
  },
  errText: {
    color: "#b00020",
    marginTop: 6,
    fontSize: 13,
  },
  row: {
    display: "flex",
    justifyContent: "flex-end",
  },
  button: {
    background: "#111827",
    color: "#fff",
    padding: "10px 16px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    fontSize: 14,
  },
  success: {
    marginTop: 12,
    color: "#064e3b",
    background: "#ecfdf5",
    padding: 10,
    borderRadius: 6,
  },
  error: {
    marginTop: 12,
    color: "#7f1d1d",
    background: "#fff1f2",
    padding: 10,
    borderRadius: 6,
  },
};

export default HomeComponent;
