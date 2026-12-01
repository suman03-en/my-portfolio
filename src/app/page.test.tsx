import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Navbar } from "@/components/Navbar";
import HomePage from "./page";

describe("Home route (/)", () => {
  it("renders Suman Phuyal's hero heading, positioning, availability status, portrait, and resume download link", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Suman Phuyal/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Backend Developer/i)).toBeInTheDocument();
    expect(
      screen.getByText(/I engineer systems from the socket up\./i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Open to opportunities/i)).toBeInTheDocument();
    expect(screen.getByText(/Kathmandu, Nepal/i)).toBeInTheDocument();

    const portrait = screen.getByRole("img", {
      name: /Portrait of Suman Phuyal/i,
    });
    expect(portrait).toBeInTheDocument();
    expect(portrait.getAttribute("src")).toContain(
      "suman_phuyal_photo-transparent.png",
    );

    const resumeLink = screen.getByRole("link", { name: /Download Resume/i });
    expect(resumeLink).toHaveAttribute("href", "/CV_Suman_Phuyal_V3.pdf");
    expect(resumeLink).toHaveAttribute("download");

    const heroSection = screen
      .getByRole("heading", { level: 1, name: /Suman Phuyal/i })
      .closest("section");
    expect(heroSection).not.toBeNull();
    const heroScope = within(heroSection!);

    const githubLink = heroScope.getByRole("link", { name: /GitHub/i });
    expect(githubLink).toHaveAttribute("href", "https://github.com/suman03-en");

    const linkedinLink = heroScope.getByRole("link", { name: /LinkedIn/i });
    expect(linkedinLink).toHaveAttribute(
      "href",
      "https://linkedin.com/in/suman-phuyal",
    );
  });

  it("renders primary navigation with section links, Blog route, and Resume download", () => {
    render(
      <>
        <Navbar />
        <HomePage />
      </>,
    );

    const nav = screen.getByRole("navigation", { name: /Primary/i });
    expect(nav).toBeInTheDocument();

    const brandLink = within(nav).getByRole("link", { name: /Suman Phuyal/i });
    expect(brandLink).toHaveAttribute("href", "/");

    const expectedLinks: Array<[string, string]> = [
      ["About", "/#about"],
      ["Experience", "/#experience"],
      ["Projects", "/#projects"],
      ["Skills", "/#skills"],
      ["Education", "/#education"],
      ["Contact", "/#contact"],
      ["Blog", "/blog"],
    ];

    for (const [label, href] of expectedLinks) {
      expect(within(nav).getByRole("link", { name: label })).toHaveAttribute(
        "href",
        href,
      );
    }

    const navResume = within(nav).getByRole("link", { name: /Resume/i });
    expect(navResume).toHaveAttribute("href", "/CV_Suman_Phuyal_V3.pdf");
    expect(navResume).toHaveAttribute("download");
  });

  it("toggles the mobile navigation menu open and closed via button, Escape, and link click", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Navbar />
        <HomePage />
      </>,
    );

    const toggleButton = screen.getByRole("button", { name: /Open menu/i });
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");

    const controlsId = toggleButton.getAttribute("aria-controls");
    expect(controlsId).toBeTruthy();
    expect(document.getElementById(controlsId!)).not.toBeInTheDocument();

    // Open mobile menu
    await user.click(toggleButton);
    expect(toggleButton).toHaveAttribute("aria-expanded", "true");
    const mobileMenu = document.getElementById(controlsId!);
    expect(mobileMenu).toBeInTheDocument();
    expect(
      within(mobileMenu!).getByRole("link", { name: "Blog" }),
    ).toHaveAttribute("href", "/blog");
    expect(
      within(mobileMenu!).getByRole("link", { name: /Resume/i }),
    ).toHaveAttribute("href", "/CV_Suman_Phuyal_V3.pdf");

    // Escape closes mobile menu and returns focus to button
    await user.keyboard("{Escape}");
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");
    expect(document.getElementById(controlsId!)).not.toBeInTheDocument();
    expect(toggleButton).toHaveFocus();

    // Clicking a navigation link inside mobile menu closes it
    await user.click(toggleButton);
    const reopenedMenu = document.getElementById(controlsId!);
    expect(reopenedMenu).toBeInTheDocument();
    await user.click(
      within(reopenedMenu!).getByRole("link", { name: "About" }),
    );
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");
    expect(document.getElementById(controlsId!)).not.toBeInTheDocument();
  });
});
