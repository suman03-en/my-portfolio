import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Navbar } from "@/components/Navbar";
import HomePage from "./page";

vi.mock("next/navigation", async () => {
  const actual =
    await vi.importActual<typeof import("next/navigation")>("next/navigation");
  return {
    ...actual,
    usePathname: () => "/",
  };
});

describe("Home route (/)", () => {
  it("renders Suman Phuyal's hero heading, positioning, location, portrait, and single understated resume link without availability badge", () => {
    render(<HomePage />);

    const hero = document.getElementById("hero");
    expect(hero).toBeInTheDocument();
    const heroQueries = within(hero!);

    expect(
      heroQueries.getByRole("heading", { level: 1, name: /Suman Phuyal/i }),
    ).toBeInTheDocument();
    expect(heroQueries.getByText(/Backend Developer/i)).toBeInTheDocument();
    expect(
      heroQueries.getByText(/I engineer systems from the socket up\./i),
    ).toBeInTheDocument();
    expect(
      heroQueries.queryByText(/Open to opportunities/i),
    ).not.toBeInTheDocument();
    expect(heroQueries.getByText(/Kathmandu, Nepal/i)).toBeInTheDocument();
    expect(heroQueries.getByText(/AI × Backend Systems/i)).toBeInTheDocument();

    const portrait = heroQueries.getByRole("img", {
      name: /Portrait of Suman Phuyal/i,
    });
    expect(portrait).toBeInTheDocument();
    expect(portrait.getAttribute("src")).toContain(
      "suman_phuyal_photo-transparent.png",
    );
    expect(portrait).toHaveAttribute("fetchpriority", "high");

    const exploreLink = heroQueries.getByRole("link", {
      name: /Explore Work/i,
    });
    expect(exploreLink).toHaveAttribute("href", "#projects");

    const resumeLink = heroQueries.getByRole("link", { name: /^Resume$/i });
    expect(resumeLink).toHaveAttribute("href", "/CV_Suman_Phuyal_V3.pdf");
    expect(resumeLink).toHaveAttribute("download");

    const githubLink = heroQueries.getByRole("link", { name: /GitHub/i });
    expect(githubLink).toHaveAttribute("href", "https://github.com/suman03-en");

    const linkedinLink = heroQueries.getByRole("link", { name: /LinkedIn/i });
    expect(linkedinLink).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/suman-phuyal-85595a209/",
    );
  });

  it("renders minimalist primary navigation with only Home and Blog links (and zero Resume buttons)", async () => {
    const user = userEvent.setup();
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

    const navLinks = within(nav).getAllByRole("link");
    expect(navLinks).toHaveLength(3);

    const homeLink = within(nav).getByRole("link", { name: "Home" });
    expect(homeLink).toHaveAttribute("href", "/");
    expect(homeLink).toHaveAttribute("aria-current", "page");

    const blogLink = within(nav).getByRole("link", { name: "Blog" });
    expect(blogLink).toHaveAttribute("href", "/blog");
    expect(blogLink).not.toHaveAttribute("aria-current");

    expect(
      within(nav).queryByRole("link", { name: /Resume/i }),
    ).not.toBeInTheDocument();
    expect(within(nav).queryByText(/Backend Systems/i)).not.toBeInTheDocument();

    const versionButton = screen.getByRole("button", {
      name: /Portfolio version: v3/i,
    });
    expect(versionButton).toHaveAttribute("aria-expanded", "false");
    await user.click(versionButton);
    expect(versionButton).toHaveAttribute("aria-expanded", "true");

    const versionMenu = screen.getByRole("group", {
      name: /Portfolio versions/i,
    });
    expect(
      within(versionMenu).getByRole("link", { name: /v1/i }),
    ).toHaveAttribute("href", "https://v1.sumanphuyal.com.np");
    expect(
      within(versionMenu).getByRole("link", { name: /v2/i }),
    ).toHaveAttribute("href", "https://v2.sumanphuyal.com.np");
    expect(
      within(versionMenu).getByRole("link", { name: /v3/i }),
    ).toHaveAttribute("href", "https://v3.sumanphuyal.com.np");
    expect(
      within(versionMenu).getByRole("link", { name: /Return to main site/i }),
    ).toHaveAttribute("href", "https://sumanphuyal.com.np");

    await user.keyboard("{Escape}");
    expect(versionButton).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps only a single Resume download link across the entire landing page", () => {
    render(
      <>
        <Navbar />
        <HomePage />
      </>,
    );

    const allResumeLinks = screen.getAllByRole("link", { name: /Resume/i });
    expect(allResumeLinks).toHaveLength(1);
    expect(allResumeLinks[0]).toHaveAttribute("href", "/CV_Suman_Phuyal_V3.pdf");
  });

  it("scrolls back to top when clicking Home while already on /", async () => {
    const user = userEvent.setup();
    const scrollToSpy = vi
      .spyOn(window, "scrollTo")
      .mockImplementation(() => {});

    render(
      <>
        <Navbar />
        <HomePage />
      </>,
    );

    const nav = screen.getByRole("navigation", { name: /Primary/i });
    await user.click(within(nav).getByRole("link", { name: "Home" }));

    expect(scrollToSpy).toHaveBeenCalledWith(
      expect.objectContaining({ top: 0 }),
    );
    scrollToSpy.mockRestore();
  });
});
