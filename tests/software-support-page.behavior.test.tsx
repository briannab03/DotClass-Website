import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { axe } from "vitest-axe";
import { describe, expect, it } from "vitest";
import SoftwareSupportPage from "../src/pages/SoftwareSupportPage";

function renderSupportPage() {
  return render(
    <MemoryRouter initialEntries={["/software-technical-support"]}>
      <SoftwareSupportPage />
    </MemoryRouter>,
  );
}

function findTaskRow(container: HTMLElement, taskName: string) {
  const task = Array.from(container.querySelectorAll(".software-support-task"))
    .find((row) => row.firstElementChild?.textContent?.trim() === taskName);

  if (!task) {
    throw new Error(`Support task was not rendered: ${taskName}`);
  }

  return task;
}

describe("Software Technical Support page", () => {
  it("preserves all 75 tasks in accessible expandable categories", () => {
    const { container } = renderSupportPage();
    const categories = container.querySelectorAll(".software-support-category");
    const tasks = container.querySelectorAll(".software-support-task");

    expect(categories).toHaveLength(8);
    expect(tasks).toHaveLength(75);

    const firstCategory = categories[0];
    const summary = firstCategory?.querySelector("summary");
    if (!firstCategory || !summary) {
      throw new Error("The first support category was not rendered");
    }

    fireEvent.click(summary);
    expect(firstCategory).toHaveAttribute("open");
    expect(within(firstCategory).getByText("Computer and laptop troubleshooting"))
      .toBeVisible();
  });

  it("keeps the original delivery labels for both, in-person, and remote tasks", () => {
    const { container } = renderSupportPage();
    const deliveryLabel = (taskName: string) =>
      findTaskRow(container, taskName)
        .querySelector(".software-support-delivery")?.textContent?.trim();

    expect(deliveryLabel("Computer and laptop troubleshooting")).toBe("Remote + in person");
    expect(deliveryLabel("New computer and laptop setup")).toBe("In person");
    expect(deliveryLabel("Remote technical assistance")).toBe("Remote");
  });

  it("clearly states support hours, locations, and appointment requirements", () => {
    renderSupportPage();

    expect(screen.getByText("Weekdays, 9:00 a.m.–6:00 p.m. Jamaica time.")).toBeVisible();
    expect(screen.getByText(
      "Weekdays, 11:00 a.m.–6:00 p.m. in Kingston and St. Andrew.",
    )).toBeVisible();
    expect(screen.getByText(
      "In-person visits are appointment-only. DotClass and the client must agree on a meeting location and time before the appointment is confirmed.",
    )).toBeVisible();
    expect(screen.getByRole("link", { name: /contact us about support/i }))
      .toHaveAttribute("href", "/contact");
  });

  it("links the hero scroll cue to support availability without an em dash in the intro", () => {
    const { container } = renderSupportPage();
    const cue = screen.getByRole("link", { name: /scroll to learn more/i });
    const intro = container.querySelector(".software-support-page__hero-copy > p");

    expect(cue).toHaveAttribute("href", "#support-availability");
    expect(document.getElementById("support-availability")).not.toBeNull();
    expect(intro?.textContent).not.toContain("—");
  });

  it("has no automated accessibility violations", async () => {
    const { container } = renderSupportPage();
    const results = await axe(container);

    expect(results.violations.map(({ id }) => id)).toEqual([]);
  });
});
