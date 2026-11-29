import { content } from "../content/index.ts";

export function Apps() {
  return (
    <div className="about" style={{ gridTemplateColumns: "1fr" }}>
      <div className="card">
        <div
          className="k mono"
          style={{
            fontSize: 11,
            color: "var(--accent)",
            letterSpacing: ".14em",
          }}
        >
          MY APPS
        </div>
        <p style={{ marginTop: 8 }}>Tools I built and use every day.</p>
        <div className="apps">
          {content.apps.map((a) =>
            a.url ? (
              <a key={a.name} href={a.url} target="_blank" rel="noopener">
                <b>{a.name}</b>
                <small>{a.note}</small>
              </a>
            ) : (
              <div key={a.name} className="app">
                <b>{a.name}</b>
                <small>{a.note}</small>
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
