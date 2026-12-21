import Link from "next/link";
export default function Hero() {
  return (
    <section className="heroPremium">
      <div className="heroPremiumGlow"></div>

      <div className="heroPremiumContent">
        <div className="heroPremiumTag">
          <span className="heroPremiumTagDot"></span>
          BUILDING BETTER COMMUNITIES TOGETHER
        </div>

        <h1>
          Make Your Community
          <span>Better, Together.</span>
        </h1>

        <p className="heroPremiumDescription">
          Your voice can make a difference. Report neighborhood
          problems, follow their progress, and help create cleaner,
          safer and better communities for everyone.
        </p>

        <div className="heroPremiumButtons">
          <Link href="/register" className="heroPremiumPrimary">
            Report an Issue <span>→</span>
          </Link>

          <Link href="/login" className="heroPremiumSecondary">
            <span>◎</span> Track Your Report
          </Link>
        </div>

        <div className="heroPremiumBenefits">
          <div><span>✓</span> Easy Reporting</div>
          <div><span>✓</span> Transparent Updates</div>
          <div><span>✓</span> Community Impact</div>
        </div>
      </div>

      <div className="heroPremiumVisual">
        <div className="heroPremiumScene">
          <div className="heroPremiumSun"></div>

          <div className="heroPremiumSkyline">
            <div className="heroBuilding buildingOne"></div>
            <div className="heroBuilding buildingTwo"></div>
            <div className="heroBuilding buildingThree"></div>
            <div className="heroBuilding buildingFour"></div>
            <div className="heroBuilding buildingFive"></div>
          </div>

          <div className="heroPremiumGround">
            <div className="heroPremiumTree treeOne">♣</div>
            <div className="heroPremiumTree treeTwo">♣</div>
            <div className="heroPremiumPath"></div>
          </div>

          <div className="heroPremiumMainCard">
            <div className="heroPremiumCardTop">
              <span className="heroPremiumCardIcon">⌂</span>
              <span className="heroPremiumCardBadge">
                COMMUNITY FIRST
              </span>
            </div>

            <h2>Better Streets Start Here.</h2>

            <p>
              Small actions can create meaningful changes.
              Your report is the first step.
            </p>

            <div className="heroPremiumCardFooter">
              <span></span>
              Building a better tomorrow
            </div>
          </div>

          <div className="heroPremiumFloatingCard">
            <div className="heroPremiumCheck">✓</div>
            <div>
              <strong>Your Voice Matters</strong>
              <small>Make a positive difference</small>
            </div>
          </div>
        </div>

        <div className="heroPremiumVisualLabel">
          <span>✦</span>
          Together for a better tomorrow
        </div>
      </div>
    </section>
  );
}
