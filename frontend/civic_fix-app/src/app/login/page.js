"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import API from "../../lib/api";
export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/login", formData);

      const { token, user } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/dashboard");
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="loginPremiumPage">

      {/* LEFT VISUAL PANEL */}

      <section className="loginVisualPanel">

        <Link href="/" className="loginBrand">
          <span className="loginBrandIcon">⌂</span>

          <span className="loginBrandText">
            Civic<span>Fix</span>
            <small>BETTER COMMUNITIES, TOGETHER</small>
          </span>
        </Link>

        <div className="loginVisualContent">

          <span className="loginVisualTag">
            <span></span>
            WELCOME TO CIVICFIX
          </span>

          <h1>
            Your Voice.
            <br />
            Your Community.
            <br />
            <span>Your Impact.</span>
          </h1>

          <p>
            Every positive change begins with people who care.
            Sign in to stay connected, manage your reports and
            help build a better neighborhood.
          </p>

          <div className="loginBenefits">

            <div>
              <span>✓</span>
              <p>Access your submitted reports</p>
            </div>

            <div>
              <span>✓</span>
              <p>Follow progress and status updates</p>
            </div>

            <div>
              <span>✓</span>
              <p>Be part of a better community</p>
            </div>

          </div>

          <div className="loginQuote">
            <span>“</span>
            <p>
              Better communities are built when every voice
              gets an opportunity to be heard.
            </p>
          </div>

        </div>

        <div className="loginVisualFooter">
          <span>© 2026 CivicFix</span>
          <span>Building Better Communities Together.</span>
        </div>

        <div className="loginDecorCircle loginDecorOne"></div>
        <div className="loginDecorCircle loginDecorTwo"></div>

      </section>

      {/* RIGHT FORM PANEL */}

      <section className="loginFormPanel">

        <div className="loginFormWrapper">

          <Link href="/" className="loginMobileBrand">
            Civic<span>Fix</span>
          </Link>

          <div className="loginFormTop">

            <span className="loginFormEyebrow">
              ACCOUNT ACCESS
            </span>

            <h2>Welcome Back<span>.</span></h2>

            <p>
              We're glad to have you back. Enter your
              credentials to access your account.
            </p>

          </div>

          {error && (
            <div className="loginAlert">
              <span>!</span>
              {error}
            </div>
          )}

          <form
            className="loginPremiumForm"
            onSubmit={handleSubmit}
          >

            <div className="loginInputGroup">

              <label htmlFor="email">
                Email Address
              </label>

              <div className="loginInputWrapper">
                <span className="loginInputIcon">✉</span>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

            </div>

            <div className="loginInputGroup">

              <label htmlFor="password">
                Password
              </label>

              <div className="loginInputWrapper">
                <span className="loginInputIcon">⌑</span>

                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="passwordToggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

            </div>

            <button
              type="submit"
              className="loginSubmitButton"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In to Your Account"}
              {!loading && <span>→</span>}
            </button>

          </form>

          <div className="loginRegisterPrompt">
            Don't have an account?
            <Link href="/register">Create Account</Link>
          </div>

          <Link href="/" className="loginBackHome">
            ← Back to Home
          </Link>

          <div className="loginSecurityNote">
            <span>✓</span>
            Your community journey starts here.
          </div>

        </div>

      </section>

    </main>
  );
}
