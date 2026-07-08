import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck, UserRound } from "lucide-react";
import showToast from "../utils/toast";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [page, setPage] = useState("login");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (searchParams.get("mode") === "register") {
      setPage("register");
    }
  }, [searchParams]);

  const loginUser = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("user", JSON.stringify(res.data.user));
      showToast("Login Successful", "success");
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      showToast("Login Failed", "error");
    }
  };

  const createAccount = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        phone,
        password,
      });

      showToast("Account Created", "success");
      setPage("login");
    } catch (error) {
      console.log(error);
      showToast("Register Failed", "error");
    }
  };

  const resetPassword = async () => {
    if (newPassword !== confirmPassword) {
      showToast("Passwords do not match", "error");
      return;
    }

    try {
      const res = await axios.put("http://localhost:5000/api/auth/reset-password", {
        email,
        newPassword,
      });

      showToast(res.data.message, "success");
      setNewPassword("");
      setConfirmPassword("");
      setPage("login");
    } catch (error) {
      console.log(error.response?.data || error);
      showToast(error.response?.data?.message || "Reset Failed", "error");
    }
  };

  return (
    <div className="login-shell">
      <div className="login-hero">
        <div className="hero-badge">HROS</div>
        <h1>People-first HR, beautifully managed.</h1>
        <p>Bring attendance, leave, payroll and employee records into one secure workspace.</p>

        <div className="hero-card">
          <div className="hero-row">
            <ShieldCheck size={20} />
            <span>Protected admin access</span>
          </div>
          <div className="hero-row">
            <UserRound size={20} />
            <span>Streamlined employee management</span>
          </div>
          <div className="hero-row">
            <Mail size={20} />
            <span>Real-time updates across HR workflows</span>
          </div>
        </div>
      </div>

      <div className="login-card">
        <div className="auth-header">
          <div className="auth-pill">Enterprise HR Access</div>
          <h2>{page === "login" ? "Welcome back" : page === "register" ? "Create account" : "Reset password"}</h2>
          <p>{page === "login" ? "Sign in to continue to your dashboard" : page === "register" ? "Set up your HR workspace" : "Choose a new password to get back in"}</p>
        </div>

        <div className="auth-tabs">
          <button className={page === "login" ? "active" : ""} onClick={() => setPage("login")}>Login</button>
          <button className={page === "register" ? "active" : ""} onClick={() => setPage("register")}>Create account</button>
          <button className={page === "forgot" ? "active" : ""} onClick={() => setPage("forgot")}>Forgot</button>
        </div>

        {page === "login" && (
          <>
            <label className="auth-input-group">
              <Mail size={18} />
              <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>

            <label className="auth-input-group">
              <Lock size={18} />
              <input type={showPassword ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
              <button type="button" className="icon-button" onClick={() => setShowPassword((prev) => !prev)}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </label>

            <button className="auth-btn" onClick={loginUser}>
              Sign in
              <ArrowRight size={18} />
            </button>
          </>
        )}

        {page === "register" && (
          <>
            <label className="auth-input-group">
              <UserRound size={18} />
              <input placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
            </label>

            <label className="auth-input-group">
              <Mail size={18} />
              <input placeholder="Phone number" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </label>

            <label className="auth-input-group">
              <Mail size={18} />
              <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>

            <label className="auth-input-group">
              <Lock size={18} />
              <input type={showPassword ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
              <button type="button" className="icon-button" onClick={() => setShowPassword((prev) => !prev)}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </label>

            <button className="auth-btn" onClick={createAccount}>
              Create account
              <ArrowRight size={18} />
            </button>
          </>
        )}

        {page === "forgot" && (
          <>
            <label className="auth-input-group">
              <Mail size={18} />
              <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>

            <label className="auth-input-group">
              <Lock size={18} />
              <input type={showNewPassword ? "text" : "password"} placeholder="New password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
              <button type="button" className="icon-button" onClick={() => setShowNewPassword((prev) => !prev)}>
                {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </label>

            <label className="auth-input-group">
              <Lock size={18} />
              <input type={showConfirmPassword ? "text" : "password"} placeholder="Confirm password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
              <button type="button" className="icon-button" onClick={() => setShowConfirmPassword((prev) => !prev)}>
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </label>

            <button className="auth-btn" onClick={resetPassword}>
              Update password
              <ArrowRight size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Login;
