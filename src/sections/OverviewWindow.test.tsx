import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { afterEach, expect, test, vi } from "vitest";
import type { HeroTab } from "./Sidebar.tsx";
import { OverviewWindow } from "./OverviewWindow.tsx";

function Harness() {
  const [t, setT] = useState<HeroTab>("p1");
  return <OverviewWindow activeTab={t} onTab={setT} />;
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

test("three tabs; arrow keys move selection and focus", async () => {
  render(<Harness />);
  const tabs = screen.getAllByRole("tab");
  expect(tabs.map((t) => t.textContent)).toEqual([
    "Projects",
    "Services",
    "How I work",
  ]);
  tabs[0]!.focus();
  await userEvent.keyboard("{ArrowRight}");
  expect(screen.getByRole("tab", { name: "Services" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  expect(screen.getByRole("tab", { name: "Services" })).toHaveFocus();
});

test("projects cycle every 3.5s", () => {
  vi.useFakeTimers();
  render(<Harness />);
  expect(
    screen.getByRole("button", { name: /Budget Tracker Pro/ }),
  ).toHaveAttribute("aria-pressed", "true");
  act(() => void vi.advanceTimersByTime(3500));
  expect(
    screen.getByRole("button", { name: /Lumina Resort POS/ }),
  ).toHaveAttribute("aria-pressed", "true");
});

test("projects do not cycle with reduced motion", () => {
  vi.useFakeTimers();
  vi.stubGlobal("matchMedia", (q: string) => ({
    matches: q.includes("reduce"),
    addEventListener() {},
    removeEventListener() {},
  }));
  render(<Harness />);
  act(() => void vi.advanceTimersByTime(10_000));
  expect(
    screen.getByRole("button", { name: /Budget Tracker Pro/ }),
  ).toHaveAttribute("aria-pressed", "true");
});

test("CleanPro shows a coming-soon note while its screenshot is missing", () => {
  render(<Harness />);
  expect(screen.getByRole("button", { name: /CleanPro/ })).toBeDisabled();
  expect(screen.getByText("Screenshot coming soon")).toBeInTheDocument();
});

test("how I work step 03 states the AI policy", async () => {
  render(<Harness />);
  await userEvent.click(screen.getByRole("tab", { name: "How I work" }));
  expect(
    screen.getByText("AI-assisted, every line reviewed by me."),
  ).toBeVisible();
});

test("services tab links to FerruleOps", async () => {
  render(<Harness />);
  await userEvent.click(screen.getByRole("tab", { name: "Services" }));
  const link = screen.getByRole("link", { name: /ferruleops\.vercel\.app/ });
  expect(link).toHaveAttribute("href", "https://ferruleops.vercel.app/");
  expect(link).toHaveAttribute("rel", "noopener");
});
