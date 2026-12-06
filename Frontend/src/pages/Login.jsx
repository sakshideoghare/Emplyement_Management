
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
} from "lucide-react";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("Admin");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email.trim() || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/login", {
        email: email.trim().toLowerCase(),
        password,
        role: role.toLowerCase(),
      });

      const { token, user } = response.data;

      // Store authentication details for this browser session
      sessionStorage.setItem("token", token);
      sessionStorage.setItem("user", JSON.stringify(user));

      // Redirect according to user role
      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/tasks");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-6xl min-h-[650px] bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-800 text-white p-12">
          <div>
            <div className="flex items-center gap-3">
              <div className="bg-white/15 p-3 rounded-xl">
                <BriefcaseBusiness size={25} />
              </div>
              <span className="text-2xl font-bold tracking-wide">
                WorkFlow
              </span>
            </div>

            <div className="mt-24">
              <p className="text-indigo-200 font-medium mb-4">
                WORK SMARTER. ACHIEVE MORE.
              </p>

              <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
                Manage your work.
                <br />
                Empower your team.
              </h1>

              <p className="mt-6 text-indigo-200 text-lg leading-relaxed max-w-md">
                A smarter way to manage employees, organize projects,
                track tasks and achieve your team goals.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              "Organize projects and tasks",
              "Track team performance",
              "Stay on top of deadlines",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 className="text-indigo-300" size={20} />
                <span className="text-indigo-100">{item}</span>
              </div>
            ))}

            <p className="pt-8 text-sm text-indigo-300">
              © 2026 WorkFlow. All rights reserved.
            </p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">
          <div className="w-full max-w-md">

            <div className="md:hidden flex items-center gap-2 mb-10">
              <div className="bg-indigo-600 text-white p-2 rounded-lg">
                <BriefcaseBusiness size={22} />
              </div>
              <span className="text-2xl font-bold text-slate-900">
                WorkFlow
              </span>
            </div>

            <div>
              <p className="text-sm font-semibold text-indigo-600">
                WELCOME BACK
              </p>

              <h2 className="text-3xl font-bold text-slate-900 mt-2">
                Sign in to your account
              </h2>

              <p className="text-slate-500 mt-3">
                Enter your details to access your workspace.
              </p>
            </div>

            {/* Role Selection */}
            <div className="mt-8">
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Sign in as
              </label>

              <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl">
                {["Admin", "Employee"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setRole(item);
                      setMessage("");
                    }}
                    className={`py-3 rounded-lg text-sm font-semibold transition ${
                      role === item
                        ? "bg-white text-indigo-700 shadow-sm"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="mt-7 space-y-5">

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    required
                    className="w-full pl-12 pr-4 py-3.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Password
                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      setMessage("Password recovery will be added later.")
                    }
                    className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                  >
                    Forgot password?
                  </button>
                </div>

                <div className="relative">
                  <Lock
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full pl-12 pr-12 py-3.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-indigo-600"
                />
                Remember me
              </label>

              {message && (
                <p className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-lg p-3">
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-indigo-200 transition"
              >
                {loading ? "Signing In..." : "Sign In"}
                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            <p className="text-center text-xs text-slate-400 mt-8">
              Secure access to your WorkFlow workspace
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
