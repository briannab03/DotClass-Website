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
});
