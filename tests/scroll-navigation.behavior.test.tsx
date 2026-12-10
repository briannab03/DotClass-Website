import { cleanup, fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderAppAt } from "./helpers/render-app";

afterEach(cleanup);

describe("page scroll behavior", () => {
  it("scrolls to the top when navigating to another route", () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});

    try {
      renderAppAt("/services");
      fireEvent.click(screen.getByRole("link", { name: "Tech Support" }));

      expect(screen.getByRole("heading", { name: /software technical support/i }))
        .toBeVisible();
      expect(scrollTo).toHaveBeenCalledWith(0, 0);
    } finally {
      scrollTo.mockRestore();
    }
  });

  it("does not scroll to the top when following an in-page anchor", () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});

    try {
      renderAppAt("/services");
      fireEvent.click(screen.getByRole("link", { name: /explore our services/i }));

      expect(scrollTo).not.toHaveBeenCalled();
    } finally {
      scrollTo.mockRestore();
    }
  });
});
