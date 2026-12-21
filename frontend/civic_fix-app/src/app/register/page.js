"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import API from "../../lib/api";
export default function Register() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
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
    setSuccess("");
    setLoading(true);
    try {
      const response = await API.post("/auth/register", formData);
      setSuccess(response.data.message || "Registration successful!");
      setFormData({
        name: "",
        email: "",
        password: "",
      });
      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="registerPremiumPage">

      {/* LEFT VISUAL PANEL */}

      <section className="registerVisualPanel">

        <Link href="/" className="registerBrand">
          <span className="registerBrandIcon">⌂</span>

          <span className="registerBrandText">
            Civic<span>Fix</span>
            <small>BETTER COMMUNITIES, TOGETHER</small>
          </span>
        </Link>

        <div className="registerVisualContent">

          <span className="registerVisualTag">
            <span></span>
            YOUR COMMUNITY. YOUR VOICE.
          </span>

          <h1>
            Be Part of
            <br />
            Something
            <br />
            <span>Meaningful.</span>
          </h1>

          <p>
            Join a community that believes every neighborhood
            deserves attention. Your voice can help turn local
            concerns into meaningful improvements.
          </p>

          <div className="registerBenefits">

            <div>
              <span>✓</span>
              <p>Report neighborhood issues easily</p>
            </div>

            <div>
              <span>✓</span>
              <p>Track your reports and their progress</p>
            </div>

            <div>
              <span>✓</span>
              <p>Stay connected with your community</p>
            </div>

          </div>

          <div className="registerImpactCard">
            <span className="registerImpactIcon">✦</span>
            <div>
              <strong>Every Voice Matters</strong>
              <p>One report can be the beginning of positive change.</p>
            </div>
          </div>

        </div>

        <div className="registerVisualFooter">
          <span>© 2026 CivicFix</span>
          <span>Building Better Communities Together.</span>
        </div>

        <div className="registerDecorCircle registerDecorOne"></div>
        <div className="registerDecorCircle registerDecorTwo"></div>

      </section>

      {/* RIGHT FORM PANEL */}

      <section className="registerFormPanel">

        <div className="registerFormWrapper">

          <Link href="/" className="registerMobileBrand">
            Civic<span>Fix</span>
          </Link>

          <div className="registerFormTop">

            <span className="registerFormEyebrow">
              CREATE YOUR ACCOUNT
            </span>

            <h2>
              Join CivicFix<span>.</span>
            </h2>

            <p>
              Create your account and take the first step
              towards a better community.
            </p>

          </div>

          {error && (
            <div className="registerAlert registerAlertError">
              <span>!</span>
              {error}
            </div>
          )}

          {success && (
            <div className="registerAlert registerAlertSuccess">
              <span>✓</span>
              {success}
            </div>
          )}

          <form
            className="registerPremiumForm"
            onSubmit={handleSubmit}
          >

            <div className="registerInputGroup">

              <label htmlFor="name">
                Full Name
              </label>

              <div className="registerInputWrapper">
                <span className="registerInputIcon">♙</span>

                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>

            </div>

            <div className="registerInputGroup">

              <label htmlFor="email">
                Email Address
              </label>

              <div className="registerInputWrapper">
                <span className="registerInputIcon">✉</span>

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

            <div className="registerInputGroup">

              <label htmlFor="password">
                Password
              </label>

              <div className="registerInputWrapper">
                <span className="registerInputIcon">⌑</span>

                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                  minLength={6}
                />

                <button
                  type="button"
                  className="registerPasswordToggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <small className="registerInputHint">
                Password must contain at least 6 characters.
              </small>

            </div>

            <button
              type="submit"
              className="registerSubmitButton"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create My Account"}
              {!loading && <span>→</span>}
            </button>

          </form>

          <div className="registerLoginPrompt">
            Already have an account?
            <Link href="/login">Login here</Link>
          </div>

          <Link href="/" className="registerBackHome">
            ← Back to Home
          </Link>

          <div className="registerSecurityNote">
            <span>✓</span>
            Your community journey starts here.
          </div>

        </div>

      </section>

    </main>
  );
}
