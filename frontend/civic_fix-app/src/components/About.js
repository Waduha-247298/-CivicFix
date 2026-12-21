export default function About() {
  return (
    <section id="about" className="aboutPremium">
      <div className="aboutPremiumInner">

        <div className="aboutPremiumLeft">
          <div className="aboutEyebrow">
            <span></span>
            ABOUT CIVICFIX
          </div>

          <h2>
            Change Begins
            <br />
            With <span>Your Voice.</span>
          </h2>

          <p className="aboutMainText">
            Every neighborhood deserves attention. CivicFix connects
            citizens with meaningful community improvement by making
            local issue reporting simple, transparent and accessible.
          </p>

          <div className="aboutPremiumPromise">
            <span className="aboutPromiseIcon">✦</span>
            <p>
              A simple report today can help create a better
              neighborhood tomorrow.
            </p>
          </div>

          <div className="aboutHighlights">
            <div className="aboutHighlightItem">
              <span className="highlightNumber">01</span>
              <div>
                <h3>Report with Ease</h3>
                <p>Share local concerns through one simple platform.</p>
              </div>
            </div>

            <div className="aboutHighlightItem">
              <span className="highlightNumber">02</span>
              <div>
                <h3>Follow Every Update</h3>
                <p>Stay informed as administrators review your reports.</p>
              </div>
            </div>

            <div className="aboutHighlightItem">
              <span className="highlightNumber">03</span>
              <div>
                <h3>Make a Difference</h3>
                <p>Become part of positive neighborhood change.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="aboutPremiumRight">
          <div className="aboutVisual">
            <div className="aboutVisualSky">
              <div className="aboutVisualSun"></div>
              <div className="aboutVisualCloud cloudOne"></div>
              <div className="aboutVisualCloud cloudTwo"></div>
            </div>

            <div className="aboutVisualCity">
              <div className="aboutCityBuilding cityOne"></div>
              <div className="aboutCityBuilding cityTwo"></div>
              <div className="aboutCityBuilding cityThree"></div>
              <div className="aboutCityBuilding cityFour"></div>
            </div>

            <div className="aboutVisualPark">
              <div className="aboutParkTree parkTreeOne">♣</div>
              <div className="aboutParkTree parkTreeTwo">♣</div>
              <div className="aboutParkPath"></div>
            </div>

            <div className="aboutVisualContent">
              <span className="aboutVisualIcon">⌂</span>
              <p className="aboutVisualSmall">THE CIVICFIX PROMISE</p>

              <h3>
                Stronger
                <br />
                Communities.
                <br />
                Better Tomorrow.
              </h3>

              <div className="aboutVisualLine"></div>

              <p className="aboutVisualBottom">
                Together, we can make our neighborhoods better
                places to live.
              </p>
            </div>

            <div className="aboutVisualTag">
              <span>✓</span> Your Voice Matters
            </div>

            <div className="aboutVisualCorner">
              <span>✦</span> COMMUNITY
              <strong>FIRST</strong>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
