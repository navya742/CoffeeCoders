
"use client";

import { useMemo, useState, type CSSProperties } from "react";

type Status = "Confirmed" | "Unclear" | "Missing";

type AnalysisItem = {
  label: string;
  status: Status;
  quote: string | null;
  question: string | null;
};

type BriefItem = AnalysisItem & {
  answer: string;
  start: number;
  end: number;
};

const initialMessage =
  "Hi, I'm Priya. We need a modern look website for our bakery, ASAP. It needs 3 pages: Home, About, Contact. Budget is ₹15,000. Call me on 98765 43210.";

function maskText(
  text: string,
  enabled: boolean,
  names: string
): { text: string; map: Record<string, string> } {
  const map: Record<string, string> = {};
  let count = 0;

  if (!enabled) return { text, map };

  const hide = (pattern: RegExp, kind: string) => {
    text = text.replace(pattern, (match) => {
      const token = `[${kind}_${++count}]`;
      map[token] = match;
      return token;
    });
  };

  hide(/[\w.%+-]+@[\w.-]+\.[a-z]{2,}/gi, "EMAIL");
  hide(/(\+?\d{1,3}[\s-]?)?\b\d{5}[\s-]?\d{5}\b/g, "PHONE");
  hide(/(₹|Rs\.?|INR|\$)\s?\d[\d,]*(\.\d{1,2})?/gi, "BUDGET");

  names
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean)
    .forEach((name) => {
      const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      hide(new RegExp(escaped, "gi"), "NAME");
    });

  return { text, map };
}

function demoAnalysis(text: string): AnalysisItem[] {
  const checks: [
    string,
    RegExp | null,
    RegExp | null,
    string
  ][] = [
    ["Pages", /\b\d+\s+pages?(:[^.\n]*)?/i, null, "Which pages do you need?"],
    [
      "Budget",
      /(\[BUDGET_\d+\]|(₹|rs\.?|\$)\s?\d[\d,]*)/i,
      null,
      "What is your budget?",
    ],
    [
      "Design style",
      null,
      /\b(modern( look)?|simple|clean)\b/i,
      "Is there a website whose look you like?",
    ],
    [
      "Deadline",
      /\b(by|before)\s+\d{1,2}\s+\w+/i,
      /\b(asap|quickly|soon|urgent)\b/i,
      "What date must it go live?",
    ],
    [
      "Content and photos",
      /\b(we|i) will (provide|send)[^.\n]*/i,
      null,
      "Who writes the text and sends photos?",
    ],
    [
      "Hosting",
      /\bhosting\b[^.\n]*/i,
      null,
      "Who arranges hosting and the domain?",
    ],
  ];

  return checks.map(([label, clearPattern, vaguePattern, question]) => {
    const confirmed = clearPattern ? text.match(clearPattern) : null;
    const unclear =
      !confirmed && vaguePattern ? text.match(vaguePattern) : null;
    const match = confirmed || unclear;

    return {
      label,
      status: confirmed ? "Confirmed" : unclear ? "Unclear" : "Missing",
      quote: match ? match[0] : null,
      question: confirmed ? null : question,
    };
  });
}

function restoreMasked(
  value: string | null,
  map: Record<string, string>
): string | null {
  if (!value) return value;
  return Object.entries(map).reduce(
    (result, [token, original]) => result.split(token).join(original),
    value
  );
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Analysis failed. Try again.";
}

export default function Home() {
  const [message, setMessage] = useState(initialMessage);
  const [maskEnabled, setMaskEnabled] = useState(true);
  const [names, setNames] = useState("Priya");
  const [items, setItems] = useState<BriefItem[]>([]);
  const [filter, setFilter] = useState<"All" | Status>("All");
  const [picked, setPicked] = useState<number>(-1);
  const [approved, setApproved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState("");
  const [toast, setToast] = useState("");
  const [hasResults, setHasResults] = useState(false);

  const completed = (item: BriefItem) =>
    item.status === "Confirmed" || item.answer.trim().length > 0;

  const readyCount = items.filter(completed).length;
  const openCount = items.length - readyCount;
  const percentage = items.length
    ? Math.round((readyCount / items.length) * 100)
    : 0;

  const visibleItems = useMemo(
    () =>
      items
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => filter === "All" || item.status === filter),
    [items, filter]
  );

  function notify(text: string) {
    setToast(text);
    window.setTimeout(() => setToast(""), 3000);
  }

  async function analyse() {
    const original = message.trim();

    if (original.length < 10) {
      notify("Paste a longer message first.");
      return;
    }

    setLoading(true);
    setMode("");

    const masked = maskText(original, maskEnabled, names);
    const restore = (value: string | null) =>
      restoreMasked(value, masked.map);

    try {
      let analysis: AnalysisItem[] | null = null;
      let usedDemo = false;

      try {
        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: masked.text }),
        });

        if (response.status === 404 || response.status === 405) {
          analysis = null;
        } else {
          const data = await response.json();

          if (!response.ok) {
            throw new Error(data?.error || "The analysis request failed.");
          }

          if (!Array.isArray(data?.items)) {
            throw new Error(
              "The API response is missing an items array. Check route.ts."
            );
          }

          analysis = data.items;
        }
      } catch (error) {
        if (
          error instanceof TypeError ||
          (error instanceof Error &&
            error.message.toLowerCase().includes("failed to fetch"))
        ) {
          analysis = null;
        } else {
          throw error;
        }
      }

      if (!analysis) {
        await new Promise((resolve) => window.setTimeout(resolve, 500));
        analysis = demoAnalysis(masked.text);
        usedDemo = true;
      }

      const nextItems: BriefItem[] = analysis.map((entry) => {
        const quote = restore(entry.quote);
        const restoredLabel = restore(entry.label) || "Requirement";
        const restoredQuestion = restore(entry.question);
        const start = quote
          ? original.toLowerCase().indexOf(quote.trim().toLowerCase())
          : -1;
        const status: Status =
          entry.status === "Confirmed" && start < 0
            ? "Unclear"
            : entry.status;

        return {
          label: restoredLabel,
          status,
          quote,
          question:
            status === "Confirmed"
              ? null
              : restoredQuestion || "Can you confirm this?",
          answer: "",
          start,
          end: start < 0 || !quote ? -1 : start + quote.trim().length,
        };
      });

      setItems(nextItems);
      setHasResults(true);
      setFilter("All");
      setPicked(-1);
      setApproved(false);
      setMode(
        usedDemo ? "Demo mode: keyword rules, not AI." : "AI analysis complete."
      );
    } catch (error) {
      notify(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  function updateAnswer(index: number, answer: string) {
    setItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, answer } : item
      )
    );
    setApproved(false);
  }

  function reset() {
    setItems([]);
    setPicked(-1);
    setApproved(false);
    setHasResults(false);
    setMode("");
    setFilter("All");
  }

  function copyText(text: string) {
    navigator.clipboard
      .writeText(text)
      .then(() => notify("Copied"))
      .catch(() => notify("Copy was blocked by the browser."));
  }

  function questionsText() {
    return items
      .filter((item) => !completed(item))
      .map((item, index) => `${index + 1}. ${item.question}`)
      .join("\n");
  }

  function briefText() {
    return items
      .map((item) => {
        const value =
          item.answer.trim() ||
          (item.status === "Confirmed" && item.start >= 0
            ? message.slice(item.start, item.end)
            : "To be confirmed");
        return `- ${item.label}: ${value}`;
      })
      .join("\n");
  }

  function downloadSummary() {
    const content = `PROJECT BRIEF\n\n${briefText()}`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "briefready-summary.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  const highlightSegments = (() => {
    const matches = items
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => item.start >= 0 && item.end > item.start)
      .sort((a, b) => a.item.start - b.item.start);

    const segments: {
      text: string;
      itemIndex: number | null;
    }[] = [];
    let cursor = 0;

    for (const match of matches) {
      if (match.item.start < cursor) continue;
      if (match.item.start > cursor) {
        segments.push({
          text: message.slice(cursor, match.item.start),
          itemIndex: null,
        });
      }
      segments.push({
        text: message.slice(match.item.start, match.item.end),
        itemIndex: match.index,
      });
      cursor = match.item.end;
    }

    if (cursor < message.length) {
      segments.push({ text: message.slice(cursor), itemIndex: null });
    }

    return segments;
  })();

  return (
    <main>
      <nav className="site-nav">
        <div className="wrap nav-inner">
          <a className="logo" href="#home">
            BriefReady
          </a>
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#checker">Checker</a>
            <a href="#summary">Summary</a>
          </div>
        </div>
      </nav>

      <header className="wrap hero" id="home">
        <div className="hero-copy">
          <h1>Briefs made clear</h1>
          <p>
            For freelancers and small teams: see what a client said, what is
            vague and what is missing, before you quote.
          </p>
          <a className="primary-link" href="#checker">
            Check a message
          </a>
        </div>

        <svg
          className="orb"
          viewBox="0 0 300 300"
          role="img"
          aria-label="A client message turning into a checked brief"
        >
          <rect x="45" y="95" width="105" height="70" rx="14" fill="#eef5f1" />
          <path d="M65 160v28l30-28z" fill="#eef5f1" />
          <path
            d="M62 117h70M62 132h55M62 147h35"
            stroke="#8fa89c"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <rect x="175" y="80" width="80" height="115" rx="8" fill="#eef5f1" />
          <path
            d="M190 103h50M190 120h50M190 137h30"
            stroke="#8fa89c"
            strokeWidth="6"
          />
          <circle cx="225" cy="170" r="18" fill="#2fc47e" />
          <path
            d="M216 170l7 7 12-14"
            fill="none"
            stroke="#06130d"
            strokeWidth="5"
          />
          <path
            d="M55 225q45-40 95 0t95 0"
            fill="none"
            stroke="#a8ecc8"
            strokeWidth="5"
          />
        </svg>
      </header>

      <section className="wrap section" id="services">
        <h2>How BriefReady helps</h2>
        <div className="three">
          <article className="box">
            <span className="feature-icon">💬</span>
            <h3>Clarity check</h3>
            <p>Sort each point into confirmed, unclear or missing.</p>
          </article>
          <article className="box">
            <span className="feature-icon">🔒</span>
            <h3>Privacy Mask</h3>
            <p>Hide phone numbers, emails, amounts and names before analysis.</p>
          </article>
          <article className="box">
            <span className="feature-icon">🧾</span>
            <h3>Brief summary</h3>
            <p>Download your checked brief as one text file.</p>
          </article>
        </div>
      </section>

      <section className="wrap section" id="how">
        <h2>How it works</h2>
        <div className="four">
          {[
            ["1", "Paste", "Add the client’s message."],
            ["2", "Check", "Click a point to see the proof."],
            ["3", "Ask", "Send the questions and add answers."],
            ["4", "Download", "Keep the agreed brief."],
          ].map(([number, title, description]) => (
            <article key={number}>
              <b className="step-number">{number}</b>
              <b>{title}</b>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section" id="checker">
        <h2>Check the message</h2>
        <div className="checker-grid">
          <section className={`paper box ${loading ? "scan" : ""}`}>
            {!hasResults ? (
              <>
                <label className="field-label" htmlFor="message">
                  Client message
                </label>
                <textarea
                  id="message"
                  rows={7}
                  maxLength={5000}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Paste the client’s message here"
                />

                <label className="privacy-toggle">
                  <input
                    type="checkbox"
                    checked={maskEnabled}
                    onChange={(event) => setMaskEnabled(event.target.checked)}
                  />
                  Privacy Mask: hide phone, email, amounts and these names
                </label>

                <label className="field-label" htmlFor="names">
                  Names to hide (separate multiple names with commas)
                </label>
                <input
                  id="names"
                  type="text"
                  value={names}
                  onChange={(event) => setNames(event.target.value)}
                />

                <button
                  className="primary-button"
                  type="button"
                  onClick={analyse}
                  disabled={loading}
                >
                  {loading ? "Checking..." : "Check this message"}
                </button>
              </>
            ) : (
              <>
                <div className="proof" aria-label="Client message with evidence">
                  {highlightSegments.map((segment, index) =>
                    segment.itemIndex === null ? (
                      <span key={index}>{segment.text}</span>
                    ) : (
                      <mark
                        key={index}
                        className={`${items[segment.itemIndex].status} ${
                          picked === segment.itemIndex ? "selected" : ""
                        }`}
                        onClick={() => setPicked(segment.itemIndex!)}
                      >
                        {segment.text}
                      </mark>
                    )
                  )}
                </div>
                <button type="button" onClick={reset}>
                  Change message
                </button>
              </>
            )}
            {mode && <p className="mode-message">{mode}</p>}
          </section>

          <section className="results" aria-live="polite">
            {!hasResults ? (
              <div className="empty">
                Your brief appears here. Green is clear, yellow is vague and
                red is missing.
              </div>
            ) : (
              <>
                <div className="score">
                  <div
                    className="ring"
                    style={{ "--progress": `${percentage}%` } as CSSProperties}
                  >
                    <b>{percentage}%</b>
                  </div>
                  <div>
                    <h2 className="score-heading">Brief readiness</h2>
                    <span>
                      {openCount
                        ? `${openCount} points still need the client.`
                        : "Every point is confirmed or answered."}
                    </span>
                  </div>
                </div>

                <div className="chips">
                  {(["All", "Confirmed", "Unclear", "Missing"] as const).map(
                    (status) => {
                      const count =
                        status === "All"
                          ? items.length
                          : items.filter((item) => item.status === status).length;
                      return (
                        <button
                          key={status}
                          type="button"
                          className={filter === status ? "chip selected-chip" : "chip"}
                          onClick={() => setFilter(status)}
                        >
                          {status} {count}
                        </button>
                      );
                    }
                  )}
                </div>

                {visibleItems.map(({ item, index }) => (
                  <article
                    className={`result-card ${item.status} ${
                      picked === index ? "active-card" : ""
                    }`}
                    key={`${item.label}-${index}`}
                    onClick={() => setPicked(index)}
                  >
                    <h3>
                      <span>{item.label}</span>
                      <span className="tag">{item.status}</span>
                    </h3>
                    {item.question && (
                      <>
                        <p>{item.question}</p>
                        <input
                          type="text"
                          value={item.answer}
                          placeholder="Type the client’s answer"
                          aria-label={`Answer for ${item.label}`}
                          onClick={(event) => event.stopPropagation()}
                          onChange={(event) =>
                            updateAnswer(index, event.target.value)
                          }
                        />
                      </>
                    )}
                  </article>
                ))}

                <button
                  type="button"
                  onClick={() => copyText(questionsText())}
                  disabled={openCount === 0}
                >
                  Copy questions
                </button>

                <label className="review-check">
                  <input
                    type="checkbox"
                    checked={approved}
                    onChange={(event) => setApproved(event.target.checked)}
                  />
                  I checked every point and the private details.
                </label>

                <button
                  className="primary-button"
                  type="button"
                  disabled={!approved}
                  onClick={() => copyText(briefText())}
                >
                  Copy brief
                </button>
              </>
            )}
          </section>
        </div>
      </section>

      <section className="wrap section" id="summary">
        <h2>Brief summary</h2>
        <div className="box">
          <span>
            {items.length
              ? `${readyCount} of ${items.length} points ready`
              : "No message checked yet"}
          </span>
          <div className="track">
            <div className="progress-bar" style={{ width: `${percentage}%` }} />
          </div>
          {items.length > 0 && (
            <dl className="summary-list">
              {items.map((item, index) => (
                <div className="summary-row" key={`${item.label}-${index}`}>
                  <dt>{item.label}</dt>
                  <dd>
                    {completed(item)
                      ? item.answer.trim() || "Confirmed"
                      : "To be confirmed"}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          <button
            className="primary-button"
            type="button"
            disabled={!approved || items.length === 0}
            onClick={downloadSummary}
          >
            Download summary
          </button>
          <p>Tick the review box in the checker to enable the download.</p>
        </div>
      </section>

      <footer>
        <b>BriefReady</b>
        <p>Demo version by CoffeeCoders. Confirm every requirement with your client.</p>
      </footer>

      <div className="toast" role="status" aria-live="polite">
        {toast}
      </div>
    </main>
  );
}
