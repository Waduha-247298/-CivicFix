import Link from "next/link";
export default function Footer() {
  return (
    <footer className="footerPremium">
      <div className="footerInner">

        <div className="footerMain">

          <div className="footerBrand">
            <Link href="/" className="footerLogo">
              <span className="footerLogoIcon">⌂</span>
              <span className="footerLogoText">
                Civic<span>Fix</span>
              </span>
            </Link>

            <p>
              Empowering citizens to raise their voices,
              report local concerns and contribute towards
              cleaner, safer and stronger communities.
            </p>

            <div className="footerBrandTag">
              <span></span>
              YOUR COMMUNITY. YOUR VOICE.
            </div>
          </div>

          <div className="footerLinks">
            <h3>Explore</h3>
            <Link href="/">Home <span>↗</span></Link>
            <Link href="/#about">About Us <span>↗</span></Link>
            <Link href="/#services">Our Services <span>↗</span></Link>
            <Link href="/#contact">Contact <span>↗</span></Link>
          </div>

          <div className="footerLinks">
            <h3>Get Started</h3>
            <Link href="/register">Create Account <span>↗</span></Link>
            <Link href="/login">Login <span>↗</span></Link>
            <Link href="/report-issue">Report an Issue <span>↗</span></Link>
            <Link href="/my-reports">My Reports <span>↗</span></Link>
          </div>

          <div className="footerMessage">
            <span className="footerMessageIcon">✦</span>
            <h3>Small Actions.<br />Lasting Impact.</h3>
            <p>
              A better neighborhood begins when someone
              chooses to make a difference.
            </p>
            <Link href="/register" className="footerCTA">
              Join CivicFix <span>→</span>
            </Link>
          </div>

        </div>

        <div className="footerBottom">
          <p>© 2026 CivicFix. All rights reserved.</p>

          <p>
            Made for better communities <span>♥</span>
          </p>

          <Link href="/">Back to Home ↑</Link>
        </div>

      </div>
    </footer>
  );
}
