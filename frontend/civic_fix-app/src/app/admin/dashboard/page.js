"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import API from "../../../lib/api";
export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState(null);
  const [recentReports, setRecentReports] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      setError("");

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

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const [statsResponse, reportsResponse, usersResponse] =
          await Promise.all([
            API.get("/reports/stats", config),
            API.get("/reports", config),
            API.get("/users", config),
          ]);

        setStats(statsResponse.data.statistics || {});

        const allReports = reportsResponse.data.reports || [];

        const sortedReports = [...allReports].sort(
          (a, b) =>
            new Date(b.createdAt || 0) -
            new Date(a.createdAt || 0)
        );

        setRecentReports(sortedReports.slice(0, 5));

        const users =
          usersResponse.data.users || usersResponse.data;

        setTotalUsers(
          Array.isArray(users) ? users.length : 0
        );

      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load dashboard information."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    };

    fetchDashboardData();
  }, [router, refreshKey]);

  const handleRefresh = () => {
    setRefreshing(true);
    setRefreshKey((prev) => prev + 1);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  const totalReports = stats?.totalReports ?? 0;
  const resolvedReports = stats?.resolved ?? 0;

  const resolutionRate =
    totalReports > 0
      ? Math.round((resolvedReports / totalReports) * 100)
      : 0;

  const statusData = [
    {
      label: "Submitted",
      value: stats?.submitted ?? 0,
      className: "adminOverviewSubmitted",
      icon: "◷",
    },
    {
      label: "Under Review",
      value: stats?.underReview ?? 0,
      className: "adminOverviewReview",
      icon: "◎",
    },
    {
      label: "In Progress",
      value: stats?.inProgress ?? 0,
      className: "adminOverviewProgress",
      icon: "↗",
    },
    {
      label: "Resolved",
      value: resolvedReports,
      className: "adminOverviewResolved",
      icon: "✓",
    },
  ];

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

  return (
    <div className="adminPremiumPage">

      <header className="adminPremiumHeader">

        <Link href="/" className="adminPremiumLogo">
          <span className="adminPremiumLogoIcon">⌂</span>
          <span>Civic<span>Fix</span></span>
        </Link>

        <nav className="adminPremiumNav">
          <Link href="/admin/dashboard" className="adminNavActive">
            Overview
          </Link>
          <Link href="/admin/reports">Reports</Link>
          <Link href="/admin/users">Users</Link>
        </nav>

        <button
          onClick={handleLogout}
          className="adminPremiumLogout"
        >
          Logout <span>↗</span>
        </button>

      </header>

      <main className="adminPremiumMain">

        <section className="adminWelcomeBanner">

          <div className="adminWelcomeContent">
            <span className="adminWelcomeEyebrow">
              CIVICFIX / ADMINISTRATION
            </span>

            <h1>
              Platform Overview<span>.</span>
            </h1>

            <p>
              Welcome to your administration workspace.
              Monitor community concerns, manage citizens
              and turn reports into meaningful action.
            </p>

            <Link href="/admin/reports" className="adminWelcomeButton">
              Explore Reports <span>→</span>
            </Link>
          </div>

          <div className="adminWelcomeVisual">
            <div className="adminWelcomeCircle"></div>
            <div className="adminWelcomeBuilding">⌂</div>
            <div className="adminWelcomeFloating">
              <span>✓</span>
              Community Progress
            </div>
          </div>

        </section>

        <section className="adminOverviewHeading">

          <div>
            <span>YOUR PLATFORM AT A GLANCE</span>
            <h2>Performance Overview</h2>
            <p>Key statistics and activity across CivicFix.</p>
          </div>

          <div className="adminDashboardHeadingActions">

            <button
              className="adminRefreshButton"
              onClick={handleRefresh}
              disabled={loading || refreshing}
            >
              {refreshing ? "↻ Refreshing..." : "↻ Refresh Data"}
            </button>

            <Link href="/admin/reports">
              All Reports →
            </Link>

          </div>

        </section>

        {loading && (
          <div className="adminDashboardMessage">
            <span className="adminDashboardSpinner"></span>
            <p>
              {refreshing
                ? "Refreshing platform information..."
                : "Loading dashboard information..."}
            </p>
          </div>
        )}

        {error && (
          <div className="adminDashboardError">
            {error}
          </div>
        )}

        {!loading && !error && stats && (
          <>

            <section className="adminPremiumStats">

              <div className="adminPremiumStatCard adminTotalStat">
                <div className="adminStatTop">
                  <span>Total Reports</span>
                  <span className="adminStatIcon">▤</span>
                </div>
                <h3>{totalReports}</h3>
                <p>All community submissions</p>
                <span className="adminStatBottom">Platform activity</span>
              </div>

              <div className="adminPremiumStatCard">
                <div className="adminStatTop">
                  <span>Registered Users</span>
                  <span className="adminStatIcon">♙</span>
                </div>
                <h3>{totalUsers}</h3>
                <p>Registered platform accounts</p>
                <span className="adminStatBottom">Community members</span>
              </div>

              <div className="adminPremiumStatCard">
                <div className="adminStatTop">
                  <span>Submitted</span>
                  <span className="adminStatIcon">◷</span>
                </div>
                <h3>{stats.submitted ?? 0}</h3>
                <p>Newly received reports</p>
                <span className="adminStatBottom">Awaiting attention</span>
              </div>

              <div className="adminPremiumStatCard">
                <div className="adminStatTop">
                  <span>In Progress</span>
                  <span className="adminStatIcon">↗</span>
                </div>
                <h3>{stats.inProgress ?? 0}</h3>
                <p>Issues being addressed</p>
                <span className="adminStatBottom">Active resolutions</span>
              </div>

              <div className="adminPremiumStatCard adminResolvedStat">
                <div className="adminStatTop">
                  <span>Resolved</span>
                  <span className="adminStatIcon">✓</span>
                </div>
                <h3>{resolvedReports}</h3>
                <p>Successfully completed</p>
                <span className="adminStatBottom">Completed reports</span>
              </div>

            </section>

            <section className="adminAnalyticsGrid">

              <div className="adminAnalyticsCard">

                <div className="adminAnalyticsHeading">
                  <div>
                    <span>REPORT DISTRIBUTION</span>
                    <h2>Status Breakdown</h2>
                    <p>Current progress of community reports.</p>
                  </div>

                  <div className="adminAnalyticsIcon">▥</div>
                </div>

                <div className="adminStatusBreakdown">

                  {statusData.map((item) => {

                    const percentage =
                      totalReports > 0
                        ? (item.value / totalReports) * 100
                        : 0;

                    return (
                      <div
                        className="adminStatusBreakdownItem"
                        key={item.label}
                      >

                        <div className="adminStatusBreakdownTop">
                          <div className="adminStatusLabel">
                            <span className={`adminStatusMiniIcon ${item.className}`}>
                              {item.icon}
                            </span>
                            <span>{item.label}</span>
                          </div>

                          <div className="adminStatusValue">
                            <strong>{item.value}</strong>
                            <small>{Math.round(percentage)}%</small>
                          </div>
                        </div>

                        <div className="adminStatusTrack">
                          <div
                            className={`adminStatusFill ${item.className}`}
                            style={{
                              width: `${percentage}%`,
                            }}
                          />
                        </div>

                      </div>
                    );
                  })}

                </div>

              </div>

              <div className="adminAnalyticsCard adminResolutionCard">

                <span className="adminResolutionEyebrow">
                  COMPLETION PERFORMANCE
                </span>

                <h2>Resolution Rate</h2>

                <p className="adminResolutionDescription">
                  Percentage of community reports successfully resolved.
                </p>

                <div
                  className="adminResolutionCircle"
                  style={{
                    background: `conic-gradient(#8dbb75 ${resolutionRate * 3.6}deg, #e9eee6 0deg)`,
                  }}
                >
                  <div className="adminResolutionInner">
                    <strong>{resolutionRate}%</strong>
                    <span>Resolved</span>
                  </div>
                </div>

                <div className="adminResolutionStats">
                  <div>
                    <strong>{resolvedReports}</strong>
                    <span>Completed</span>
                  </div>
                  <div>
                    <strong>{totalReports - resolvedReports}</strong>
                    <span>Remaining</span>
                  </div>
                </div>

              </div>

            </section>

            <section className="adminRecentSection">

              <div className="adminOverviewHeading">
                <div>
                  <span>RECENT PLATFORM ACTIVITY</span>
                  <h2>Latest Reports</h2>
                  <p>Recently submitted community concerns.</p>
                </div>

                <Link href="/admin/reports">
                  View All Reports →
                </Link>
              </div>

              {recentReports.length === 0 ? (

                <div className="adminRecentEmpty">
                  <span>▤</span>
                  <h3>No reports yet</h3>
                  <p>New community submissions will appear here.</p>
                </div>

              ) : (

                <div className="adminRecentTableWrapper">

                  <table className="adminRecentTable">

                    <thead>
                      <tr>
                        <th>REPORT DETAILS</th>
                        <th>CATEGORY</th>
                        <th>REPORTED BY</th>
                        <th>DATE</th>
                        <th>STATUS</th>
                        <th>ACTION</th>
                      </tr>
                    </thead>

                    <tbody>

                      {recentReports.map((report) => (

                        <tr key={report._id}>

                          <td>
                            <div className="adminTableReport">
                              <span className="adminTableReportIcon">▤</span>
                              <strong>{report.title}</strong>
                            </div>
                          </td>

                          <td>{report.category}</td>

                          <td>
                            {report.reportedBy?.name || "Unknown"}
                          </td>

                          <td>
                            {report.createdAt
                              ? new Date(report.createdAt).toLocaleDateString()
                              : "N/A"}
                          </td>

                          <td>
                            <span className={getStatusClass(report.status)}>
                              {report.status}
                            </span>
                          </td>

                          <td>
                            <Link
                              href={`/admin/reports/${report._id}`}
                              className="adminTableViewLink"
                            >
                              View →
                            </Link>
                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              )}

            </section>

          </>
        )}

        <section className="adminManagementSection">

          <div className="adminOverviewHeading">
            <div>
              <span>PLATFORM CONTROL CENTER</span>
              <h2>Administration Tools</h2>
              <p>Manage the key areas of your CivicFix platform.</p>
            </div>
          </div>

          <div className="adminPremiumActions">

            <div className="adminPremiumActionCard">
              <div className="adminActionIcon">▤</div>

              <span className="adminActionNumber">01 / REPORT MANAGEMENT</span>

              <h3>Manage Reports</h3>

              <p>
                Review citizen submissions, examine issue details
                and update report statuses as progress is made.
              </p>

              <Link href="/admin/reports">
                Explore Reports <span>→</span>
              </Link>
            </div>

            <div className="adminPremiumActionCard">
              <div className="adminActionIcon">♙</div>

              <span className="adminActionNumber">02 / USER MANAGEMENT</span>

              <h3>Manage Users</h3>

              <p>
                View registered citizens, access user information
                and manage accounts across the platform.
              </p>

              <Link href="/admin/users">
                Explore Users <span>→</span>
              </Link>
            </div>

          </div>

        </section>

        <footer className="adminDashboardFooter">
          <span>✓</span>
          CivicFix Administration — Building Better Communities Together.
        </footer>

      </main>
    </div>
  );
}
