import React from "react";
import { Link } from "react-router-dom";
import { Container, Table } from "react-bootstrap";

const menuItems = [
  { section: "about", label: "About Hostel" },
  { section: "grievance", label: "Grievance & Committee" },
  { section: "updates", label: "Hostel Updates", isNew: true },
  { section: "wardens", label: "Functionaries & Warden's" },
];

const fees = [
  ["1", "Admission fee (per year)", "Rs. 1,000/-"],
  ["2", "Hostel caution deposit (one-time, refundable)", "Rs. 2,000/-"],
  ["3", "Electrical charges (per semester)", "Rs. 500/-"],
  ["4", "Room rental (per semester)", "Rs. 500/-"],
  ["5", "Services & maintenance (per semester)", "Rs. 500/-"],
  ["6", "Miscellaneous fee", "Rs. 100/-"],
];

const notices = [
  {
    title: "Hostel allotment information",
    description:
      "Refer to the latest university notice for allotment lists and instructions.",
  },
  {
    title: "Hostel fee and payment information",
    description:
      "Review the fee schedule and confirm current payment details with the hostel office.",
  },
  {
    title: "Hostel mess and maintenance updates",
    description:
      "Updates for residents are shared by the respective hostel administration.",
  },
  {
    title: "Student hostel registration",
    description:
      "Submit your student and guardian details using the online registration form.",
    href: "/hostel-registration",
  },
];

const wardens = [
  {
    initials: "GH",
    office: "Girls' Hostel Office",
    assignment: "Hostel warden and resident support",
  },
  {
    initials: "BH",
    office: "Boys' Hostel Office",
    assignment: "Hostel warden and resident support",
  },
  {
    initials: "HO",
    office: "Hostel Administration",
    assignment: "Hostel administration and facilities",
  },
];

const HostelPortalView = ({ match, location }) => {
  const section = match.params.section || "about";
  const tab = new URLSearchParams(location.search).get("tab") || "fee";
  const activeSection = ["about", "grievance", "updates", "wardens"].includes(section)
    ? section
    : "about";

  const breadcrumb =
    activeSection === "updates"
      ? "Hostel Updates"
      : activeSection === "wardens"
        ? "Hostel Functionaries & Warden's"
        : activeSection === "grievance"
          ? "Grievance & Committee"
        : "Campus Hostel";

  return (
    <>
      <div className="breadcrumb-bar">
        <Container fluid>
          <Link to="/">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <span>{breadcrumb}</span>
        </Container>
      </div>
      <Container fluid className="portal-layout">
        <aside className="portal-sidebar">
          <div className="sidebar-heading">
            <span>Menu</span>
            <span aria-hidden="true">→</span>
          </div>
          <nav aria-label="Hostel menu">
            {menuItems.map((item) => (
              <Link
                key={item.section}
                className={
                  activeSection === item.section ? "sidebar-link active" : "sidebar-link"
                }
                to={`/hostel/${item.section}`}
                aria-current={
                  activeSection === item.section ? "page" : undefined
                }
              >
                {item.label}
                {item.isNew && <span className="new-badge">NEW</span>}
              </Link>
            ))}
            <Link className="sidebar-registration" to="/hostel-registration">
              Apply for hostel
              <span aria-hidden="true">↗</span>
            </Link>
          </nav>
          <div className="sidebar-note">
            Student?{" "}
            <Link to="/hostel-registration">Start your registration</Link>
          </div>
        </aside>

        <main className="portal-content">
          {activeSection === "updates" && (
            <section aria-labelledby="updates-title">
              <div className="section-eyebrow">Campus Hostel</div>
              <h2 id="updates-title" className="portal-page-title">
                Hostel Updates
              </h2>
              <p className="portal-intro">
                Announcements and information for BBAU hostel students.
              </p>
              <div className="notice-list">
                {notices.map((notice, index) => (
                  <article className="notice-row" key={notice.title}>
                    <span className="notice-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="notice-copy">
                      <h3>
                        {notice.href ? (
                          <Link to={notice.href}>{notice.title}</Link>
                        ) : (
                          notice.title
                        )}
                        {index === 0 && <span className="new-badge">NEW</span>}
                      </h3>
                      <p>{notice.description}</p>
                    </div>
                    <span className="notice-arrow" aria-hidden="true">
                      →
                    </span>
                  </article>
                ))}
              </div>
              <p className="notice-disclaimer">
                For current allotment lists and official notices, please refer to
                announcements issued by BBAU.
              </p>
            </section>
          )}

          {activeSection === "wardens" && (
            <section aria-labelledby="wardens-title">
              <div className="section-eyebrow">People &amp; support</div>
              <h2 id="wardens-title" className="portal-page-title">
                Functionaries &amp; Warden&apos;s
              </h2>
              <p className="portal-intro">
                Contact the relevant hostel office for resident support and
                current warden contact details.
              </p>
              <div className="directory-table-wrap">
                <Table responsive className="directory-table">
                  <thead>
                    <tr>
                      <th>S. No.</th>
                      <th>Name &amp; office</th>
                      <th>Photo</th>
                      <th>Contact</th>
                    </tr>
                  </thead>
                  <tbody>
                    {wardens.map((warden, index) => (
                      <tr key={warden.office}>
                        <td>{index + 1}</td>
                        <td>
                          <strong>{warden.office}</strong>
                          <em>{warden.assignment}</em>
                        </td>
                        <td>
                          <div
                            className="directory-avatar"
                            aria-label={`${warden.office} placeholder`}
                          >
                            {warden.initials}
                          </div>
                        </td>
                        <td className="contact-placeholder">
                          Contact hostel office
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
              <div className="information-callout">
                <span className="callout-icon" aria-hidden="true">
                  i
                </span>
                <p>
                  Warden names, photographs, and phone numbers are not shown
                  here. Please contact the university hostel office for
                  verified details.
                </p>
              </div>
            </section>
          )}

          {activeSection === "grievance" && (
            <section aria-labelledby="grievance-title">
              <div className="section-eyebrow">Student support</div>
              <h2 id="grievance-title" className="portal-page-title">
                Grievance &amp; Committee
              </h2>
              <p className="portal-intro">
                For a hostel-related concern, contact the warden or hostel
                administration through the official university channels.
              </p>
              <div className="information-panel">
                <div className="section-eyebrow">How to get support</div>
                <h3>Hostel grievance support</h3>
                <p>
                  Share a clear description of your concern with your hostel
                  warden or the hostel office. Include your name, hostel, room
                  number (if assigned), and a way to contact you. For urgent
                  safety concerns, contact campus security or emergency
                  services directly.
                </p>
                <Link className="text-link" to="/hostel/wardens">
                  View hostel office information <span aria-hidden="true">→</span>
                </Link>
              </div>
            </section>
          )}

          {activeSection === "about" && (
            <section aria-labelledby="about-title">
              <div className="section-eyebrow">Campus Hostel</div>
              <h2 id="about-title" className="portal-page-title">
                About Hostel
              </h2>
              <div className="portal-tabs" role="tablist" aria-label="Hostel information">
                {[
                  ["about", "About"],
                  ["mess", "Hostel Mess"],
                  ["fee", "Hostel Fee"],
                ].map(([tabName, label]) => (
                  <Link
                    className={tab === tabName ? "portal-tab active" : "portal-tab"}
                    key={tabName}
                    to={`/hostel/about?tab=${tabName}`}
                    role="tab"
                    aria-selected={tab === tabName}
                  >
                    {label}
                  </Link>
                ))}
              </div>

              {tab === "mess" ? (
                <div className="information-panel">
                  <div className="section-eyebrow">Resident information</div>
                  <h3>Hostel Mess</h3>
                  <p>
                    Mess arrangements, meal timings, and menus are managed by
                    the respective hostel administration. Residents should
                    check the notice board at their hostel for current
                    schedules.
                  </p>
                  <Link className="text-link" to="/hostel/updates">
                    View hostel updates <span aria-hidden="true">→</span>
                  </Link>
                </div>
              ) : tab === "about" ? (
                <div className="information-panel">
                  <div className="section-eyebrow">Welcome to BBAU</div>
                  <h3>Campus Hostels</h3>
                  <p>
                    Find hostel information, updates, and registration in one
                    place. Students can submit an application online without
                    creating an account.
                  </p>
                  <Link className="primary-link" to="/hostel-registration">
                    Hostel registration <span aria-hidden="true">→</span>
                  </Link>
                </div>
              ) : (
                <>
                  <div className="fee-notice">
                    <span className="notice-dot" aria-hidden="true" />
                    Hostel fee schedule
                    <span className="fee-notice-date">
                      Refer to the latest university notification for current
                      charges
                    </span>
                  </div>
                  <div className="fee-table-wrap">
                    <Table responsive className="fee-table">
                      <thead>
                        <tr>
                          <th>Sr. No.</th>
                          <th>Items</th>
                          <th>Rates</th>
                        </tr>
                      </thead>
                      <tbody>
                        {fees.map(([number, item, rate]) => (
                          <tr key={number}>
                            <td>{number}.</td>
                            <td>{item}</td>
                            <td>{rate}</td>
                          </tr>
                        ))}
                        <tr className="fee-total">
                          <td colSpan={2}>Total (illustrative)</td>
                          <td>Rs. 4,600/-</td>
                        </tr>
                      </tbody>
                    </Table>
                  </div>
                  <p className="fee-note">
                    <strong>Note:</strong> The amounts shown are for design
                    reference and may not reflect the current official fee.
                    Confirm fees, exemptions, and payment instructions with
                    BBAU before making a payment.
                  </p>
                </>
              )}
            </section>
          )}
        </main>
      </Container>
    </>
  );
};

export default HostelPortalView;
