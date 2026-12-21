"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import API from "../../../lib/api";
export default function ReportDetails() {
  const params = useParams();
  const router = useRouter();
  const [report, setReport] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const statuses = [
    {
      name: "Submitted",
      description: "Your report has been received.",
      icon: "✓",
    },
    {
      name: "Under Review",
      description: "Your report is being reviewed.",
      icon: "⌕",
    },
    {
      name: "In Progress",
      description: "Action is being taken on your issue.",
      icon: "↗",
    },
    {
      name: "Resolved",
      description: "Your reported issue has been resolved.",
      icon: "✓",
    },
  ];

  useEffect(() => {
    const fetchDetails = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [reportResponse, historyResponse] = await Promise.all([
          API.get(`/reports/${params.id}`, { headers }),
          API.get(`/reports/${params.id}/history`, { headers }),
        ]);

        setReport(reportResponse.data.report || reportResponse.data);

        const historyData =
          historyResponse.data.history || historyResponse.data;

        setHistory(Array.isArray(historyData) ? historyData : []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load report details."
        );
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchDetails();
    }
  }, [params.id, router]);

  const getStatusClass = (status) => {
    switch (status) {
      case "Submitted":
        return "detailPremiumSubmitted";
      case "Under Review":
        return "detailPremiumReview";
      case "In Progress":
        return "detailPremiumProgress";
      case "Resolved":
        return "detailPremiumResolved";
      default:
        return "detailPremiumDefault";
    }
  };

  const currentStatusIndex = statuses.findIndex(
    (item) => item.name === report?.status
  );

  const formatDate = (date, includeTime = false) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return parsedDate.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      ...(includeTime && {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });
  };

  if (loading) {
    return (
      <div className="detailPremiumState">
        <div className="detailPremiumLoader"></div>
        <h2>Loading your report</h2>
        <p>Please wait while we retrieve your report details.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="detailPremiumState">
        <div className="detailPremiumStateIcon">!</div>
        <h2>Unable to Load Report</h2>
        <p>{error}</p>
        <Link href="/my-reports" className="detailPremiumBackButton">
          ← Back to My Reports
        </Link>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="detailPremiumState">
        <div className="detailPremiumStateIcon">?</div>
        <h2>Report Not Found</h2>
        <p>The requested report could not be found.</p>
        <Link href="/my-reports" className="detailPremiumBackButton">
          ← Back to My Reports
        </Link>
      </div>
    );
  }

  return (
    <div className="detailPremiumPage">
      <header className="detailPremiumHeader">
        <Link href="/dashboard" className="detailPremiumLogo">
          <span className="detailPremiumLogoIcon">⌂</span>
          <span>
            Civic<span>Fix</span>
          </span>
        </Link>

        <Link href="/my-reports" className="detailPremiumHeaderLink">
          <span>←</span> My Reports
        </Link>
      </header>

      <main className="detailPremiumMain">
        <div className="detailPremiumBreadcrumb">
          <Link href="/dashboard">Dashboard</Link>
          <span>/</span>
          <Link href="/my-reports">My Reports</Link>
          <span>/</span>
          <strong>Report Details</strong>
        </div>

        <section className="detailPremiumIntro">
          <div>
            <span className="detailPremiumEyebrow">
              <span></span>
              YOUR COMMUNITY IMPACT
            </span>

            <h1>Report Details</h1>

            <p>
              Stay informed about your reported issue and follow every step
              towards its resolution.
            </p>
          </div>

          <div className="detailPremiumIntroIcon">↗</div>
        </section>

        <section className="detailPremiumTracking">
          <div className="detailPremiumTrackingHeader">
            <div>
              <span className="detailPremiumSectionLabel">
                LIVE REPORT TRACKING
              </span>
              <h2>Your Progress</h2>
              <p>Follow your report through each stage.</p>
            </div>

            <span className={`detailPremiumBadge ${getStatusClass(report.status)}`}>
              <span></span>
              {report.status}
            </span>
          </div>

          {currentStatusIndex === -1 ? (
            <div className="detailPremiumUnknown">
              Current status: <strong>{report.status}</strong>
            </div>
          ) : (
            <div className="detailPremiumSteps">
              {statuses.map((status, index) => {
                const completed = index <= currentStatusIndex;
                const current = index === currentStatusIndex;

                return (
                  <div
                    className={`detailPremiumStep ${
                      completed ? "completed" : ""
                    } ${current ? "current" : ""}`}
                    key={status.name}
                  >
                    <div className="detailPremiumStepVisual">
                      <div className="detailPremiumStepCircle">
                        {completed ? status.icon : index + 1}
                      </div>

                      {index !== statuses.length - 1 && (
                        <div className="detailPremiumStepLine">
                          <span
                            className={index < currentStatusIndex ? "filled" : ""}
                          ></span>
                        </div>
                      )}
                    </div>

                    <div className="detailPremiumStepText">
                      <h3>{status.name}</h3>
                      <p>{status.description}</p>

                      {current && (
                        <span className="detailPremiumCurrentLabel">
                          CURRENT STAGE
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <div className="detailPremiumGrid">
          <div className="detailPremiumLeft">
            <section className="detailPremiumCard detailPremiumReportCard">
              <div className="detailPremiumCardHeader">
                <div>
                  <span className="detailPremiumSectionLabel">
                    REPORT INFORMATION
                  </span>
                  <h2>Issue Overview</h2>
                </div>

                <span className="detailPremiumCategory">
                  {report.category}
                </span>
              </div>

              <h3 className="detailPremiumReportTitle">{report.title}</h3>

              <div className="detailPremiumDivider"></div>

              <div className="detailPremiumInfoBlock">
                <span className="detailPremiumInfoLabel">DESCRIPTION</span>
                <p>{report.description || "No description available."}</p>
              </div>

              <div className="detailPremiumInfoBlock">
                <span className="detailPremiumInfoLabel">LOCATION</span>
                <p className="detailPremiumLocation">
                  <span>⌖</span>
                  {report.location || "Not available"}
                </p>
              </div>

              <div className="detailPremiumInfoBlock">
                <span className="detailPremiumInfoLabel">SUBMITTED ON</span>
                <p>{formatDate(report.createdAt)}</p>
              </div>

              <div className="detailPremiumReportFooter">
                <span>Current report status</span>
                <span className={`detailPremiumBadge ${getStatusClass(report.status)}`}>
                  <span></span>
                  {report.status}
                </span>
              </div>
            </section>

            <section className="detailPremiumCard detailPremiumImageCard">
              <div className="detailPremiumCardHeader">
                <div>
                  <span className="detailPremiumSectionLabel">
                    VISUAL EVIDENCE
                  </span>
                  <h2>Issue Image</h2>
                </div>
                <span className="detailPremiumImageIcon">▧</span>
              </div>

              {report.image ? (
                <img
                  className="detailPremiumIssueImage"
                  src={report.image}
                  alt={report.title || "Reported issue"}
                />
              ) : (
                <div className="detailPremiumNoImage">
                  <span>▧</span>
                  <h3>No Image Available</h3>
                  <p>No image was uploaded with this report.</p>
                </div>
              )}
            </section>
          </div>

          <div className="detailPremiumRight">
            <section className="detailPremiumRemarks">
              <div className="detailPremiumRemarksIcon">✓</div>

              <div>
                <span className="detailPremiumSectionLabel">
                  OFFICIAL RESPONSE
                </span>
                <h2>Admin Remarks</h2>
                <p>
                  {report.adminRemarks ||
                    "No remarks have been added yet. Any updates from the administrator will appear here."}
                </p>
              </div>
            </section>

            <section className="detailPremiumCard detailPremiumHistoryCard">
              <div className="detailPremiumCardHeader">
                <div>
                  <span className="detailPremiumSectionLabel">
                    REPORT ACTIVITY
                  </span>
                  <h2>Status History</h2>
                </div>

                <span className="detailPremiumHistoryCount">
                  {history.length} {history.length === 1 ? "Update" : "Updates"}
                </span>
              </div>

              {history.length === 0 ? (
                <div className="detailPremiumHistoryEmpty">
                  <span>◷</span>
                  <h3>No Updates Yet</h3>
                  <p>
                    Your report activity will appear here when its status
                    changes.
                  </p>
                </div>
              ) : (
                <div className="detailPremiumTimeline">
                  {history.map((item) => (
                    <div className="detailPremiumTimelineItem" key={item._id}>
                      <div className="detailPremiumTimelineMarker">
                        <span></span>
                      </div>

                      <div className="detailPremiumTimelineContent">
                        <span className="detailPremiumTimelineDate">
                          {formatDate(item.createdAt, true)}
                        </span>

                        <h3>
                          {item.previousStatus} <span>→</span> {item.newStatus}
                        </h3>

                        <p>
                          {item.remarks || "No additional remarks provided."}
                        </p>

                        <div className="detailPremiumTimelineAdmin">
                          <span>↗</span>
                          Updated by {item.updatedBy?.name || "Admin"}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>

        <Link href="/my-reports" className="detailPremiumBottomLink">
          <span>←</span>
          Back to All Reports
        </Link>
      </main>
    </div>
  );
}
