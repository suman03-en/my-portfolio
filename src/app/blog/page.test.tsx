import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import HomePage from "../page";
import BlogPage, { metadata as blogMetadata } from "./page";

describe("Blog route (/blog)", () => {
  it("loads published MDX posts from disk, computes reading time, and renders them newest-first", () => {
    render(<BlogPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Writing/i }),
    ).toBeInTheDocument();

    const postLinks = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href")?.startsWith("/blog/"));

    expect(postLinks).toHaveLength(2);
    expect(postLinks[0]).toHaveAttribute(
      "href",
      "/blog/realtime-chat-django-channels-redis",
    );
    expect(postLinks[1]).toHaveAttribute(
      "href",
      "/blog/http-parser-from-scratch-python",
    );

    expect(
      screen.getByText(/Real-Time Chat Architecture with Django Channels, WebSockets, and Redis/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Building an HTTP\/1\.1 Parser and Config Lexer from Scratch in Python/i),
    ).toBeInTheDocument();

    expect(screen.getByText(/Jun 10, 2025/i)).toBeInTheDocument();
    expect(screen.getByText(/Nov 18, 2024/i)).toBeInTheDocument();

    const readingTimes = screen.getAllByText(/\d+ min read/i);
    expect(readingTimes.length).toBeGreaterThanOrEqual(2);
  });

  it("filters visible posts interactively by tag and resets when All is selected", async () => {
    const user = userEvent.setup();
    render(<BlogPage />);

    const filterGroup = screen.getByRole("group", {
      name: /Filter posts by tag/i,
    });
    const allButton = within(filterGroup).getByRole("button", { name: "All" });
    const djangoButton = within(filterGroup).getByRole("button", {
      name: "Django",
    });
    const systemsButton = within(filterGroup).getByRole("button", {
      name: "Systems",
    });

    expect(allButton).toHaveAttribute("aria-pressed", "true");
    expect(djangoButton).toHaveAttribute("aria-pressed", "false");

    await user.click(djangoButton);
    expect(djangoButton).toHaveAttribute("aria-pressed", "true");
    expect(allButton).toHaveAttribute("aria-pressed", "false");
    expect(
      screen.getByText(/Real-Time Chat Architecture with Django Channels, WebSockets, and Redis/i),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Building an HTTP\/1\.1 Parser and Config Lexer from Scratch in Python/i),
    ).not.toBeInTheDocument();

    await user.click(systemsButton);
    expect(systemsButton).toHaveAttribute("aria-pressed", "true");
    expect(djangoButton).toHaveAttribute("aria-pressed", "false");
    expect(
      screen.getByText(/Building an HTTP\/1\.1 Parser and Config Lexer from Scratch in Python/i),
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Real-Time Chat Architecture with Django Channels, WebSockets, and Redis/i),
    ).not.toBeInTheDocument();

    await user.click(allButton);
    expect(allButton).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByText(/Real-Time Chat Architecture with Django Channels, WebSockets, and Redis/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Building an HTTP\/1\.1 Parser and Config Lexer from Scratch in Python/i),
    ).toBeInTheDocument();
  });

  it("renders a Latest Writing preview on / linking to recent posts and /blog", () => {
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
      "/blog/realtime-chat-django-channels-redis",
    );
    expect(postLinks[1]).toHaveAttribute(
      "href",
      "/blog/http-parser-from-scratch-python",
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
