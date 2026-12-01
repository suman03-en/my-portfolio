import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "./page";

describe("Home route portfolio sections (/)", () => {
  it("renders the About / Engineering Focus section (#about) and Experience timeline (#experience) with verified facts", () => {
    render(<HomePage />);

    const aboutSection = document.getElementById("about");
    expect(aboutSection).toBeInTheDocument();
    expect(
      within(aboutSection!).getByRole("heading", { level: 2, name: /About/i }),
    ).toBeInTheDocument();
    expect(
      within(aboutSection!).getByText(/AI × Backend Systems/i),
    ).toBeInTheDocument();
    expect(
      within(aboutSection!).getByText(
        /Building intelligent APIs that learn and adapt/i,
      ),
    ).toBeInTheDocument();
    expect(
      within(aboutSection!).getByText(/Systems from the Socket Up/i),
    ).toBeInTheDocument();
    expect(
      within(aboutSection!).getByText(
        /From raw TCP sockets and HTTP\/1\.1 parsers to production Django REST APIs, PostgreSQL modeling, and real-time WebSocket services\./i,
      ),
    ).toBeInTheDocument();

    const experienceSection = document.getElementById("experience");
    expect(experienceSection).toBeInTheDocument();
    expect(
      within(experienceSection!).getByRole("heading", {
        level: 2,
        name: /Experience/i,
      }),
    ).toBeInTheDocument();

    // ITtogether.com.au internship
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
    expect(within(experienceSection!).getByText("Django")).toBeInTheDocument();
    expect(within(experienceSection!).getByText("REST API")).toBeInTheDocument();
    expect(
      within(experienceSection!).getByText("PostgreSQL"),
    ).toBeInTheDocument();

    // Self-driven backend journey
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
    expect(
      within(experienceSection!).getByText(
        /HTTP\/1\.1 protocol implementation from scratch/i,
      ),
    ).toBeInTheDocument();
    expect(within(experienceSection!).getByText("Python")).toBeInTheDocument();
    expect(within(experienceSection!).getByText("Docker")).toBeInTheDocument();
    expect(within(experienceSection!).getByText("Redis")).toBeInTheDocument();
  });

  it("renders Featured Projects (#projects) with backend architecture bullets, verified Teacher2Discord live link, and no fabricated repo URLs", () => {
    render(<HomePage />);

    const projectsSection = document.getElementById("projects");
    expect(projectsSection).toBeInTheDocument();
    expect(
      within(projectsSection!).getByRole("heading", {
        level: 2,
        name: /Projects/i,
      }),
    ).toBeInTheDocument();

    // Teacher2Discord with verified live URL
    expect(
      within(projectsSection!).getByRole("heading", {
        level: 3,
        name: /Teacher2Discord/i,
      }),
    ).toBeInTheDocument();
    expect(
      within(projectsSection!).getByText(
        /Webhook dispatch pipeline with Django and PostgreSQL persistence/i,
      ),
    ).toBeInTheDocument();
    const liveLink = within(projectsSection!).getByRole("link", {
      name: /Live.*Teacher2Discord|Teacher2Discord.*Live/i,
    });
    expect(liveLink).toHaveAttribute(
      "href",
      "https://teacher2discord.onrender.com",
    );

    // ConnectHub, Gradus, Custom Web Server
    const connectHubCard = within(projectsSection!)
      .getByRole("heading", { level: 3, name: /ConnectHub/i })
      .closest("li")!;
    expect(within(connectHubCard).getByText("Active")).toBeInTheDocument();
    expect(
      within(projectsSection!).getByText(
        /Asynchronous WebSocket chat rooms powered by Django Channels and Redis channel layers/i,
      ),
    ).toBeInTheDocument();

    const gradusCard = within(projectsSection!)
      .getByRole("heading", { level: 3, name: /Gradus/i })
      .closest("li")!;
    expect(within(gradusCard).getByText("Active")).toBeInTheDocument();
    expect(within(gradusCard).queryByText("Live")).not.toBeInTheDocument();
    expect(
      within(projectsSection!).getByText(
        /Role-based access separating student grade views from teacher evaluation dashboards/i,
      ),
    ).toBeInTheDocument();

    const customServerCard = within(projectsSection!)
      .getByRole("heading", { level: 3, name: /Custom Web Server/i })
      .closest("li")!;
    expect(within(customServerCard).getByText("2024")).toBeInTheDocument();
    expect(
      within(projectsSection!).getByText(
        /Manual TCP socket handling and HTTP\/1\.1 request line & header parsing/i,
      ),
    ).toBeInTheDocument();

    // Only verified URLs inside projects section (Teacher2Discord live URL + Suman's GitHub profile)
    const projectLinks = within(projectsSection!).getAllByRole("link");
    for (const link of projectLinks) {
      expect([
        "https://teacher2discord.onrender.com",
        "https://github.com/suman03-en",
      ]).toContain(link.getAttribute("href"));
    }
    expect(
      within(projectsSection!).getByRole("link", {
        name: /GitHub/i,
      }),
    ).toHaveAttribute("href", "https://github.com/suman03-en");
  });

  it("renders Honors & Achievements (#achievements) with Department Topper (89%, 2025) and Golden Jubilee Scholarship (2023)", () => {
    render(<HomePage />);

    const achievementsSection = document.getElementById("achievements");
    expect(achievementsSection).toBeInTheDocument();
    expect(
      within(achievementsSection!).getByRole("heading", {
        level: 2,
        name: /Honors & Achievements/i,
      }),
    ).toBeInTheDocument();

    expect(
      within(achievementsSection!).getByRole("heading", {
        level: 3,
        name: /Department Topper/i,
      }),
    ).toBeInTheDocument();
    expect(
      within(achievementsSection!).getByText(/Fourth Semester.*89%/i),
    ).toBeInTheDocument();
    expect(within(achievementsSection!).getByText("2025")).toBeInTheDocument();

    expect(
      within(achievementsSection!).getByRole("heading", {
        level: 3,
        name: /Golden Jubilee Scholarship/i,
      }),
    ).toBeInTheDocument();
    expect(
      within(achievementsSection!).getByText(/Embassy of India, Kathmandu/i),
    ).toBeInTheDocument();
    expect(within(achievementsSection!).getByText("2023")).toBeInTheDocument();
  });

  it("renders Technical Skills (#skills) organized across all four verified categories", () => {
    render(<HomePage />);

    const skillsSection = document.getElementById("skills");
    expect(skillsSection).toBeInTheDocument();
    expect(
      within(skillsSection!).getByRole("heading", {
        level: 2,
        name: /Skills/i,
      }),
    ).toBeInTheDocument();

    const expectedClusters: Array<[string, string[]]> = [
      ["Languages", ["Python", "JavaScript", "SQL", "C/C++", "HTML/CSS"]],
      [
        "Frameworks",
        [
          "Django",
          "Django Channels",
          "Django REST Framework",
          "Celery",
          "React",
        ],
      ],
      [
        "Tools & DevOps",
        ["Docker", "PostgreSQL", "Redis", "Git/GitHub", "VS Code"],
      ],
      ["ML & Data", ["NumPy", "Pandas", "Matplotlib", "Data Science"]],
    ];

    for (const [category, items] of expectedClusters) {
      expect(
        within(skillsSection!).getByRole("heading", {
          level: 3,
          name: category,
        }),
      ).toBeInTheDocument();

      for (const item of items) {
        expect(within(skillsSection!).getByText(item)).toBeInTheDocument();
      }
    }
  });

  it("renders Education (#education) with verified institutions, dates, locations, and CGPAs", () => {
    render(<HomePage />);

    const educationSection = document.getElementById("education");
    expect(educationSection).toBeInTheDocument();
    expect(
      within(educationSection!).getByRole("heading", {
        level: 2,
        name: /Education/i,
      }),
    ).toBeInTheDocument();

    expect(
      within(educationSection!).getByRole("heading", {
        level: 3,
        name: /Bachelor in Electronics, Communication & Information Engineering/i,
      }),
    ).toBeInTheDocument();
    expect(
      within(educationSection!).getByText(
        /Institute of Engineering, Thapathali Campus/i,
      ),
    ).toBeInTheDocument();
    expect(
      within(educationSection!).getByText(/2023 — 2027 \(Expected\)/i),
    ).toBeInTheDocument();

    expect(
      within(educationSection!).getByRole("heading", {
        level: 3,
        name: /Higher Secondary \(\+2 Science\)/i,
      }),
    ).toBeInTheDocument();
    expect(
      within(educationSection!).getByText(/Xavier International College/i),
    ).toBeInTheDocument();
    expect(
      within(educationSection!).getByText(/2021 — 2023/i),
    ).toBeInTheDocument();
    expect(
      within(educationSection!).getByText(/CGPA: 3\.67/i),
    ).toBeInTheDocument();

    expect(
      within(educationSection!).getByRole("heading", {
        level: 3,
        name: /Secondary Education Examination \(SEE\)/i,
      }),
    ).toBeInTheDocument();
    expect(
      within(educationSection!).getByText(
        /Triyuga English Medium Secondary School/i,
      ),
    ).toBeInTheDocument();
    expect(within(educationSection!).getByText("2021")).toBeInTheDocument();
    expect(
      within(educationSection!).getByText(/Udayapur, Nepal/i),
    ).toBeInTheDocument();
    expect(
      within(educationSection!).getByText(/CGPA: 4\.00/i),
    ).toBeInTheDocument();
    expect(
      within(educationSection!).getAllByText(/Kathmandu, Nepal/i),
    ).toHaveLength(2);
  });

  it("applies reduced-motion-safe Reveal entrance styling consistently across all main portfolio sections", () => {
    render(<HomePage />);

    const sectionIds = [
      "hero",
      "about",
      "experience",
      "projects",
      "achievements",
      "writing",
      "skills",
      "education",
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
