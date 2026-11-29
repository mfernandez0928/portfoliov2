import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { About } from "./About.tsx";

test("about card introduces Mark with facts and the waving chibi", () => {
  render(<About />);
  expect(
    screen.getByRole("heading", { name: "Mark Ronaldo Fernandez" }),
  ).toBeInTheDocument();
  expect(screen.getByText("PH · FI")).toBeInTheDocument();
  expect(screen.getByText("English · Filipino")).toBeInTheDocument();
  expect(
    screen.getByRole("img", { name: "Cartoon of Mark waving" }),
  ).toHaveAttribute("src", "/chibi/wave.webp");
});

test("founder chip links to FerruleOps in a new tab", () => {
  render(<About />);
  const link = screen.getByRole("link", { name: /Founder, FerruleOps/ });
  expect(link).toHaveAttribute("href", "https://ferruleops.vercel.app/");
  expect(link).toHaveAttribute("target", "_blank");
  expect(link).toHaveAttribute("rel", "noopener");
});

test("focus card lists the five stack rows and the AI note", () => {
  const { container } = render(<About />);
  const rows = container.querySelectorAll(".focus .row");
  expect(rows).toHaveLength(5);
  expect(
    within(rows[0] as HTMLElement).getByText("Claude Code"),
  ).toBeInTheDocument();
  expect(
    within(rows[3] as HTMLElement).getByText("Google Sheets"),
  ).toBeInTheDocument();
  expect(
    screen.getByText(
      "AI tools help me write and test faster. I design, review and ship every system myself.",
    ),
  ).toBeInTheDocument();
});

test("about card includes Mark's background paragraph", () => {
  render(<About />);
  expect(
    screen.getByText(/I work across the full stack \(front end, back end and databases\)/),
  ).toBeInTheDocument();
});

test('bio says where Mark is from and where he lives now', () => {
  render(<About />);
  expect(screen.getByText(/^Developer from the Philippines, currently based in Finland\./)).toBeInTheDocument();
});
