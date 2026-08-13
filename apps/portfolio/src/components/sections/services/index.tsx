"use client";

import { useState, CSSProperties } from "react";
import { useToy } from "@/toys/use-toy";
import { mountServicesDial, SYMPTOMS } from "@/toys/services-dial";
import "./services.css";

export function Services() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [faqOpen, setFaqOpen] = useState(0);

  const rootRef = useToy(mountServicesDial, {
    startAt: "SAAS & MVP",
    showPrices: true,
    onSelect: setSelectedIdx,
  });

  const symptom = SYMPTOMS[selectedIdx];

  return (
    <section ref={rootRef} className="plate services" id="services">
      <div className="services__inner">
        <div className="services__container">
          <div className="services__grid-pattern" />
          <div className="services__gradient-bg" />
          <div className="services__border" />

          <div className="services__content">
            <canvas data-ref="overlay" className="services__overlay" />

            <div className="services__header">SERVICES — WHAT I TAKE ON</div>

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
                      <div className="services__symptom-name-a">
                        {symptom.nameA}
                      </div>
                      <div className="services__symptom-name-b">
                        {symptom.nameB}
                      </div>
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
                      <div className="services__time-value">{symptom.time}</div>
                    </div>
                    {true && (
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
                        className="services__cta cta"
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
            </div>

            <div data-ref="band" className="services__band" />

            <div className="services__faq-wrapper">
              <div className="services__faq-header">
                <span className="services__faq-header-label">
                  BEFORE YOU ASK —
                </span>
                <span className="services__faq-header-title">
                  {symptom.nameA + " " + symptom.nameB}
                </span>
              </div>

              <div data-ref="faqBox" className="services__faq-box">
                {symptom.faq.map((row, idx) => {
                  const isOpen = idx === faqOpen;
                  return (
                    <div
                      key={row.q}
                      className="services__faq-item"
                      onClick={() => setFaqOpen(idx)}
                      onMouseEnter={() => setFaqOpen(idx)}
                      style={
                        { "--rows": isOpen ? "1fr" : "0fr" } as CSSProperties
                      }
                    >
                      <div className="services__faq-question">
                        <div
                          className={`services__faq-q-text ${isOpen ? "services__faq-q-open" : "services__faq-q-closed"}`}
                        >
                          {row.q}
                        </div>
                        <div
                          className={`services__faq-tag ${isOpen ? "services__faq-tag-open" : "services__faq-tag-closed"}`}
                        >
                          {row.tag}
                        </div>
                      </div>
                      <div
                        className="services__faq-answer-wrapper"
                        style={{ gridTemplateRows: `var(--rows)` }}
                      >
                        <div
                          className="services__faq-answer"
                          style={{ opacity: isOpen ? 1 : 0 }}
                        >
                          <p className="services__faq-answer-text">{row.a}</p>
                          <div className="services__faq-answer-details">
                            <span>{row.d1}</span>
                            <span className="services__faq-detail-divider" />
                            <span>{row.d2}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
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
    </section>
  );
}
