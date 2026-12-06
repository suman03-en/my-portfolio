import { render, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import HomePage from "./page";

describe("Home route portfolio sections (/)", () => {
  it("renders Experience timeline (#experience) with verified facts and omits redundant About section", () => {
    render(<HomePage />);

    expect(document.getElementById("about")).not.toBeInTheDocument();

    const experienceSection = document.getElementById("experience");
    expect(experienceSection).toBeInTheDocument();
    expect(
      within(experienceSection!).getByRole("heading", {
        level: 2,
        name: /Experience/i,
      }),
    ).toBeInTheDocument();

    expect(
      within(experienceSection!).getByRole("heading", {
        level: 3,
        name: /Python Developer Intern/i,
      }),
    ).toBeInTheDocument();
    expect(
      within(experienceSection!).getByText(/ITtogether\.com\.au/i),
    ).toBeInTheDocument();
    expect(
      within(experienceSection!).getByText(/2025 · 6 Months/i),
    ).toBeInTheDocument();
    expect(
      within(experienceSection!).getByText(/Remote — Australia/i),
    ).toBeInTheDocument();
    expect(
      within(experienceSection!).getByText(
        /Built and integrated REST APIs to support core application features/i,
      ),
    ).toBeInTheDocument();

    expect(
      within(experienceSection!).getByRole("heading", {
        level: 3,
        name: /Backend Development Journey/i,
      }),
    ).toBeInTheDocument();
    expect(
      within(experienceSection!).getByText(/Self-Driven Engineering/i),
    ).toBeInTheDocument();
    expect(
      within(experienceSection!).getByText(/2024 — Present/i),
    ).toBeInTheDocument();
  });

  it("renders Featured Projects (#projects) with collapsed Architecture notes disclosures, verified Teacher2Discord live link, and no fabricated repo URLs", async () => {
    const user = userEvent.setup();
    render(<HomePage />);

    const projectsSection = document.getElementById("projects");
    expect(projectsSection).toBeInTheDocument();

    const disclosures = projectsSection!.querySelectorAll("details");
    expect(disclosures).toHaveLength(4);
    for (const disclosure of disclosures) {
      expect(disclosure).not.toHaveAttribute("open");
    }

    const firstSummary = disclosures[0].querySelector("summary")!;
    await user.click(firstSummary);
    expect(disclosures[0]).toHaveAttribute("open");
    expect(
      within(disclosures[0]).getByText(/Webhook dispatch pipeline/i),
    ).toBeInTheDocument();
    expect(
      within(projectsSection!).getByRole("heading", {
        level: 2,
        name: /Projects/i,
      }),
    ).toBeInTheDocument();

    expect(
      within(projectsSection!).getByRole("heading", {
        level: 3,
        name: /Teacher2Discord/i,
      }),
    ).toBeInTheDocument();
    const liveLink = within(projectsSection!).getByRole("link", {
      name: /Live.*Teacher2Discord|Teacher2Discord.*Live/i,
    });
    expect(liveLink).toHaveAttribute(
      "href",
      "https://teacher2discord.onrender.com",
    );

    const connectHubCard = within(projectsSection!)
      .getByRole("heading", { level: 3, name: /ConnectHub/i })
      .closest("li")!;
    expect(within(connectHubCard).getByText("Active")).toBeInTheDocument();

    const gradusCard = within(projectsSection!)
      .getByRole("heading", { level: 3, name: /Gradus/i })
      .closest("li")!;
    expect(within(gradusCard).getByText("Active")).toBeInTheDocument();
    expect(within(gradusCard).queryByText("Live")).not.toBeInTheDocument();

    const customServerCard = within(projectsSection!)
      .getByRole("heading", { level: 3, name: /Custom Web Server/i })
      .closest("li")!;
    expect(within(customServerCard).getByText("2024")).toBeInTheDocument();

    const projectLinks = within(projectsSection!).getAllByRole("link");
    for (const link of projectLinks) {
      expect([
        "https://teacher2discord.onrender.com",
        "https://github.com/suman03-en",
      ]).toContain(link.getAttribute("href"));
    }
  });

  it("renders consolidated Background section (#background) with Honors (including IEEE CASS Winner), Technical Skills, and Education", () => {
    render(<HomePage />);

    const backgroundSection = document.getElementById("background");
    expect(backgroundSection).toBeInTheDocument();
    expect(
      within(backgroundSection!).getByRole("heading", {
        level: 2,
        name: /Background/i,
      }),
    ).toBeInTheDocument();

    // Honors & Achievements
    const achievements = document.getElementById("achievements");
    expect(achievements).toBeInTheDocument();
    expect(
      within(achievements!).getByRole("heading", {
        level: 4,
        name: /IEEE CASS Student Design Competition — Nepal Region Winner/i,
      }),
    ).toBeInTheDocument();
    expect(
      within(achievements!).getByRole("heading", {
        level: 4,
        name: /Department Topper/i,
      }),
    ).toBeInTheDocument();
    expect(
      within(achievements!).getByText(/Fourth Semester.*89%/i),
    ).toBeInTheDocument();
    expect(
      within(achievements!).getByRole("heading", {
        level: 4,
        name: /Golden Jubilee Scholarship/i,
      }),
    ).toBeInTheDocument();
    expect(
      within(achievements!).getByText(/Embassy of India, Kathmandu/i),
    ).toBeInTheDocument();

    // Technical Skills
    const skills = document.getElementById("skills");
    expect(skills).toBeInTheDocument();
    for (const category of [
      "Languages",
      "Frameworks",
      "Tools & DevOps",
      "ML & Data",
    ]) {
      expect(
        within(skills!).getByRole("heading", { level: 4, name: category }),
      ).toBeInTheDocument();
    }
    expect(within(skills!).getByText("Django Channels")).toBeInTheDocument();
    expect(within(skills!).getByText("Docker")).toBeInTheDocument();

    // Education
    const education = document.getElementById("education");
    expect(education).toBeInTheDocument();
    expect(
      within(education!).getByText(
        /Institute of Engineering, Thapathali Campus/i,
      ),
    ).toBeInTheDocument();
    expect(
      within(education!).getByText(/Xavier International College/i),
    ).toBeInTheDocument();
    expect(
      within(education!).getByText(/Triyuga English Medium Secondary School/i),
    ).toBeInTheDocument();
  });

  it("applies reduced-motion-safe Reveal entrance styling consistently across all 6 streamlined Home sections", () => {
    render(<HomePage />);

    const sectionIds = [
      "hero",
      "experience",
      "projects",
      "background",
      "writing",
      "contact",
    ];

    for (const id of sectionIds) {
      const section = document.getElementById(id);
      expect(section).toBeInTheDocument();
      const revealWrapper = section!.querySelector(".animate-fade-up");
      expect(revealWrapper).not.toBeNull();
      expect(revealWrapper).toBeVisible();
    }
  });
});
