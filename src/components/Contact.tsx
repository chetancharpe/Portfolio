import { FormEvent, useState } from "react";
import { MdArrowOutward, MdCheck, MdContentCopy, MdCopyright, MdEmail } from "react-icons/md";
import "./styles/Contact.css";

const NEED_OPTIONS = [
  "AI & ML Solution",
  "Full-Stack Web App",
  "Cybersecurity & Threat Detection",
  "Hiring / Internship Role",
  "Hackathon / Research Collaboration",
  "Other",
];

const RECIPIENT_EMAIL = "chetancharpe07@gmail.com";

const Contact = () => {
  const [name, setName] = useState("");
  const [needType, setNeedType] = useState(NEED_OPTIONS[0]);
  const [query, setQuery] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const buildUrls = () => {
    const cleanName = name.trim();
    const cleanQuery = query.trim();
    const cleanEmail = senderEmail.trim();
    const subject = `[Portfolio Inquiry] ${needType} — from ${cleanName}`;
    const bodyLines = [
      `Name: ${cleanName}`,
      `What I Need: ${needType}`,
      ...(cleanEmail ? [`Reply Email: ${cleanEmail}`] : []),
      "",
      "Query / Details:",
      cleanQuery,
    ];
    const body = bodyLines.join("\n");

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      RECIPIENT_EMAIL
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const mailtoUrl = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    return { gmailUrl, mailtoUrl, body };
  };

  const handleSendToGmail = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !query.trim()) {
      setError("Please enter your name and query before sending.");
      return;
    }
    setError("");
    const { gmailUrl } = buildUrls();
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const handleCopyMessage = () => {
    const { body } = buildUrls();
    navigator.clipboard?.writeText(body).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const { gmailUrl, mailtoUrl } = buildUrls();

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>

        {/* Interactive Inquiry Form -> Direct Gmail Compose */}
        <div className="contact-inquiry-card">
          <div className="contact-inquiry-head">
            <div>
              <span className="contact-inquiry-eyebrow">DIRECT INQUIRY</span>
              <h4 className="contact-inquiry-title">
                Send a message straight to my Gmail
              </h4>
            </div>
            <span className="contact-inquiry-badge">{RECIPIENT_EMAIL}</span>
          </div>

          {sent ? (
            <div className="contact-sent-box">
              <div className="contact-sent-status">
                <MdCheck />
                <span>Gmail compose opened with your message pre-filled</span>
              </div>
              <p className="contact-sent-sub">
                If your browser blocked the popup or you prefer another mail client,
                use the direct options below:
              </p>
              <div className="contact-form-actions">
                <a
                  href={gmailUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-submit-btn"
                  data-cursor="disable"
                >
                  <MdEmail />
                  <span>Open Gmail Again</span>
                  <MdArrowOutward />
                </a>
                <a
                  href={mailtoUrl}
                  className="contact-secondary-btn"
                  data-cursor="disable"
                >
                  <span>Default Mail App</span>
                  <MdArrowOutward />
                </a>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="contact-secondary-btn"
                  data-cursor="disable"
                >
                  <MdContentCopy />
                  <span>{copied ? "Copied!" : "Copy Text"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName("");
                    setQuery("");
                    setSenderEmail("");
                  }}
                  className="contact-reset-link"
                  data-cursor="disable"
                >
                  Write another query
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSendToGmail} className="contact-form" noValidate>
              <div className="contact-form-grid">
                <div className="contact-field">
                  <label htmlFor="contact-name">Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    data-cursor="disable"
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-reply-email">Your Email (Optional)</label>
                  <input
                    id="contact-reply-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    data-cursor="disable"
                  />
                </div>
              </div>

              <div className="contact-field">
                <label>What You Need *</label>
                <div className="contact-need-pills">
                  {NEED_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setNeedType(option)}
                      className={`contact-need-pill ${
                        needType === option ? "is-selected" : ""
                      }`}
                      data-cursor="disable"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-query">Your Query *</label>
                <textarea
                  id="contact-query"
                  rows={4}
                  required
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Describe your query, project idea, timeline, or collaboration details..."
                  data-cursor="disable"
                />
              </div>

              {error && <p className="contact-form-error">{error}</p>}

              <div className="contact-form-actions">
                <button
                  type="submit"
                  className="contact-submit-btn"
                  data-cursor="disable"
                >
                  <MdEmail />
                  <span>Send Direct to Gmail</span>
                  <MdArrowOutward />
                </button>
                <a
                  href={mailtoUrl}
                  onClick={(e) => {
                    if (!name.trim() || !query.trim()) {
                      e.preventDefault();
                      setError("Please enter your name and query before sending.");
                    }
                  }}
                  className="contact-secondary-btn"
                  data-cursor="disable"
                >
                  <span>Open Mail App</span>
                  <MdArrowOutward />
                </a>
              </div>
            </form>
          )}
        </div>

        {/* Connect / Education / Social / Credit */}
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a href={`mailto:${RECIPIENT_EMAIL}`} data-cursor="disable">
                {RECIPIENT_EMAIL}
              </a>
            </p>
            <p>
              <a href="tel:+917722936652" data-cursor="disable">
                +91-7722936652 &bull; Bhopal, MP
              </a>
            </p>
            <h4>Education</h4>
            <p>
              B.Tech AI &amp; ML (CGPA: 8.0/10), Sagar Institute of Science,
              Technology and Research (RGPV) — 2024–2028
            </p>
            <p>
              Class XII (PCMB, 90.8%), Government Excellence School, Chhindwara —
              2023–2024 &bull; Class X (92.6%), Saraswati Shishu Mandir —
              2021–2022
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/chetancharpe"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/chetan-charpe/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href={`mailto:${RECIPIENT_EMAIL}`}
              data-cursor="disable"
              className="contact-social"
            >
              Email <MdArrowOutward />
            </a>
            <a
              href="tel:+917722936652"
              data-cursor="disable"
              className="contact-social"
            >
              Phone <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Chetan Charpe</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
