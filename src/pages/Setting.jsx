import React from "react";
import { settingsList } from "./mockData";

const Setting = () => {
  const preferenceGroups = [
    {
      title: "Notifications",
      description: "Choose how often the app should keep you in the loop.",
      accent: "Inbox calm",
    },
    {
      title: "Workspace",
      description: "Fine-tune autosave, drafts, and your editing flow.",
      accent: "Focus mode",
    },
    {
      title: "Security",
      description: "Keep an eye on sign-ins and account recovery.",
      accent: "Trusted access",
    },
  ];

  return (
    <div className="page page-fade">
      <section className="settings-shell">
        <div className="settings-hero">
          <div className="settings-copy">
            <p className="eyebrow">Account Preferences</p>
            <h1>Setting center</h1>
            <p className="settings-intro">
              This page is styled as a dedicated control panel with clear
              sections, status chips, and practical dummy content. Nothing about
              the route logic changes.
            </p>
          </div>
          <div className="settings-hero-card">
            <img
              src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80"
              alt="Workspace and settings concept"
            />
            <div>
              <strong>Profile sync</strong>
              <p className="meta">Connected across mobile, web, and desktop.</p>
            </div>
          </div>
        </div>

        <section className="content-wrap settings-content">
          <div className="grid-cards settings-summary">
            {preferenceGroups.map((group) => (
              <article className="card settings-card" key={group.title}>
                <div className="card-body">
                  <span className="settings-chip">{group.accent}</span>
                  <h3>{group.title}</h3>
                  <p className="meta">{group.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="settings-grid">
            <article className="info-box settings-panel">
              <p className="eyebrow">Live preferences</p>
              <h2 className="section-title">Current toggles</h2>
              <div className="settings-list">
                {settingsList.map((item) => (
                  <div className="setting-row" key={item.name}>
                    <div>
                      <strong>{item.name}</strong>
                      <p className="meta">
                        {item.enabled
                          ? "Enabled for this workspace"
                          : "Paused until you switch it back on"}
                      </p>
                    </div>
                    <span
                      className={`setting-pill ${item.enabled ? "is-on" : "is-off"}`}
                    >
                      {item.enabled ? "On" : "Off"}
                    </span>
                  </div>
                ))}
              </div>
            </article>

            <article className="info-box settings-panel settings-side">
              <p className="eyebrow">Suggested setup</p>
              <h3>Recommended balance</h3>
              <p>
                For a cleaner experience, keep notifications focused, drafts on,
                and alerts enabled for sign-in activity only.
              </p>
              <ul className="profile-list">
                <li>Weekly digest instead of daily email spam</li>
                <li>Autosave enabled for unfinished work</li>
                <li>Security alerts pushed to mobile</li>
              </ul>
            </article>
          </div>
        </section>
      </section>
    </div>
  );
};

export default Setting;