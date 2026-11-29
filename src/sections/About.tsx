import { Icon } from "../components/Icon.tsx";
import { content } from "../content/index.ts";
import { FERRULEOPS_URL } from "../content/site.ts";

export function About() {
  const { profile, focus } = content;
  return (
    <section className="s" id="about">
      <div className="about">
        <div className="card me">
          <div className="sh" style={{ marginBottom: 14 }}>
            <div>
              <div className="k">ABOUT</div>
              <h2>{profile.fullName}</h2>
            </div>
          </div>
          <p>{profile.bio}</p>
          <p>{profile.background}</p>
          <div className="bot">
            <div className="facts">
              {profile.facts.map((f) => (
                <span key={f}>{f}</span>
              ))}
              <a href={FERRULEOPS_URL} target="_blank" rel="noopener">
                {profile.founderChip} <Icon name="arrow" />
              </a>
            </div>
            <img
              className="chibi"
              src={profile.chibi.src}
              alt={profile.chibi.alt}
              width={230}
              height={374}
              loading="lazy"
            />
          </div>
        </div>

        <div className="card focus">
          <div className="k">FOCUS</div>
          <div className="now">
            <span className="pulse" />
            <b>{focus.now}</b>
          </div>
          <p className="fsub">{focus.sub}</p>
          <div className="stack">
            {focus.rows.map((r) => (
              <div className="row" key={r.label}>
                <span className="lab">{r.label}</span>
                <div className={`chips${"ai" in r && r.ai ? " ai" : ""}`}>
                  {r.chips.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="note2">{focus.note}</p>
        </div>
      </div>
    </section>
  );
}
