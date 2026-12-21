"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import API from "../../lib/api";
export default function MyReports() {
  const router = useRouter();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedReport, setSelectedReport] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    const fetchReports = async () => {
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
          return;
        }

        const response = await API.get("/reports/my-reports", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setReports(response.data.reports || response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load your reports."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, [router]);

  const statuses = [
    {
      name: "Submitted",
      description: "Reports waiting for review.",
      color: "submitted",
      icon: "◷",
    },
    {
      name: "Under Review",
      description: "Reports currently being reviewed.",
      color: "review",
      icon: "◎",
    },
    {
      name: "In Progress",
      description: "Issues currently being addressed.",
      color: "progress",
      icon: "↗",
    },
    {
      name: "Resolved",
      description: "Successfully resolved community issues.",
      color: "resolved",
      icon: "✓",
    },
  ];

  const getStatusCount = (status) =>
    reports.filter((report) => report.status === status).length;

  const getPercentage = (status) =>
    reports.length === 0
      ? 0
      : Math.round((getStatusCount(status) / reports.length) * 100);

  const getStatusClass = (status) => {
    switch (status) {
      case "Submitted":
        return "reportStatusSubmitted";
      case "Under Review":
        return "reportStatusReview";
      case "In Progress":
        return "reportStatusProgress";
      case "Resolved":
        return "reportStatusResolved";
      default:
        return "reportStatusDefault";
    }
  };

  const handleDelete = async () => {
    if (!selectedReport) return;

    setDeleting(true);
    setError("");
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/reports/${selectedReport._id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setReports((previousReports) =>
        previousReports.filter(
          (report) => report._id !== selectedReport._id
        )
      );

      setSelectedReport(null);
      setMessage("Your report has been deleted successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete this report."
      );
      setSelectedReport(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="myReportsPremium">

      <header className="myReportsHeader">
        <Link href="/dashboard" className="myReportsLogo">
          <span className="myReportsLogoIcon">⌂</span>
          <span>Civic<span>Fix</span></span>
        </Link>

        <div className="myReportsHeaderActions">
          <Link href="/dashboard">Dashboard</Link>

          <Link href="/report-issue" className="myReportsNewButton">
            + New Report
          </Link>
        </div>
      </header>

      <main className="myReportsMain">

        <div className="myReportsHeading">
          <div>
            <span className="myReportsEyebrow">
              CITIZEN PORTAL / MY ACTIVITY
            </span>

            <h1>My Reports<span>.</span></h1>

            <p>
              Every report is a step towards a better community.
              Track your submissions and stay updated on their progress.
            </p>
          </div>

          <Link href="/report-issue" className="myReportsCreateButton">
            <span>＋</span> Report an Issue
          </Link>
        </div>

        <section className="myReportsSummary">

          <div className="myReportsSummaryText">
            <span>YOUR COMMUNITY ACTIVITY</span>
            <h2>Making a difference, one report at a time.</h2>
            <p>
              Here's an overview of the issues you've brought to our attention.
            </p>
          </div>

          <div className="myReportsSummaryNumber">
            <span>TOTAL SUBMISSIONS</span>
            <strong>{reports.length.toString().padStart(2, "0")}</strong>
            <small>Reports submitted</small>
          </div>

          <div className="myReportsSummaryDecoration">✳</div>
        </section>

        {loading && (
          <div className="myReportsMessage">
            <span className="myReportsSpinner"></span>
            <p>Loading your reports...</p>
          </div>
        )}

        {error && (
          <div className="myReportsError">{error}</div>
        )}

        {message && (
          <div className="myReportsSuccess">
            <span>✓</span> {message}
          </div>
        )}

        {!loading && !error && reports.length === 0 && (
          <div className="myReportsEmpty">
            <div className="myReportsEmptyIcon">＋</div>

            <span className="myReportsEyebrow">GET STARTED</span>

            <h2>Your story starts here.</h2>

            <p>
              You haven't submitted any community issues yet.
              Report a problem in your neighborhood and help make
              your surroundings better.
            </p>

            <Link href="/report-issue">
              Submit Your First Report <span>→</span>
            </Link>
          </div>
        )}

        {!loading && reports.length > 0 && (
          <>
            <section className="citizenStatusOverview">

              <div className="citizenStatusOverviewHeading">
                <div>
                  <span className="citizenStatusEyebrow">
                    YOUR REPORT ANALYTICS
                  </span>

                  <h2>Progress Overview</h2>

                  <p>
                    A clear picture of where your reports currently stand.
                  </p>
                </div>

                <div className="citizenStatusTotal">
                  <span>Total Reports</span>
                  <strong>{reports.length}</strong>
                </div>
              </div>

              <div className="citizenStatusChart">

                {statuses.map((status) => {
                  const count = getStatusCount(status.name);
                  const percentage = getPercentage(status.name);

                  return (
                    <div
                      className="citizenStatusChartItem"
                      key={status.name}
                    >
                      <div className="citizenStatusChartTop">
                        <div className="citizenStatusChartLabel">
                          <span
                            className={`citizenStatusDot ${status.color}`}
                          ></span>

                          <strong>{status.name}</strong>
                        </div>

                        <div className="citizenStatusChartValue">
                          <strong>{count}</strong>
                          <span>{percentage}%</span>
                        </div>
                      </div>

                      <div className="citizenStatusTrack">
                        <div
                          className={`citizenStatusFill ${status.color}`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}

              </div>

              <div className="citizenStatusChartFooter">
                <span>
                  <span className="citizenStatusFooterDot"></span>
                  Overview based on your submitted reports
                </span>
              </div>

            </section>

            <div className="myReportsListHeading">
              <div>
                <span className="myReportsEyebrow">YOUR SUBMISSIONS</span>
                <h2>All Reports</h2>
                <p>Browse your reports by their current status.</p>
              </div>

              <span className="myReportsListTotal">
                {reports.length} {reports.length === 1 ? "REPORT" : "REPORTS"}
              </span>
            </div>

            <div className="myReportsStatusSections">

              {statuses.map((status) => {
                const statusReports = reports.filter(
                  (report) => report.status === status.name
                );

                return (
                  <section
                    className="myReportsStatusSection"
                    key={status.name}
                  >

                    <div className="myReportsStatusHeading">
                      <div className="myReportsStatusTitle">
                        <span className={`myReportsSectionIcon ${status.color}`}>
                          {status.icon}
                        </span>

                        <div>
                          <h2>{status.name}</h2>
                          <p>{status.description}</p>
                        </div>
                      </div>

                      <span className="myReportsStatusCount">
                        {statusReports.length.toString().padStart(2, "0")}
                      </span>
                    </div>

                    {statusReports.length === 0 ? (
                      <div className="myReportsStatusEmpty">
                        <span>—</span>
                        No reports in this section yet.
                      </div>
                    ) : (
                      <div className="myReportsGrid">

                        {statusReports.map((report) => (
                          <article className="myReportCard" key={report._id}>

                            {report.image ? (
                              <div className="myReportImage">
                                <img
                                  src={report.image}
                                  alt={report.title}
                                />
                                <span className="myReportImageLabel">
                                  CIVICFIX REPORT
                                </span>
                              </div>
                            ) : (
                              <div className="myReportImagePlaceholder">
                                <span>⌂</span>
                                <p>Community Report</p>
                              </div>
                            )}

                            <div className="myReportCardContent">

                              <div className="myReportCardTop">
                                <span className="myReportCategory">
                                  {report.category}
                                </span>

                                <span className={getStatusClass(report.status)}>
                                  {report.status}
                                </span>
                              </div>

                              <h2>{report.title}</h2>

                              <p className="myReportDescription">
                                {report.description}
                              </p>

                              <div className="myReportLocation">
                                <span>⌖</span>
                                <span>{report.location}</span>
                              </div>

                              <div className="myReportCardBottom">
                                <Link href={`/my-reports/${report._id}`}>
                                  View Report Details <span>→</span>
                                </Link>
                              </div>

                              <div className="myReportManageActions">

                                {["Submitted", "Under Review"].includes(report.status) && (
                                  <Link
                                    href={`/my-reports/${report._id}/edit`}
                                    className="myReportEditButton"
                                  >
                                    ✎ Edit
                                  </Link>
                                )}

                                <button
                                  type="button"
                                  className="myReportDeleteButton"
                                  onClick={() => setSelectedReport(report)}
                                >
                                  Delete
                                </button>

                              </div>

                            </div>
                          </article>
                        ))}

                      </div>
                    )}

                  </section>
                );
              })}

            </div>
          </>
        )}

      </main>

      <footer className="myReportsFooter">
        <Link href="/dashboard" className="myReportsFooterLogo">
          Civic<span>Fix</span>
        </Link>

        <p>Building better communities through collective action.</p>

        <span>© 2026 CivicFix</span>
      </footer>

      {selectedReport && (
        <div className="reportDeleteOverlay">
          <div className="reportDeleteModal">

            <div className="reportDeleteIcon">!</div>

            <span className="myReportsEyebrow">CONFIRM YOUR ACTION</span>

            <h2>Delete this report?</h2>

            <p>
              Are you sure you want to delete
              <strong> "{selectedReport.title}"</strong>?
              This action cannot be undone.
            </p>

            <div className="reportDeleteActions">

              <button
                type="button"
                className="reportCancelButton"
                onClick={() => setSelectedReport(null)}
                disabled={deleting}
              >
                Keep Report
              </button>

              <button
                type="button"
                className="reportConfirmDeleteButton"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
