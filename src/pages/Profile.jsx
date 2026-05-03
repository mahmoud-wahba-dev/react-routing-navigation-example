import React from "react";
import { useLocation } from "react-router-dom";

const Profile = () => {
  const location = useLocation();
  const userId = location.state?.userId ?? "Unknown";

  const profileHighlights = [
    { label: "Projects shipped", value: "38" },
    { label: "Avg. reply time", value: "12 min" },
    { label: "Client rating", value: "4.97/5" },
  ];

  const activityFeed = [
    {
      title: "Updated portfolio summary",
      detail: "Refined the brand story and added a new launch case study.",
      time: "Today · 09:40",
    },
    {
      title: "Reviewed design handoff",
      detail: "Checked spacing, colors, and responsive behavior on three pages.",
      time: "Yesterday · 16:15",
    },
    {
      title: "Scheduled client sync",
      detail: "Booked a strategy call for next Monday to confirm next steps.",
      time: "Mon · 11:00",
    },
  ];

  return (
    <div className="page page-fade">
      <section className="profile-shell">
        <div className="profile-hero">
          <div className="profile-copy">
            <p className="eyebrow">User Space</p>
            <h1>Profile dashboard</h1>
            <p className="profile-intro">
              A polished personal overview with route-based user data, role
              details, and a live activity snapshot. The logic stays the same;
              the presentation now feels like a real account page.
            </p>
            <div className="profile-badges">
              <span className="profile-badge">Verified creator</span>
              <span className="profile-badge">Remote friendly</span>
              <span className="profile-badge">Available for new work</span>
            </div>
          </div>
          <div className="profile-portrait">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80"
              alt="Profile portrait"
            />
            <div className="profile-portrait-card">
              <p>Current user id</p>
              <strong>{userId}</strong>
              <span>This value still comes from route state.</span>
            </div>
          </div>
        </div>

        <section className="content-wrap profile-content">
          <div className="profile-overview">
            <div>
              <h2 className="section-title">About the account</h2>
              <p className="meta">
                Product designer focused on clean interfaces, fast handoffs, and
                high-trust collaboration across client projects.
              </p>
            </div>
            <div className="profile-meta-card info-box">
              <p className="meta">Primary role</p>
              <strong>Creative Lead</strong>
              <p className="meta">Based in Cairo, working globally.</p>
            </div>
          </div>

          <div className="grid-cards profile-stats">
            {profileHighlights.map((item) => (
              <article className="card profile-stat" key={item.label}>
                <div className="card-body">
                  <span className="meta">{item.label}</span>
                  <h3>{item.value}</h3>
                </div>
              </article>
            ))}
          </div>

          <div className="profile-grid">
            <article className="info-box profile-story">
              <p className="eyebrow">Profile notes</p>
              <h3>What this account is set up for</h3>
              <p>
                This screen now feels like a real portfolio/profile destination:
                compact, visual, and easy to scan. The user id route state is
                still shown prominently for debugging or follow-up API calls.
              </p>
              <ul className="profile-list">
                <li>Case study approvals</li>
                <li>Client communication</li>
                <li>Draft content review</li>
              </ul>
            </article>

            <article className="info-box profile-story profile-timeline">
              <p className="eyebrow">Recent activity</p>
              <h3>Latest updates</h3>
              <div className="timeline-list">
                {activityFeed.map((item) => (
                  <div className="timeline-item" key={item.title}>
                    <div className="timeline-dot" />
                    <div>
                      <strong>{item.title}</strong>
                      <p className="meta">{item.detail}</p>
                      <span className="meta timeline-time">{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>
      </section>
    </div>
  );
};

export default Profile;
