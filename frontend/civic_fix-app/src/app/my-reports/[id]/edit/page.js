"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import API from "../../../../lib/api";
export default function EditReport() {
  const params = useParams();
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    location: "",
  });
  const [preview, setPreview] = useState("");
  const [newImage, setNewImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchReport = async () => {
      const token = localStorage.getItem("token");
      let user;
      try {
        user = JSON.parse(localStorage.getItem("user") || "null");
      } catch {
        localStorage.removeItem("user");
        router.push("/login");
        return;
      }

      if (!token || !user) {
        router.push("/login");
        return;
      }

      if (user.role !== "citizen") {
        router.push("/admin/dashboard");
        return;
      }

      try {
        const response = await API.get(`/reports/${params.id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const report = response.data.report;

        if (!["Submitted", "Under Review"].includes(report.status)) {
          setError("This report can no longer be edited.");
          return;
        }

        setFormData({
          title: report.title || "",
          category: report.category || "",
          description: report.description || "",
          location: report.location || "",
        });

        setPreview(report.image || "");

      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load report."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [params.id, router]);

  useEffect(() => {
    return () => {
      if (preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setError("");

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setError("Please select a JPG or PNG image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must not exceed 5 MB.");
      e.target.value = "";
      return;
    }

    setNewImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    const data = new FormData();

    data.append("title", formData.title);
    data.append("category", formData.category);
    data.append("description", formData.description);
    data.append("location", formData.location);

    if (newImage) {
      data.append("image", newImage);
    }

    setSaving(true);
    setError("");

    try {
      await API.put(`/reports/${params.id}`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      router.push("/my-reports");

    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update report."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="editPremiumLoading">
        <div className="editPremiumSpinner"></div>
        <p>Preparing your report...</p>
      </div>
    );
  }

  if (error && !formData.title) {
    return (
      <div className="editPremiumErrorPage">
        <div className="editPremiumErrorCard">
          <div className="editPremiumErrorIcon">!</div>
          <span className="editPremiumEyebrow">REPORT MANAGEMENT</span>
          <h2>Unable to Edit Report</h2>
          <p>{error}</p>
          <Link href="/my-reports">
            Return to My Reports →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="editPremiumPage">

      <div className="editPremiumContainer">

        <Link href="/my-reports" className="editPremiumBack">
          <span>←</span> Back to My Reports
        </Link>

        <div className="editPremiumTop">
          <div>
            <span className="editPremiumEyebrow">
              CITIZEN PORTAL <span>/</span> REPORT MANAGEMENT
            </span>

            <h1>
              Refine Your Report<span>.</span>
            </h1>

            <p>
              Keep your community informed. Update your issue details
              and provide the latest information.
            </p>
          </div>

          <div className="editPremiumTopIcon">✎</div>
        </div>

        <div className="editPremiumLayout">

          <aside className="editPremiumSidebar">

            <div className="editPremiumSideIcon">✦</div>

            <span className="editPremiumSideLabel">
              YOUR VOICE MATTERS
            </span>

            <h2>
              Better information.
              <br />
              Better communities.
            </h2>

            <p>
              Accurate report details help the concerned authorities
              understand the issue and take appropriate action.
            </p>

            <div className="editPremiumTips">

              <div className="editPremiumTip">
                <span>01</span>
                <div>
                  <strong>Clear information</strong>
                  <small>Keep your title and description specific.</small>
                </div>
              </div>

              <div className="editPremiumTip">
                <span>02</span>
                <div>
                  <strong>Correct location</strong>
                  <small>Provide an accurate issue location.</small>
                </div>
              </div>

              <div className="editPremiumTip">
                <span>03</span>
                <div>
                  <strong>Updated evidence</strong>
                  <small>Upload a recent image if necessary.</small>
                </div>
              </div>

            </div>

            <div className="editPremiumSideFooter">
              CIVICFIX · REPORT · TRACK · IMPROVE
            </div>

          </aside>

          <section className="editPremiumFormCard">

            <div className="editPremiumFormHeader">
              <div>
                <span>REPORT DETAILS</span>
                <h2>Update your information</h2>
                <p>Make the necessary changes below.</p>
              </div>

              <div className="editPremiumEditIcon">✎</div>
            </div>

            <form onSubmit={handleSubmit}>

              {error && (
                <div className="editPremiumError">
                  <span>!</span>
                  {error}
                </div>
              )}

              <div className="editPremiumField">
                <label htmlFor="title">
                  Report Title <span>*</span>
                </label>

                <input
                  id="title"
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter a clear report title"
                  required
                />
              </div>

              <div className="editPremiumField">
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
                  <option value="">Select Category</option>
                  <option value="Garbage">Garbage</option>
                  <option value="Road Damage">Road Damage</option>
                  <option value="Water Problem">Water Problem</option>
                  <option value="Streetlight">Streetlight</option>
                  <option value="Drainage">Drainage</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="editPremiumField">
                <label htmlFor="location">
                  Issue Location <span>*</span>
                </label>

                <input
                  id="location"
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Enter the exact issue location"
                  required
                />
              </div>

              <div className="editPremiumField">
                <label htmlFor="description">
                  Issue Description <span>*</span>
                </label>

                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the issue in detail..."
                  rows="5"
                  required
                />
              </div>

              <div className="editPremiumImageSection">

                <div className="editPremiumImageHeading">
                  <div>
                    <label>Supporting Image</label>
                    <p>Replace the existing image if needed.</p>
                  </div>

                  <span>OPTIONAL</span>
                </div>

                <div className="editPremiumImageBox">

                  {preview ? (
                    <img
                      src={preview}
                      alt="Report image preview"
                      className="editPremiumPreview"
                    />
                  ) : (
                    <div className="editPremiumEmptyImage">
                      <span>▧</span>
                      <strong>No image uploaded</strong>
                      <small>You can add an image below.</small>
                    </div>
                  )}

                </div>

                <label className="editPremiumUploadButton">
                  <span>＋</span>
                  Choose New Image

                  <input
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={handleImageChange}
                    hidden
                  />
                </label>

                <small className="editPremiumImageNote">
                  JPG or PNG format · Maximum file size 5 MB.
                  Your current image will remain if no new image is selected.
                </small>

              </div>

              <div className="editPremiumActions">

                <Link
                  href="/my-reports"
                  className="editPremiumCancel"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  disabled={saving}
                  className="editPremiumSave"
                >
                  {saving ? "Saving Changes..." : "Save Changes →"}
                </button>

              </div>

            </form>

          </section>

        </div>

      </div>

    </main>
  );
}
