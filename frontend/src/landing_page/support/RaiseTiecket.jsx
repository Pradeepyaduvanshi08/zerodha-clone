import React, { useState } from "react";

const topics = [
  {
    title: "Account Opening",
    icon: "fa-plus-circle",
    items: ["Resident individual", "Minor", "Non Resident Indian (NRI)", "Company, Partnership, HUF and LLP"],
  },
  {
    title: "Your Zerodha Account",
    icon: "fa-user-circle-o",
    items: ["Your Profile", "Account modification", "Client Master Report (CMR)", "Nomination"],
  },
  {
    title: "Kite",
    icon: "fa-bolt",
    items: ["IPO", "Trading FAQs", "Margin Trading Facility (MTF)", "Charts and orders"],
  },
  {
    title: "Funds",
    icon: "fa-rupee",
    items: ["Add money", "Withdraw money", "Add bank accounts", "eMandates"],
  },
  {
    title: "Console",
    icon: "fa-at",
    items: ["Portfolio", "Corporate actions", "Funds statement", "Reports"],
  },
  {
    title: "Coin",
    icon: "fa-circle-o-notch",
    items: ["Mutual funds", "National Pension Scheme (NPS)", "Fixed Deposit (FD)", "Features on Coin"],
  },
];

const quickLinks = [
  "Track account opening",
  "Track segment activation",
  "Intraday margins",
  "Kite user manual",
  "Learn how to create a ticket",
];

function RaiseTickets() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div className="container py-5">
      <div className="row">
        {/* LEFT: topics */}
        <div className="col-12 col-lg-8 mb-4">
          {topics.map((t, i) => (
            <div className="topic-card mb-4" key={t.title}>
              <button
                className="topic-header"
                onClick={() => toggle(i)}
                aria-expanded={openIndex === i}
              >
                <span className="topic-icon">
                  <i className={`fa ${t.icon}`} aria-hidden="true"></i>
                </span>
                <span className="topic-title">{t.title}</span>
                <i
                  className={`fa fa-chevron-down topic-chevron ${
                    openIndex === i ? "rotated" : ""
                  }`}
                  aria-hidden="true"
                ></i>
              </button>

              {openIndex === i && (
                <ul className="topic-body">
                  {t.items.map((item) => (
                    <li key={item}>
                      <a href="#">{item}</a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* RIGHT: notices + quick links */}
        <div className="col-12 col-lg-4">
          <div className="notice-box mb-4">
            <ul className="mb-0">
              <li>
                <a href="#">Revision in BSE transaction charges from January 1, 2027</a>
              </li>
              <li>
                <a href="#">Surveillance measure on scrips - December 2026</a>
              </li>
            </ul>
          </div>

          <div className="quick-links">
            <div className="quick-links-title">Quick links</div>
            {quickLinks.map((q, i) => (
              <a href="#" className="quick-link" key={q}>
                {i + 1}. {q}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RaiseTickets;