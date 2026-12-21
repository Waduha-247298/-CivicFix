"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import API from "../../lib/api";
export default function ReportIssue() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    location: "",
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (!token || !savedUser) {
      router.push("/login");
      return;
    }

    try {
      const user = JSON.parse(savedUser);

      if (user.role !== "citizen") {
        router.push("/admin/dashboard");
      }
    } catch {
      localStorage.removeItem("user");
      router.push("/login");
    }
  }, [router]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const selectedImage = e.target.files[0];

    setError("");

    if (!selectedImage) return;

    if (!["image/jpeg", "image/png", "image/jpg"].includes(selectedImage.type)) {
      setError("Only JPG and PNG images are allowed.");
      e.target.value = "";
      return;
    }

    if (selectedImage.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(selectedImage);
    setPreview(URL.createObjectURL(selectedImage));
  };

  const removeImage = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(null);
    setPreview("");

    const fileInput = document.getElementById("reportImage");

    if (fileInput) {
      fileInput.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const data = new FormData();

      data.append("title", formData.title);
      data.append("category", formData.category);
      data.append("description", formData.description);
      data.append("location", formData.location);

      if (image) {
        data.append("image", image);
      }

      const response = await API.post("/reports", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSuccess(
        response.data.message || "Report submitted successfully!"
      );

      setFormData({
        title: "",
        category: "",
        description: "",
        location: "",
      });

      if (preview) {
        URL.revokeObjectURL(preview);
      }

      setImage(null);
      setPreview("");

      setTimeout(() => {
        router.push("/my-reports");
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Report submission failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="createReportPage">

      <header className="createReportHeader">
        <Link href="/dashboard" className="createReportLogo">
          <span className="createReportLogoIcon">⌂</span>
          <span>Civic<span>Fix</span></span>
        </Link>

        <div className="createReportHeaderActions">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/my-reports">My Reports</Link>
          <Link href="/report-issue" className="createReportActiveLink">
            New Report
          </Link>
        </div>
      </header>

      <main className="createReportMain">

        <div className="createReportIntro">
          <div className="createReportIntroText">
            <span className="createReportEyebrow">
              CITIZEN PORTAL <span>/</span> NEW SUBMISSION
            </span>

            <h1>
              Make Your Community
              <br />
              <span>Better, Together.</span>
            </h1>

            <p>
              Every improvement starts with someone speaking up.
              Tell us about a neighborhood issue and help us make
              your community a better place.
            </p>

            <div className="createReportIntroPoints">
              <span><b>✓</b> Simple reporting</span>
              <span><b>✓</b> Transparent updates</span>
            </div>
          </div>

          <div className="createReportIntroVisual">
            <div className="createReportVisualCircle">
              <div className="createReportVisualIcon">⌂</div>
            </div>
            <span className="createReportVisualLabel">
              YOUR VOICE MATTERS
            </span>
            <strong>Small actions.<br />Meaningful change.</strong>
          </div>
        </div>

        <div className="createReportLayout">

          <section className="createReportFormCard">

            <div className="createReportFormHeading">
              <div>
                <span className="createReportSectionLabel">
                  REPORT INFORMATION
                </span>
                <h2>Issue Details</h2>
                <p>
                  Fill in the information below so our team can
                  understand and review your report.
                </p>
              </div>

              <span className="createReportStep">01 <i>/</i> 01</span>
            </div>

            {error && (
              <div className="createReportAlert createReportAlertError">
                <span>!</span>
                {error}
              </div>
            )}

            {success && (
              <div className="createReportAlert createReportAlertSuccess">
                <span>✓</span>
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="createReportForm">

              <div className="createReportField">
                <label htmlFor="title">
                  Issue Title <span>*</span>
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  placeholder="e.g. Damaged road near main street"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="createReportField">
                <label htmlFor="category">
                  Issue Category <span>*</span>
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose an issue category</option>
                  <option value="Garbage">Garbage</option>
                  <option value="Road Damage">Road Damage</option>
                  <option value="Water Problem">Water Problem</option>
                  <option value="Streetlight">Streetlight</option>
                  <option value="Drainage">Drainage</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="createReportField">
                <label htmlFor="location">
                  Issue Location <span>*</span>
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  placeholder="Enter street, area or nearby landmark"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
                <small>
                  A clear location helps administrators identify the issue.
                </small>
              </div>

              <div className="createReportField">
                <label htmlFor="description">
                  Issue Description <span>*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  placeholder="Describe the problem, where it occurs and any other useful details..."
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="5"
                />
              </div>

              <div className="createReportField">
                <label>
                  Issue Image <small>(Optional)</small>
                </label>

                {!preview ? (
                  <label htmlFor="reportImage" className="reportUploadArea">
                    <input
                      type="file"
                      id="reportImage"
                      name="image"
                      accept="image/jpeg,image/png"
                      onChange={handleImageChange}
                    />

                    <span className="reportUploadIcon">↑</span>
                    <strong>Upload an issue image</strong>
                    <span>Click to browse or choose a file</span>
                    <small>JPG or PNG · Maximum size 5MB</small>
                  </label>
                ) : (
                  <div className="reportPreviewBox">
                    <img src={preview} alt="Selected issue preview" />

                    <div className="reportPreviewInfo">
                      <strong>Image Selected</strong>
                      <span>{image?.name}</span>
                    </div>

                    <button
                      type="button"
                      onClick={removeImage}
                      className="reportRemoveImage"
                    >
                      Remove Image
                    </button>
                  </div>
                )}
              </div>

              <div className="createReportFormFooter">
                <p><span>*</span> Required information</p>

                <button type="submit" disabled={loading}>
                  {loading ? "Submitting Report..." : "Submit Report"}
                  {!loading && <span>→</span>}
                </button>
              </div>

            </form>
          </section>

          <aside className="createReportSidebar">

            <div className="reportSidebarCard">
              <div className="reportSidebarTop">
                <span className="reportSidebarIcon">✓</span>
                <span className="reportSidebarTag">YOUR IMPACT</span>
              </div>

              <h3>From Report<br />to Real Change.</h3>

              <p>
                Your submission helps administrators understand
                local problems and take appropriate action.
              </p>

              <div className="reportSidebarDivider"></div>

              <div className="reportSidebarSteps">
                <div>
                  <span>01</span>
                  <p>
                    <strong>Submit Your Report</strong>
                    Share the issue and its location.
                  </p>
                </div>

                <div>
                  <span>02</span>
                  <p>
                    <strong>Admin Review</strong>
                    Your submission is reviewed.
                  </p>
                </div>

                <div>
                  <span>03</span>
                  <p>
                    <strong>Track Progress</strong>
                    Follow updates in My Reports.
                  </p>
                </div>
              </div>
            </div>

            <div className="reportSidebarNote">
              <span className="reportSidebarNoteIcon">i</span>
              <div>
                <strong>A Helpful Tip</strong>
                <p>
                  Include a clear location and useful description.
                  If possible, add an image to help explain the issue.
                </p>
              </div>
            </div>

            <div className="createReportPrivacy">
              <span>✓</span>
              Your report is submitted securely.
            </div>

          </aside>

        </div>

        <Link href="/dashboard" className="createReportBackLink">
          <span>←</span> Back to Dashboard
        </Link>

      </main>
    </div>
  );
}
