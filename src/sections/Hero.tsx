import type { CSSProperties } from "react";
import { Icon } from "../components/Icon.tsx";
import { content } from "../content/index.ts";
import { OverviewWindow } from "./OverviewWindow.tsx";
import type { HeroTab } from "./Sidebar.tsx";

type Props = { activeTab: HeroTab; onTab: (t: HeroTab) => void };

const delay = (d: number) => ({ "--d": d }) as CSSProperties;

export function Hero({ activeTab, onTab }: Props) {
  const { hero } = content;
  return (
    <section className="hero" id="home">
      <div>
        <h1 className="rv" style={delay(1)}>
          {hero.titleTop}
          <br />
          <em>{hero.titleAccent}</em>
        </h1>
        <p className="lead rv" style={delay(2)}>
          {hero.lead}
        </p>
        <div className="cta rv" style={delay(3)}>
          <a className="btn pri" href="#systems">
            {hero.primary} <Icon name="arrow" />
          </a>
          <a className="btn sec" href="#contact">
            {hero.secondary}
          </a>
        </div>
      </div>
      <OverviewWindow activeTab={activeTab} onTab={onTab} />
    </section>
  );
}
