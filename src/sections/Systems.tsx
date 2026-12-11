import { Icon } from "../components/Icon.tsx";
import { content } from "../content/index.ts";
import { isTodo } from "../content/todo.ts";
import type { System } from "../content/types.ts";

export function SystemCard({ s }: { s: System }) {
  const hasShot = !isTodo(s.screenshot);
  return (
    <div className="sys" id={`sys-${s.id}`}>
      <div
        className="th"
        style={
          hasShot
            ? { backgroundImage: `url('${s.screenshot}')` }
            : { backgroundColor: "var(--card)" }
        }
        role={hasShot ? "img" : undefined}
        aria-label={hasShot ? `${s.name} screenshot` : undefined}
      />
      <div className="bd">
        <span className="t">
          {s.tag}
          {s.isDemo && <span className="sample">Sample</span>}
        </span>
        <b>{s.name}</b>
        <small>{s.blurb}</small>
        {isTodo(s.demoUrl) ? (
          <span className="soon">Demo coming soon</span>
        ) : (
          <a href={s.demoUrl} target="_blank" rel="noopener">
            {s.isDemo ? "Try demo" : "View"}{" "}
            <Icon name="arrow" className="i sm" />
          </a>
        )}
      </div>
    </div>
  );
}

export function Systems() {
  const { systemsIntro, systems } = content;
  return (
    <section className="s" id="systems">
      <div className="sh">
        <div>
          <div className="k">{systemsIntro.label}</div>
          <h2>{systemsIntro.title}</h2>
          <p>{systemsIntro.text}</p>
        </div>
        <div className="r">
          <img
            className="chibi chibi-s"
            src="/chibi/hold-laptop.webp"
            alt=""
            width={74}
            height={115}
            loading="lazy"
          />
        </div>
      </div>
      <div className="systems">
        {systems.map((s) => (
          <SystemCard key={s.id} s={s} />
        ))}
      </div>
    </section>
  );
}
