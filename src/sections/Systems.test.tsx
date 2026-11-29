import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "../App.tsx";
import type { System } from "../content/types.ts";
import { SystemCard, Systems } from "./Systems.tsx";
import { EndCta } from "./EndCta.tsx";
import { Footer } from "./Footer.tsx";

const base: System = {
  id: "lumina",
  tag: "HOSPITALITY",
  name: "Lumina Resort POS",
  short: "x",
  blurb: "b",
  screenshot: "/images/projects/Lumina-dashboard.png",
  demoUrl: "https://demo.example.com",
  isDemo: true,
};

test("four system cards with anchor ids for the sidebar", () => {
  const { container } = render(<Systems />);
  expect(container.querySelectorAll(".sys")).toHaveLength(4);
  for (const id of ["cleanpro", "lumina", "budget", "clinic"]) {
    expect(container.querySelector(`#sys-${id}`)).not.toBeNull();
  }
});

test("a system with a demo URL links out safely", () => {
  render(<SystemCard s={base} />);
  const link = screen.getByRole("link", { name: /Try demo/ });
  expect(link).toHaveAttribute("href", "https://demo.example.com");
  expect(link).toHaveAttribute("target", "_blank");
  expect(link).toHaveAttribute("rel", "noopener");
});

test("a system without a demo URL shows plain coming-soon text", () => {
  render(<SystemCard s={{ ...base, demoUrl: "TODO: later" }} />);
  expect(screen.queryByRole("link")).toBeNull();
  expect(screen.getByText("Demo coming soon")).toBeInTheDocument();
});

test("demo systems are labelled as samples", () => {
  render(<SystemCard s={base} />);
  expect(screen.getByText("Sample")).toBeInTheDocument();
});

test("end CTA asks for the call", () => {
  render(<EndCta />);
  expect(
    screen.getByRole("heading", {
      name: "Have a process that needs a system?",
    }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: /Book a free call/ }),
  ).toBeInTheDocument();
});

test("footer links to FerruleOps", () => {
  render(<Footer />);
  expect(screen.getByRole("link", { name: "ferruleops.vercel.app" })).toHaveAttribute(
    "href",
    "https://ferruleops.vercel.app/",
  );
});

test("the full page has no dead links and exactly three FerruleOps links", () => {
  const { container } = render(<App />);
  expect(container.querySelectorAll('a[href="#"], a[href=""]')).toHaveLength(0);
  expect(
    container.querySelectorAll('a[href="https://ferruleops.vercel.app/"]'),
  ).toHaveLength(3);
});
