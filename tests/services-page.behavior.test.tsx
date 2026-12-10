import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { describe, expect, it } from "vitest";
import ServicesPage from "../src/pages/ServicesPage";

function CurrentLocation() {
  const { pathname } = useLocation();
  return <span data-testid="current-location">{pathname}</span>;
}

describe("Services page layout", () => {
  it("shows a scannable grid with a working contact action for every service", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/services"]}>
        <ServicesPage />
        <CurrentLocation />
      </MemoryRouter>,
    );

    const cards = container.querySelectorAll(".services-grid .service-card");
    expect(cards).toHaveLength(6);
    expect(container.querySelector(".services-carousel")).not.toBeInTheDocument();

    for (const card of cards) {
      expect(within(card).getByRole("link", { name: /discuss this service/i }))
        .toHaveAttribute("href", "/contact");
    }

    fireEvent.click(within(cards[0]).getByRole("link", { name: /discuss this service/i }));
    expect(screen.getByTestId("current-location")).toHaveTextContent("/contact");
  });

  it("links the hero action to the services grid", () => {
    const { container } = render(
      <MemoryRouter>
        <ServicesPage />
      </MemoryRouter>,
    );

    const link = screen.getByRole("link", { name: /explore our services/i });
    expect(link).toHaveAttribute("href", "#digital-services");
    expect(container.querySelector("#digital-services")).not.toBeNull();
  });

  it("uses one clear contact action in the closing call to action", () => {
    const { container } = render(
      <MemoryRouter>
        <ServicesPage />
      </MemoryRouter>,
    );
    const closingCta = container.querySelector("section.services-cta");

    if (!closingCta) {
      throw new Error("Services closing call to action was not rendered");
    }

    const links = within(closingCta).getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveTextContent(/discuss your project/i);
    expect(links[0]).toHaveAttribute("href", "/contact");
  });

  it("introduces software support below the digital services and links to its landing page", () => {
    const { container } = render(
      <MemoryRouter>
        <ServicesPage />
      </MemoryRouter>,
    );
    const grid = container.querySelector(".services-grid");
    const feature = container.querySelector(".software-support-feature");

    if (!grid || !feature) {
      throw new Error("Services grid or software support feature was not rendered");
    }

    expect(grid.compareDocumentPosition(feature) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(feature).getByRole("heading", {
      name: /software technical support/i,
    })).toBeVisible();
    expect(within(feature).getByRole("link", {
      name: /explore tech support/i,
    })).toHaveAttribute("href", "/software-technical-support");
    expect(within(feature).getByRole("link", { name: /contact us/i }))
      .toHaveAttribute("href", "/contact");
    expect(within(feature).getByText(/weekdays, 9:00 a\.m\.–6:00 p\.m\. jamaica time/i))
      .toBeVisible();
    expect(within(feature).getByText(/weekdays, 11:00 a\.m\.–6:00 p\.m\. in kingston and st\. andrew/i))
      .toBeVisible();
    expect(within(feature).getByText(/appointment-only.*agree on a meeting location and time/i))
      .toBeVisible();
    expect(container.querySelector(".software-support-categories")).toBeNull();
  });
});
