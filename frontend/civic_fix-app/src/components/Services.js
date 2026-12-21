export default function Services() {
  return (
    <section id="services" className="servicesPremium">
      <div className="servicesInner">

        <div className="servicesHeader">
          <div className="servicesEyebrow">
            <span></span>
            WHAT WE OFFER
          </div>

          <h2>
            Turning Your Concerns
            <br />
            Into <span>Real Change.</span>
          </h2>

          <p>
            From reporting local problems to tracking their progress,
            CivicFix makes community improvement easier, clearer
            and more accessible.
          </p>
        </div>

        <div className="servicePremiumGrid">

          <div className="servicePremiumCard">
            <div className="serviceCardTop">
              <span className="serviceNumber">01 / REPORT</span>
              <div className="serviceIcon serviceIconGreen">
                <svg viewBox="0 0 48 48" fill="none">
                  <path d="M15 7H29L37 15V39H15V7Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
                  <path d="M28 7V16H37M20 24H32M20 30H32M20 36H28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M10 13V43H32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>
            </div>

            <div className="serviceCardContent">
              <span className="serviceSmallLabel">MAKE YOURSELF HEARD</span>
              <h3>Report an Issue</h3>
              <p>
                Found a problem in your neighborhood? Submit a
                report with its details, location and an image.
              </p>
            </div>

            <div className="serviceCardBottom">
              <span>01</span>
              <span className="serviceArrow">↗</span>
            </div>
          </div>

          <div className="servicePremiumCard featuredService">
            <div className="serviceCardTop">
              <span className="serviceNumber">02 / TRACK</span>
              <div className="serviceIcon serviceIconGold">
                <svg viewBox="0 0 48 48" fill="none">
                  <path d="M24 42S10 29.5 10 19A14 14 0 0 1 38 19C38 29.5 24 42 24 42Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
                  <circle cx="24" cy="19" r="5" stroke="currentColor" strokeWidth="2.5"/>
                  <path d="M17 31H31" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>
            </div>

            <div className="serviceCardContent">
              <span className="serviceSmallLabel">STAY IN THE LOOP</span>
              <h3>Track Your Progress</h3>
              <p>
                Stay informed with status updates and follow
                your submitted reports throughout the process.
              </p>
            </div>

            <div className="serviceCardBottom">
              <span>02</span>
              <span className="serviceArrow">↗</span>
            </div>
          </div>

          <div className="servicePremiumCard">
            <div className="serviceCardTop">
              <span className="serviceNumber">03 / IMPACT</span>
              <div className="serviceIcon serviceIconGreen">
                <svg viewBox="0 0 48 48" fill="none">
                  <circle cx="18" cy="16" r="6" stroke="currentColor" strokeWidth="2.5"/>
                  <circle cx="32" cy="18" r="5" stroke="currentColor" strokeWidth="2.5"/>
                  <path d="M6 39C6 31.8 11.4 27 18 27C24.6 27 30 31.8 30 39M27 29C34 27.5 41 32 42 39" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M23 8L26 5L29 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>

            <div className="serviceCardContent">
              <span className="serviceSmallLabel">GROW TOGETHER</span>
              <h3>Improve Communities</h3>
              <p>
                Help administrators identify local concerns
                and contribute towards better neighborhoods.
              </p>
            </div>

            <div className="serviceCardBottom">
              <span>03</span>
              <span className="serviceArrow">↗</span>
            </div>
          </div>

        </div>

        <div className="servicesBottomNote">
          <span className="servicesBottomIcon">✦</span>
          <p>Better neighborhoods begin with people who care.</p>
        </div>

      </div>
    </section>
  );
}
