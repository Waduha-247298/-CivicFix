"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");
    if (!token || !savedUser) {
      router.push("/login");
      return;
    }
    try {
      const parsedUser = JSON.parse(savedUser);
      if (parsedUser.role !== "citizen") {
        router.push("/admin/dashboard");
        return;
      }
      setUser(parsedUser);
    } catch (error) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      router.push("/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  if (!user) {
    return (
      <div className="citizenDashboardLoading">
        <div className="citizenLoadingSpinner"></div>
        <p>Preparing your dashboard...</p>
      </div>
    );
  }

  const firstName = user.name?.trim().split(" ")[0] || "Citizen";

  const initials =
    user.name
      ?.trim()
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "C";

  return (
    <div className="citizenDashboard">
      <header className="citizenHeader">
        <Link href="/" className="citizenLogo">
          <span className="citizenLogoIcon">⌂</span>
          <span>
            Civic<span>Fix</span>
          </span>
        </Link>

        <div className="citizenHeaderRight">
          <Link href="/" className="citizenHomeLink">
            Home
          </Link>

          <div className="citizenHeaderDivider"></div>

          <div className="citizenUserProfile">
            <div className="citizenUserAvatar">{initials}</div>

            <div className="citizenUserInfo">
              <strong>{user.name}</strong>
              <span>Citizen Account</span>
            </div>
          </div>

          <button onClick={handleLogout} className="citizenLogout">
            <span>Logout</span>
            <span>↗</span>
          </button>
        </div>
      </header>

      <main className="citizenMain">
        {/* Welcome Banner */}
        <section className="citizenPremiumWelcome">
          <div className="citizenWelcomeContent">
            <div className="citizenWelcomeBadge">
              <span></span>
              CITIZEN PORTAL
            </div>

            <h1>
              Your voice.
              <br />
              Your community.
              <br />
              <span>Your impact.</span>
            </h1>

            <p>
              Welcome back, {firstName}. Together, we can create cleaner,
              safer and better neighborhoods. Report local issues and
              stay connected with every update.
            </p>

            <div className="citizenWelcomeActions">
              <Link href="/report-issue" className="citizenPrimaryAction">
                <span>＋</span>
                Report an Issue
                <span>→</span>
              </Link>

              <Link href="/my-reports" className="citizenSecondaryAction">
                Explore My Reports <span>↗</span>
              </Link>
            </div>

            <div className="citizenWelcomeTrust">
              <span>✓</span>
              <p>A better neighborhood starts with one report.</p>
            </div>
          </div>

          <div className="citizenWelcomeVisual">
            <div className="citizenVisualCircle citizenCircleOne"></div>
            <div className="citizenVisualCircle citizenCircleTwo"></div>

            <div className="citizenVisualTopLabel">
              <span></span>
              BUILDING BETTER TOGETHER
            </div>

            <div className="citizenWelcomeIllustration">
              <div className="citizenIllustrationSky">
                <span className="citizenSkySun"></span>
                <span className="citizenSkyCloud cloudOne"></span>
                <span className="citizenSkyCloud cloudTwo"></span>
              </div>

              <div className="citizenIllustrationCity">
                <div className="citizenBuilding buildingOne">
                  <span></span><span></span><span></span><span></span>
                </div>
                <div className="citizenBuilding buildingTwo">
                  <span></span><span></span><span></span><span></span>
                </div>
                <div className="citizenBuilding buildingThree">
                  <span></span><span></span><span></span><span></span>
                </div>
                <div className="citizenHouse">
                  <div className="citizenHouseRoof"></div>
                  <div className="citizenHouseBody">
                    <span></span>
                    <div></div>
                  </div>
                </div>
              </div>

              <div className="citizenIllustrationGround">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="citizenIllustrationText">
                <strong>Better Together</strong>
                <span>Stronger communities begin here.</span>
              </div>
            </div>

            <div className="citizenFloatingTag">
              <span>✓</span>
              Every voice matters
            </div>

            <div className="citizenFloatingMini">
              <span>✦</span>
              Positive change
            </div>
          </div>
        </section>

        {/* Workspace Introduction */}
        <section className="citizenWorkspaceHeading">
          <div>
            <span className="citizenSectionEyebrow">
              YOUR PERSONAL WORKSPACE
            </span>
            <h2>Make a Difference</h2>
            <p>
              Take action, share your concerns and help improve your
              neighborhood.
            </p>
          </div>

          <div className="citizenWorkspaceLabel">
            <span></span>
            CITIZEN WORKSPACE
          </div>
        </section>

        {/* Action Cards */}
        <section className="citizenPremiumGrid">
          <article className="citizenPremiumCard reportActionCard">
            <div className="citizenPremiumCardTop">
              <div className="citizenPremiumIcon reportIcon">
                <span>＋</span>
              </div>
              <span className="citizenPremiumNumber">01 / REPORT</span>
            </div>

            <div className="citizenPremiumCardContent">
              <span className="citizenCardEyebrow">MAKE YOUR VOICE HEARD</span>
              <h3>Report an Issue</h3>
              <p>
                Spotted a problem in your area? Submit its details and
                help the concerned authorities take action.
              </p>
            </div>

            <Link href="/report-issue" className="citizenPremiumLink">
              Create a New Report
              <span>↗</span>
            </Link>
          </article>

          <article className="citizenPremiumCard myReportsActionCard">
            <div className="citizenPremiumCardTop">
              <div className="citizenPremiumIcon reportsIcon">
                <span>▤</span>
              </div>
              <span className="citizenPremiumNumber">02 / TRACK</span>
            </div>

            <div className="citizenPremiumCardContent">
              <span className="citizenCardEyebrow">FOLLOW YOUR PROGRESS</span>
              <h3>My Reports</h3>
              <p>
                View your submitted reports, check their current status
                and stay informed about every important update.
              </p>
            </div>

            <Link href="/my-reports" className="citizenPremiumLink">
              View My Reports
              <span>↗</span>
            </Link>
          </article>
        </section>

        {/* Impact Section */}
        <section className="citizenImpactBanner">
          <div className="citizenImpactIcon">✦</div>

          <div className="citizenImpactText">
            <span>THE CIVICFIX PROMISE</span>
            <h3>Small actions. Meaningful change.</h3>
            <p>
              Your contribution matters. Every report is an opportunity
              to make your neighborhood a better place.
            </p>
          </div>

          <Link href="/report-issue" className="citizenImpactLink">
            Take Action <span>→</span>
          </Link>

          <div className="citizenImpactDecoration">CIVICFIX</div>
        </section>

        {/* Footer */}
        <footer className="citizenDashboardFooter">
          <Link href="/" className="citizenFooterBrand">
            Civic<span>Fix</span>
          </Link>

          <span>© 2026 CivicFix. All rights reserved.</span>

          <span className="citizenFooterMessage">
            Made for better communities <strong>♥</strong>
          </span>
        </footer>
      </main>
    </div>
  );
}
