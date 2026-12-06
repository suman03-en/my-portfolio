import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import HomePage from "../page";
import BlogPage, { metadata as blogMetadata } from "./page";

describe("Blog route (/blog)", () => {
  it("loads all 6 published MDX posts from disk, computes reading time, and renders them newest-first", () => {
    render(<BlogPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Writing/i }),
    ).toBeInTheDocument();

    const postLinks = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href")?.startsWith("/blog/"));

    expect(postLinks).toHaveLength(6);
    expect(postLinks.map((link) => link.getAttribute("href"))).toEqual([
      "/blog/why-postgresql-and-redis-are-the-most-popular-databases",
      "/blog/sql-vs-nosql-databases-when-to-use-which",
      "/blog/backend-development-practices-and-conventions",
      "/blog/django-vs-fastapi-choosing-python-backend",
      "/blog/realtime-chat-django-channels-redis",
      "/blog/http-parser-from-scratch-python",
    ]);

    expect(
      screen.getByText(/Why PostgreSQL and Redis Remain the Most Popular Databases in Modern Backends/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/SQL vs NoSQL Databases: Data Modeling Trade-offs and When to Choose Each/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Backend Development Practices and Conventions That Keep Codebases Maintainable/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Django vs FastAPI: Choosing the Right Python Backend for the Job/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Real-Time Chat Architecture with Django Channels, WebSockets, and Redis/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Building an HTTP\/1\.1 Parser and Config Lexer from Scratch in Python/i),
    ).toBeInTheDocument();

    expect(screen.getByText(/Nov 18, 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/Nov 18, 2024/i)).toBeInTheDocument();

    const readingTimes = screen.getAllByText(/\d+ min read/i);
    expect(readingTimes.length).toBeGreaterThanOrEqual(6);
  });

  it("filters visible posts interactively by tag and resets when All is selected", async () => {
    const user = userEvent.setup();
    render(<BlogPage />);

    const filterGroup = screen.getByRole("group", {
      name: /Filter posts by tag/i,
    });
    const allButton = within(filterGroup).getByRole("button", { name: "All" });
    const fastapiButton = within(filterGroup).getByRole("button", {
      name: "FastAPI",
    });
    const postgresButton = within(filterGroup).getByRole("button", {
      name: "PostgreSQL",
    });

    expect(allButton).toHaveAttribute("aria-pressed", "true");
    expect(fastapiButton).toHaveAttribute("aria-pressed", "false");

    await user.click(fastapiButton);
    expect(fastapiButton).toHaveAttribute("aria-pressed", "true");
    expect(allButton).toHaveAttribute("aria-pressed", "false");
    expect(
      screen.getByText(/Django vs FastAPI: Choosing the Right Python Backend for the Job/i),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/SQL vs NoSQL Databases/i),
    ).not.toBeInTheDocument();

    await user.click(postgresButton);
    expect(postgresButton).toHaveAttribute("aria-pressed", "true");
    expect(fastapiButton).toHaveAttribute("aria-pressed", "false");
    expect(
      screen.getByText(/Why PostgreSQL and Redis Remain the Most Popular Databases/i),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Django vs FastAPI/i),
    ).not.toBeInTheDocument();

    await user.click(allButton);
    expect(allButton).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByText(/Why PostgreSQL and Redis Remain the Most Popular Databases/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Building an HTTP\/1\.1 Parser and Config Lexer from Scratch in Python/i),
    ).toBeInTheDocument();

    // Clicking a tag directly inside an article card also filters, and re-clicking clears to All
    const cardDockerButtons = screen.getAllByRole("button", { name: "Docker" });
    await user.click(cardDockerButtons[cardDockerButtons.length - 1]);
    expect(
      screen.getByText(/Real-Time Chat Architecture with Django Channels, WebSockets, and Redis/i),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Django vs FastAPI/i),
    ).not.toBeInTheDocument();

    const activeDockerButtons = screen.getAllByRole("button", { name: "Docker" });
    await user.click(activeDockerButtons[activeDockerButtons.length - 1]);
    expect(allButton).toHaveAttribute("aria-pressed", "true");
  });

  it("renders a Latest Writing preview on / linking to the 2 newest posts and /blog", () => {
    render(<HomePage />);

    const heading = screen.getByRole("heading", {
      level: 2,
      name: /Latest Writing/i,
    });
    expect(heading).toBeInTheDocument();

    const section = heading.closest("section");
    expect(section).not.toBeNull();

    const allPostsLink = within(section!).getByRole("link", {
      name: /View all posts/i,
    });
    expect(allPostsLink).toHaveAttribute("href", "/blog");

    const postLinks = within(section!)
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href")?.startsWith("/blog/"));

    expect(postLinks).toHaveLength(2);
    expect(postLinks[0]).toHaveAttribute(
      "href",
      "/blog/why-postgresql-and-redis-are-the-most-popular-databases",
    );
    expect(postLinks[1]).toHaveAttribute(
      "href",
      "/blog/sql-vs-nosql-databases-when-to-use-which",
    );
  });

  it("exposes SEO metadata referencing the portfolio author", () => {
    expect(blogMetadata.title).toBe("Blog");
    expect(blogMetadata.description).toContain("Suman Phuyal");
    expect(blogMetadata.openGraph).toMatchObject({
      title: "Blog | Suman Phuyal",
      type: "website",
    });
  });
});
