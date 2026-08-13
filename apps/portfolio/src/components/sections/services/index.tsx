import { SYMPTOMS } from "@/content/services";
import { ServicesIsland } from "./island";
import "./services.css";

const START_AT = "SAAS & MVP";

type Props = {
  showPrices?: boolean;
};

export function Services({ showPrices = true }: Props) {
  const startIndex = Math.max(
    0,
    SYMPTOMS.findIndex((s) => s.nameA === START_AT),
  );

  return (
    <section
      className="plate services"
      id="services"
      data-active={startIndex}
    >
      <div className="services__inner">
        <div className="services__container">
          <div className="services__grid-pattern" />
          <div className="services__gradient-bg" />
          <div className="services__border" />

          <div className="services__content">
            <canvas data-ref="overlay" className="services__overlay" />

            <div className="services__intro">
              <h2 className="services__title">
                SYMPTOMS, <span>THEN A FIX.</span>
              </h2>
              <p className="services__description">
                Full-stack builds, Next.js interfaces, AI automation. Turn the
                dial to the sentence that sounds like your week — the fix, the
                scope and the price are already written.
              </p>
            </div>

            <div className="services__divider-1" />

            <div data-ref="mainRow" className="services__main-row">
              <div data-ref="dialCol" className="services__dial-col">
                <div className="services__dial-inner">
                  <div
                    data-ref="dialWrap"
                    tabIndex={0}
                    className="services__dial-wrap"
                  >
                    <canvas
                      data-ref="dialCanvas"
                      className="services__dial-canvas"
                    />
                    <div className="services__dial-center">
                      {SYMPTOMS.map((symptom, i) => (
                        <div key={symptom.nameA} data-dial-panel={i}>
                          <div className="services__symptom-name-a">
                            {symptom.nameA}
                          </div>
                          <div className="services__symptom-name-b">
                            {symptom.nameB}
                          </div>
                        </div>
                      ))}
                      <div className="services__dial-divider" />
                      <div className="services__drag-hint">
                        ( DRAG TO TURN )
                      </div>
                    </div>
                  </div>

                  <div
                    data-symptom="0"
                    className="services__symptom-label services__symptom-label--0"
                  >
                    STALLED LAUNCH
                  </div>
                  <div
                    data-symptom="1"
                    className="services__symptom-label services__symptom-label--1"
                  >
                    LOOKS CHEAP
                  </div>
                  <div
                    data-ref="botLabel"
                    data-symptom="2"
                    className="services__symptom-label services__symptom-label--2"
                  >
                    MANUAL BUSYWORK
                  </div>
                  <div
                    data-symptom="3"
                    className="services__symptom-label services__symptom-label--3"
                  >
                    KEY DEV GONE
                  </div>
                </div>
              </div>

              <div data-ref="orderCol" className="services__order-col">
                {SYMPTOMS.map((symptom, i) => (
                  <div key={symptom.nameA} data-order-panel={i}>
                    <div className="services__quote-section">
                      <p className="services__quote">{symptom.quote}</p>
                      <p className="services__gain">{symptom.gain}</p>
                    </div>

                    <div className="services__items-section">
                      <div className="services__items-label">
                        WHAT LANDS IN YOUR ACCOUNTS
                      </div>
                      <div className="services__items-grid">
                        {symptom.items.map((item) => (
                          <div key={item} className="services__item">
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="services__pricing-section">
                      <div className="services__pricing-row">
                        <div className="services__time-block">
                          <div className="services__time-label">TYPICALLY</div>
                          <div className="services__time-value">
                            {symptom.time}
                          </div>
                        </div>
                        {showPrices && (
                          <div className="services__price-block">
                            <div className="services__price-label">
                              FIXED PRICE FROM
                            </div>
                            <div className="services__price-value">
                              {symptom.price}
                            </div>
                          </div>
                        )}
                        <div className="services__cta-container">
                          <a
                            href={`mailto:hello@tabsircg.com?subject=${encodeURIComponent(symptom.subj + " — enquiry")}`}
                            className="cta"
                          >
                            [ START WITH THIS → ]
                          </a>
                        </div>
                      </div>

                      <div className="services__benefits-row">
                        <span>REPLY IN 12 HOURS</span>
                        <span className="services__benefit-divider" />
                        <span>FIXED PRICE — NO RETAINER</span>
                        <span className="services__benefit-divider" />
                        <span>30 DAYS OF BUG COVER</span>
                        <span className="services__benefit-divider" />
                        <span>FIRST MILESTONE REFUNDABLE</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div data-ref="band" className="services__band" />

            <div className="services__faq-wrapper">
              <div className="services__faq-header">
                <span className="services__faq-header-label">
                  BEFORE YOU ASK —
                </span>
                {SYMPTOMS.map((symptom, i) => (
                  <span
                    key={symptom.nameA}
                    data-title-panel={i}
                    className="services__faq-header-title"
                  >
                    {symptom.nameA} {symptom.nameB}
                  </span>
                ))}
              </div>

              <div
                data-ref="faqBox"
                data-open="0"
                className="services__faq-box"
              >
                {SYMPTOMS.map((symptom, i) => (
                  <div key={symptom.nameA} data-faq-panel={i}>
                    {symptom.faq.map((row, rowIndex) => (
                      <div
                        key={row.q}
                        data-faq-row={rowIndex}
                        className="services__faq-item"
                      >
                        <div className="services__faq-question">
                          <div className="services__faq-q-text">{row.q}</div>
                          <div className="services__faq-tag">{row.tag}</div>
                        </div>
                        <div className="services__faq-answer-wrapper">
                          <div className="services__faq-answer">
                            <p className="services__faq-answer-text">{row.a}</p>
                            <div className="services__faq-answer-details">
                              <span>{row.d1}</span>
                              <span className="services__faq-detail-divider" />
                              <span>{row.d2}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <div className="services__footer-section">
                <span className="services__footer-text">
                  A question the dial doesn't answer? Send the symptom in one
                  sentence — you get a scope and a price back, not a sales call.
                </span>
                <a
                  href="mailto:hello@tabsircg.com"
                  className="services__footer-link"
                >
                  HELLO@TABSIRCG.COM
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ServicesIsland />
    </section>
  );
}
