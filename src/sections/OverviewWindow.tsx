import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { Icon } from "../components/Icon.tsx";
import { content } from "../content/index.ts";
import { FERRULEOPS_LABEL, FERRULEOPS_URL } from "../content/site.ts";
import { isTodo } from "../content/todo.ts";
import { useAutoCycle } from "../lib/useAutoCycle.ts";
import { useReducedMotion } from "../lib/useReducedMotion.ts";
import type { HeroTab } from "./Sidebar.tsx";

type Props = { activeTab: HeroTab; onTab: (t: HeroTab) => void };

const TABS: { id: HeroTab; label: string }[] = [
  { id: "p1", label: "Projects" },
  { id: "p2", label: "Services" },
  { id: "p3", label: "How I work" },
];
const FEATURED_ORDER = ["budget", "lumina", "clinic", "cleanpro"] as const;

export function OverviewWindow({ activeTab, onTab }: Props) {
  const { systems, services, process, hero, contact } = content;
  const ordered = FEATURED_ORDER.map((id) => systems.find((s) => s.id === id)!);
  const shown = ordered.filter((s) => !isTodo(s.screenshot));
  const missing = ordered.filter((s) => isTodo(s.screenshot));

  const reduced = useReducedMotion();
  const [hovering, setHovering] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [cur, setCur] = useAutoCycle(
    shown.length,
    3500,
    reduced || hovering || stopped || activeTab !== "p1",
  );
  const current = shown[cur] ?? shown[0]!;
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onTabKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (i + d + TABS.length) % TABS.length;
    onTab(TABS[next]!.id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="win rv" style={{ "--d": 2 } as CSSProperties} id="work">
      <div className="tb">
        <i />
        <i />
        <i />
        <span className="ttl">{hero.windowTitle}</span>
      </div>
      <div className="tabs" role="tablist" aria-label="Overview">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={activeTab === t.id}
            aria-controls={t.id}
            tabIndex={activeTab === t.id ? 0 : -1}
            onClick={() => onTab(t.id)}
            onKeyDown={(e) => onTabKey(e, i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        className={`pane${activeTab === "p1" ? " on" : ""}`}
        id="p1"
        role="tabpanel"
        aria-labelledby="tab-p1"
        hidden={activeTab !== "p1"}
      >
        <div
          className="feat"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocus={() => setHovering(true)}
          onBlur={() => setHovering(false)}
        >
          <div className="big">
            <img
              src={current.screenshot}
              alt={`${current.name} screenshot`}
              width={640}
              height={400}
              fetchPriority="high"
            />
            <span className="lab">{current.name}</span>
          </div>
          <ul>
            {shown.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  aria-pressed={i === cur}
                  onClick={() => {
                    setStopped(true);
                    setCur(i);
                  }}
                >
                  {s.name}
                  <small>{s.short}</small>
                </button>
              </li>
            ))}
            {missing.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  disabled
                  style={{ opacity: 0.55, cursor: "default" }}
                >
                  {s.name}
                  <small>Screenshot coming soon</small>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className={`pane${activeTab === "p2" ? " on" : ""}`}
        id="p2"
        role="tabpanel"
        aria-labelledby="tab-p2"
        hidden={activeTab !== "p2"}
      >
        <div className="svc">
          {services.map((s) => (
            <div key={s.title}>
              <span className="ic">
                <Icon name={s.icon} />
              </span>
              <b>{s.title}</b>
              <small>{s.note}</small>
            </div>
          ))}
        </div>
        <p className="fo">
          {contact.servicesLine}{" "}
          <a href={FERRULEOPS_URL} target="_blank" rel="noopener">
            {FERRULEOPS_LABEL} <Icon name="arrow" />
          </a>
        </p>
      </div>

      <div
        className={`pane${activeTab === "p3" ? " on" : ""}`}
        id="p3"
        role="tabpanel"
        aria-labelledby="tab-p3"
        hidden={activeTab !== "p3"}
      >
        <div className="proc">
          {process.map((p) => (
            <div key={p.n}>
              <span className="n">{p.n}</span>
              <span>
                <b>{p.title}</b>
                <small>{p.note}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
