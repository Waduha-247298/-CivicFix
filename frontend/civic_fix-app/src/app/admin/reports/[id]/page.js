"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import API from "../../../../lib/api";
export default function AdminReportDetails() {
  const params = useParams();
  const router = useRouter();
  const [report, setReport] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [remarks, setRemarks] = useState("");
  const statuses = [
    "Submitted",
    "Under Review",
    "In Progress",
    "Resolved",
  ];

  const fetchDetails = async () => {
    const token = localStorage.getItem("token");

    const headers = {
      Authorization: `Bearer ${token}`,
    };

    const [reportResponse, historyResponse] = await Promise.all([
      API.get(`/reports/${params.id}`, { headers }),
      API.get(`/reports/${params.id}/history`, { headers }),
    ]);

    const reportData =
      reportResponse.data.report || reportResponse.data;

    const historyData =
      historyResponse.data.history || historyResponse.data;

    setReport(reportData);
    setHistory(Array.isArray(historyData) ? historyData : []);
    setSelectedStatus(reportData.status || "");
    setRemarks(reportData.adminRemarks || "");
  };

  useEffect(() => {
    const checkAndFetch = async () => {
      const token = localStorage.getItem("token");
      const savedUser = localStorage.getItem("user");

      if (!token || !savedUser) {
        router.push("/login");
        return;
      }

      try {
        const user = JSON.parse(savedUser);

        if (user.role !== "admin") {
          router.push("/dashboard");
          return;
        }

        await fetchDetails();
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load report details."
        );
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      checkAndFetch();
    }
  }, [params.id, router]);

  const handleStatusUpdate = async () => {
    try {
      setSaving(true);
      setError("");
      setMessage("");

      const token = localStorage.getItem("token");

      const response = await API.patch(
        `/reports/${params.id}/status`,
        {
          status: selectedStatus,
          adminRemarks: remarks,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(
        response.data.message ||
        "Report updated successfully!"
      );

      await fetchDetails();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update report."
      );
    } finally {
      setSaving(false);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Submitted":
        return "adminDetailStatusSubmitted";
      case "Under Review":
        return "adminDetailStatusReview";
      case "In Progress":
        return "adminDetailStatusProgress";
      case "Resolved":
        return "adminDetailStatusResolved";
      default:
        return "adminDetailStatusDefault";
    }
  };

  if (loading) {
    return (
      <div className="adminDetailLoading">
        <div className="adminDetailLoader"></div>
        <p>Preparing report workspace...</p>
      </div>
    );
  }

  if (error && !report) {
    return (
      <div className="adminDetailFallback">
        <div className="adminDetailFallbackCard">
          <span>!</span>
          <h2>Unable to Load Report</h2>
          <p>{error}</p>
          <Link href="/admin/reports">
            ← Back to Manage Reports
          </Link>
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="adminDetailFallback">
        <div className="adminDetailFallbackCard">
          <span>?</span>
          <h2>Report Not Found</h2>
          <p>This report may no longer be available.</p>
          <Link href="/admin/reports">
            ← Back to Manage Reports
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="adminDetailPage">

      {/* HEADER */}

      <header className="adminDetailHeader">
        <Link
          href="/admin/dashboard"
          className="adminDetailLogo"
        >
          <span className="adminDetailLogoIcon">⌂</span>
          <span>Civic<span>Fix</span></span>
        </Link>

        <nav className="adminDetailNav">
          <Link href="/admin/dashboard">Dashboard</Link>
          <Link href="/admin/reports" className="adminDetailNavActive">
            Reports
          </Link>
          <Link href="/admin/users">Users</Link>
        </nav>

        <Link
          href="/admin/reports"
          className="adminDetailHeaderBack"
        >
          <span>←</span> All Reports
        </Link>
      </header>

      <main className="adminDetailMain">

        {/* PAGE INTRO */}

        <div className="adminDetailBreadcrumb">
          <Link href="/admin/dashboard">Administration</Link>
          <span>/</span>
          <Link href="/admin/reports">Reports</Link>
          <span>/</span>
          <span>Report Details</span>
        </div>

        <section className="adminDetailHero">
          <div className="adminDetailHeroContent">
            <span className="adminDetailEyebrow">
              COMMUNITY ISSUE MANAGEMENT
            </span>

            <h1>Report Overview</h1>

            <p>
              Review the submitted issue, monitor its progress
              and keep the citizen informed with timely updates.
            </p>
          </div>

          <div className="adminDetailHeroSide">
            <span>CURRENT STATUS</span>
            <strong className={getStatusClass(report.status)}>
              {report.status || "Unknown"}
            </strong>
            <small>
              Report ID: {report._id}
            </small>
          </div>
        </section>

        {message && (
          <div className="adminDetailAlert adminDetailAlertSuccess">
            <span>✓</span> {message}
          </div>
        )}

        {error && (
          <div className="adminDetailAlert adminDetailAlertError">
            <span>!</span> {error}
          </div>
        )}

        {/* MAIN CONTENT */}

        <div className="adminDetailLayout">

          {/* LEFT COLUMN */}

          <div className="adminDetailLeft">

            <section className="adminDetailCard adminDetailOverview">

              <div className="adminDetailSectionHeading">
                <div>
                  <span>SUBMITTED ISSUE</span>
                  <h2>Report Information</h2>
                </div>

                <span className="adminDetailCategory">
                  {report.category || "Uncategorized"}
                </span>
              </div>

              <h3 className="adminDetailReportTitle">
                {report.title}
              </h3>

              <div className="adminDetailDivider"></div>

              <div className="adminDetailInfoBlock">
                <span className="adminDetailFieldLabel">
                  DESCRIPTION
                </span>
                <p>{report.description || "No description provided."}</p>
              </div>

              <div className="adminDetailInfoGrid">

                <div className="adminDetailInfoItem">
                  <span className="adminDetailFieldLabel">
                    LOCATION
                  </span>
                  <p>
                    <span className="adminDetailSmallIcon">⌖</span>
                    {report.location || "Not available"}
                  </p>
                </div>

                <div className="adminDetailInfoItem">
                  <span className="adminDetailFieldLabel">
                    SUBMITTED ON
                  </span>
                  <p>
                    {report.createdAt
                      ? new Date(report.createdAt).toLocaleDateString()
                      : "Not available"}
                  </p>
                </div>

                <div className="adminDetailInfoItem adminDetailFullWidth">
                  <span className="adminDetailFieldLabel">
                    REPORT REFERENCE
                  </span>
                  <p className="adminDetailReference">
                    {report._id}
                  </p>
                </div>

              </div>
            </section>

            {/* IMAGE */}

            <section className="adminDetailCard adminDetailImageCard">
              <div className="adminDetailSectionHeading">
                <div>
                  <span>VISUAL EVIDENCE</span>
                  <h2>Issue Photograph</h2>
                </div>
                <span className="adminDetailImageTag">ATTACHMENT</span>
              </div>

              {report.image ? (
                <div className="adminDetailImageFrame">
                  <img
                    src={report.image}
                    alt={report.title}
                  />
                </div>
              ) : (
                <div className="adminDetailNoImage">
                  <span>▧</span>
                  <h3>No Photograph Available</h3>
                  <p>
                    The citizen did not attach an image to this report.
                  </p>
                </div>
              )}
            </section>

            {/* ADMIN REMARKS */}

            <section className="adminDetailRemarks">
              <div className="adminDetailRemarksIcon">✓</div>

              <div>
                <span>ADMINISTRATOR NOTE</span>
                <h2>Latest Admin Remarks</h2>
                <p>
                  {report.adminRemarks ||
                    "No administrator remarks have been added to this report yet."}
                </p>
              </div>
            </section>

          </div>

          {/* RIGHT COLUMN */}

          <aside className="adminDetailRight">

            {/* CITIZEN */}

            <section className="adminDetailCard adminDetailCitizen">
              <div className="adminDetailSectionHeading">
                <div>
                  <span>REPORT SUBMISSION</span>
                  <h2>Citizen Details</h2>
                </div>
              </div>

              <div className="adminDetailCitizenProfile">
                <div className="adminDetailAvatar">
                  {(report.reportedBy?.name || "U")
                    .charAt(0)
                    .toUpperCase()}
                </div>

                <div className="adminDetailCitizenText">
                  <h3>
                    {report.reportedBy?.name || "Unknown User"}
                  </h3>
                  <p>
                    {report.reportedBy?.email || "Email not available"}
                  </p>
                </div>
              </div>

              <div className="adminDetailCitizenFoot">
                <span className="adminDetailOnlineDot"></span>
                Registered CivicFix Member
              </div>
            </section>

            {/* UPDATE STATUS */}

            <section className="adminDetailUpdate">

              <div className="adminDetailUpdateTop">
                <div className="adminDetailUpdateIcon">↗</div>
                <span>ADMIN CONTROL PANEL</span>
              </div>

              <h2>Manage Report</h2>

              <p className="adminDetailUpdateText">
                Update the issue status and share an informative
                message with the reporting citizen.
              </p>

              <div className="adminDetailFormGroup">
                <label htmlFor="detailStatus">
                  Current Report Status
                </label>

                <select
                  id="detailStatus"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div className="adminDetailFormGroup">
                <label htmlFor="detailRemarks">
                  Administrator Remarks
                </label>

                <textarea
                  id="detailRemarks"
                  rows="5"
                  placeholder="Write a clear update for the citizen..."
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                />
              </div>

              <button
                className="adminDetailSaveButton"
                onClick={handleStatusUpdate}
                disabled={saving}
              >
                {saving ? "Saving Changes..." : "Save Report Update"}
                {!saving && <span>→</span>}
              </button>

              <p className="adminDetailFormNote">
                Updates will be recorded in the report activity history.
              </p>
            </section>

            {/* HISTORY */}

            <section className="adminDetailCard adminDetailHistory">
              <div className="adminDetailSectionHeading">
                <div>
                  <span>REPORT ACTIVITY</span>
                  <h2>Status Timeline</h2>
                </div>

                <span className="adminDetailHistoryCount">
                  {history.length}
                </span>
              </div>

              {history.length === 0 ? (
                <div className="adminDetailHistoryEmpty">
                  <span>◷</span>
                  <p>No status updates recorded yet.</p>
                </div>
              ) : (
                <div className="adminDetailTimeline">
                  {history.map((item, index) => (
                    <div
                      className="adminDetailTimelineItem"
                      key={item._id}
                    >
                      <div className="adminDetailTimelineRail">
                        <span></span>
                        {index !== history.length - 1 && (
                          <i></i>
                        )}
                      </div>

                      <div className="adminDetailTimelineContent">
                        <h3>
                          {item.newStatus || "Status Updated"}
                        </h3>

                        <span className="adminDetailTransition">
                          {item.previousStatus || "Initial"} → {item.newStatus}
                        </span>

                        <p>
                          {item.remarks || "No additional remarks."}
                        </p>

                        <div className="adminDetailTimelineMeta">
                          <span>
                            By {item.updatedBy?.name || "Admin"}
                          </span>

                          <span>
                            {item.createdAt
                              ? new Date(item.createdAt).toLocaleString()
                              : "Not available"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

          </aside>
        </div>
        <Link
          href="/admin/reports"
          className="adminDetailBottomLink"
        >
          <span>←</span> Return to All Reports
        </Link>

        <footer className="adminDetailFooter">
          <span>✓</span>
          CivicFix Administration · Building Better Communities
        </footer>

      </main>
    </div>
  );
}
