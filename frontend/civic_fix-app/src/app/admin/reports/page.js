"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import API from "../../../lib/api";
export default function AdminReports() {
  const router = useRouter();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [selectedStatuses, setSelectedStatuses] = useState({});
  const [remarks, setRemarks] = useState({});
  const statuses = [
    "Submitted",
    "Under Review",
    "In Progress",
    "Resolved",
  ];

  const fetchReports = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/reports", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setReports(response.data.reports || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load reports."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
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

      fetchReports();
    } catch {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      router.push("/login");
    }
  }, [router]);

  const handleStatusUpdate = async (reportId) => {
    try {
      setError("");
      setMessage("");

      const token = localStorage.getItem("token");

      const report = reports.find(
        (item) => item._id === reportId
      );

      const response = await API.patch(
        `/reports/${reportId}/status`,
        {
          status: selectedStatuses[reportId] || report.status,
          adminRemarks: remarks[reportId] || "",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(
        response.data.message || "Status updated successfully!"
      );

      await fetchReports();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update report status."
      );
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Submitted":
        return "manageStatusSubmitted";
      case "Under Review":
        return "manageStatusReview";
      case "In Progress":
        return "manageStatusProgress";
      case "Resolved":
        return "manageStatusResolved";
      default:
        return "manageStatusDefault";
    }
  };

  const getStatusDescription = (status) => {
    switch (status) {
      case "Submitted":
        return "New community issues awaiting review.";
      case "Under Review":
        return "Reports currently being examined.";
      case "In Progress":
        return "Issues currently being addressed.";
      case "Resolved":
        return "Community issues successfully resolved.";
      default:
        return "";
    }
  };

  return (
    <div className="manageReportsPremium">

      <header className="manageReportsHeader">

        <Link href="/admin/dashboard" className="manageReportsLogo">
          <span className="manageReportsLogoIcon">⌂</span>
          <span>Civic<span>Fix</span></span>
        </Link>

        <nav className="manageReportsNav">
          <Link href="/admin/dashboard">Dashboard</Link>
          <Link href="/admin/reports" className="manageNavActive">
            Reports
          </Link>
          <Link href="/admin/users">Users</Link>
        </nav>

        <Link
          href="/admin/dashboard"
          className="manageReportsBack"
        >
          ← Dashboard
        </Link>

      </header>

      <main className="manageReportsMain">

        <section className="manageReportsIntro">
          <div>
            <span>ADMINISTRATION / REPORT MANAGEMENT</span>
            <h1>Manage Reports</h1>
            <p>
              Review community submissions, monitor their status
              and keep citizens informed about their issues.
            </p>
          </div>

          <div className="manageReportsIntroIcon">▤</div>
        </section>

        <section className="manageReportSummary">

          <div>
            <span>Total Reports</span>
            <h2>{reports.length}</h2>
          </div>

          <div>
            <span>Submitted</span>
            <h2>
              {reports.filter((r) => r.status === "Submitted").length}
            </h2>
          </div>

          <div>
            <span>Under Review</span>
            <h2>
              {reports.filter((r) => r.status === "Under Review").length}
            </h2>
          </div>

          <div>
            <span>In Progress</span>
            <h2>
              {reports.filter((r) => r.status === "In Progress").length}
            </h2>
          </div>

          <div>
            <span>Resolved</span>
            <h2>
              {reports.filter((r) => r.status === "Resolved").length}
            </h2>
          </div>

        </section>

        <section className="manageReportsListHeading">
          <div>
            <span>COMMUNITY SUBMISSIONS</span>
            <h2>Reports by Status</h2>
          </div>

          <span className="manageReportTotal">
            {reports.length} Reports
          </span>
        </section>

        {message && (
          <div className="manageReportSuccess">
            <span>✓</span> {message}
          </div>
        )}

        {error && (
          <div className="manageReportError">
            {error}
          </div>
        )}

        {loading && (
          <div className="manageReportsEmpty">
            Loading community reports...
          </div>
        )}

        {!loading && reports.length === 0 && !error && (
          <div className="manageReportsEmpty">
            <span>▤</span>
            <h3>No Reports Available</h3>
            <p>There are currently no community reports to display.</p>
          </div>
        )}

        {!loading && reports.length > 0 && (

          <div className="manageReportsStatusSections">

            {statuses.map((status) => {

              const statusReports = reports.filter(
                (report) => report.status === status
              );

              return (
                <section
                  className="manageReportsStatusSection"
                  key={status}
                >

                  <div className="manageReportsStatusHeading">

                    <div>
                      <h2>{status}</h2>
                      <p>{getStatusDescription(status)}</p>
                    </div>

                    <span className="manageReportsStatusCount">
                      {statusReports.length}
                    </span>

                  </div>

                  {statusReports.length === 0 ? (

                    <div className="manageReportsStatusEmpty">
                      No reports in this section.
                    </div>

                  ) : (

                    <div className="manageReportsGrid">

                      {statusReports.map((report, index) => (

                        <article
                          className="manageReportCard"
                          key={report._id}
                        >

                          <div className="manageReportCardTop">

                            <span className="manageReportNumber">
                              REPORT #{String(index + 1).padStart(3, "0")}
                            </span>

                            <span className={getStatusClass(report.status)}>
                              {report.status}
                            </span>

                          </div>

                          <div className="manageReportImage">

                            {report.image ? (
                              <img
                                src={report.image}
                                alt={report.title}
                              />
                            ) : (
                              <div className="manageReportNoImage">
                                <span>▧</span>
                                <p>No image uploaded</p>
                              </div>
                            )}

                          </div>

                          <div className="manageReportBody">

                            <span className="manageReportCategory">
                              {report.category}
                            </span>

                            <h3>{report.title}</h3>

                            <p className="manageReportDescription">
                              {report.description}
                            </p>

                            <div className="manageReportDetails">

                              <div>
                                <span>LOCATION</span>
                                <p>📍 {report.location}</p>
                              </div>

                              <div>
                                <span>REPORTED BY</span>
                                <p>{report.reportedBy?.name || "Unknown"}</p>
                              </div>

                              <div>
                                <span>EMAIL ADDRESS</span>
                                <p>
                                  {report.reportedBy?.email || "Not available"}
                                </p>
                              </div>

                              <div>
                                <span>SUBMITTED ON</span>
                                <p>
                                  {report.createdAt
                                    ? new Date(report.createdAt).toLocaleDateString()
                                    : "Not available"}
                                </p>
                              </div>

                            </div>

                           <div className="manageReportDivider"></div>

<Link
  href={`/admin/reports/${report._id}`}
  className="manageReportViewDetails"
>
  View Full Details <span>→</span>
</Link>

<div className="manageReportUpdate">

                              <h4>Update Report Status</h4>

                              <label htmlFor={`status-${report._id}`}>
                                Current Status
                              </label>

                              <select
                                id={`status-${report._id}`}
                                value={
                                  selectedStatuses[report._id] || report.status
                                }
                                onChange={(e) =>
                                  setSelectedStatuses({
                                    ...selectedStatuses,
                                    [report._id]: e.target.value,
                                  })
                                }
                              >
                                {statuses.map((item) => (
                                  <option key={item} value={item}>
                                    {item}
                                  </option>
                                ))}
                              </select>

                              <label htmlFor={`remarks-${report._id}`}>
                                Administrator Remarks
                              </label>

                              <textarea
                                id={`remarks-${report._id}`}
                                rows="3"
                                placeholder="Write an update for this report..."
                                value={
                                  remarks[report._id] ??
                                  report.adminRemarks ??
                                  ""
                                }
                                onChange={(e) =>
                                  setRemarks({
                                    ...remarks,
                                    [report._id]: e.target.value,
                                  })
                                }
                              />

                              <button
                                onClick={() => handleStatusUpdate(report._id)}
                              >
                                Save Changes <span>→</span>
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

        )}

        <div className="manageReportsFooter">
          <span>✓</span>
          Every update helps build a more transparent community.
        </div>

      </main>
    </div>
  );
}
