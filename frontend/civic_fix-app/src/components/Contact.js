import Link from "next/link";
export default function Contact() {
  return (
    <section id="contact" className="contactPremium">
      <div className="contactPremiumInner">

        <div className="contactEyebrow">
          <span></span>
          BE THE CHANGE
          <span></span>
        </div>

        <h2>
          Your Community.
          <br />
          <span>Your Voice. Your Impact.</span>
        </h2>

        <p className="contactDescription">
          Every neighborhood deserves a better tomorrow.
          Speak up about local issues, share your concerns
          and take the first step towards meaningful change.
        </p>

        <div className="contactActions">
          <Link href="/register" className="contactPrimaryBtn">
            Get Started Today
            <span>↗</span>
          </Link>

          <Link href="/login" className="contactSecondaryBtn">
            Already a member? Login
          </Link>
        </div>

        <div className="contactNote">
          <span>✦</span>
          Together, we can build communities that thrive.
        </div>

        <div className="contactDecoration">
          <div className="contactCircle contactCircleOne"></div>
          <div className="contactCircle contactCircleTwo"></div>
          <div className="contactCircle contactCircleThree"></div>
          <span className="contactDecorationIcon">⌂</span>
          <span className="contactDecorationSpark">✦</span>
        </div>

        <div className="contactBottomLine">
          <span>CIVICFIX</span>
          <span>BUILDING BETTER COMMUNITIES</span>
        </div>

      </div>
    </section>
  );
}
