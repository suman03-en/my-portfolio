import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import BlogPostPage, { generateMetadata, generateStaticParams } from "./page";

describe("Blog article route (/blog/[slug])", () => {
  it("generates static params for all published posts and renders article metadata, headings, and syntax-highlighted code", async () => {
    const staticParams = await generateStaticParams();
    expect(staticParams).toEqual(
      expect.arrayContaining([
        { slug: "why-postgresql-and-redis-are-the-most-popular-databases" },
        { slug: "sql-vs-nosql-databases-when-to-use-which" },
        { slug: "backend-development-practices-and-conventions" },
        { slug: "django-vs-fastapi-choosing-python-backend" },
        { slug: "http-parser-from-scratch-python" },
        { slug: "realtime-chat-django-channels-redis" },
      ]),
    );
    expect(staticParams).toHaveLength(6);

    const ui = await BlogPostPage({
      params: Promise.resolve({ slug: "http-parser-from-scratch-python" }),
    });
    render(ui);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Building an HTTP\/1\.1 Parser and Config Lexer from Scratch in Python/i,
      }),
    ).toBeInTheDocument();

    expect(screen.getByText(/Nov 18, 2024/i)).toBeInTheDocument();
    expect(screen.getByText(/\d+ min read/i)).toBeInTheDocument();

    for (const tag of ["Python", "Systems", "HTTP"]) {
      expect(screen.getByText(tag)).toBeInTheDocument();
    }

    const backLink = screen.getByRole("link", { name: /Back to blog/i });
    expect(backLink).toHaveAttribute("href", "/blog");

    const tcpHeading = screen.getByRole("heading", {
      level: 2,
      name: /Listening on Raw TCP Sockets/i,
    });
    expect(tcpHeading).toHaveAttribute("id", "listening-on-raw-tcp-sockets");

    const codeFigure = document.querySelector(
      "[data-rehype-pretty-code-figure]",
    );
    expect(codeFigure).not.toBeNull();
    expect(
      codeFigure!.querySelector('code[data-language="python"]'),
    ).not.toBeNull();
    expect(codeFigure).toHaveTextContent(/read_http_head/);
  });

  it("calls notFound() for unknown slugs and generates per-article SEO metadata", async () => {
    await expect(
      BlogPostPage({
        params: Promise.resolve({ slug: "non-existent-article" }),
      }),
    ).rejects.toThrow(/NEXT_HTTP_ERROR_FALLBACK;404/);

    const validMeta = await generateMetadata({
      params: Promise.resolve({ slug: "realtime-chat-django-channels-redis" }),
    });
    expect(validMeta.title).toBe(
      "Real-Time Chat Architecture with Django Channels, WebSockets, and Redis",
    );
    expect(validMeta.description).toMatch(/Django Channels/i);
    expect(validMeta.alternates).toEqual({
      canonical: "/blog/realtime-chat-django-channels-redis",
    });
    expect(validMeta.openGraph).toMatchObject({
      type: "article",
      title:
        "Real-Time Chat Architecture with Django Channels, WebSockets, and Redis",
      publishedTime: "2025-06-10",
      tags: ["Django", "Backend", "Redis", "Docker"],
      url: "/blog/realtime-chat-django-channels-redis",
    });

    const missingMeta = await generateMetadata({
      params: Promise.resolve({ slug: "non-existent-article" }),
    });
    expect(missingMeta.title).toBe("Article Not Found");
  });

  it("renders a desktop Table of Contents anchored to article headings", async () => {
    const ui = await BlogPostPage({
      params: Promise.resolve({ slug: "http-parser-from-scratch-python" }),
    });
    render(ui);

    const tocNav = screen.getByRole("navigation", {
      name: /Table of contents/i,
    });
    const tocLinks = within(tocNav).getAllByRole("link");
    expect(tocLinks.length).toBe(6);

    const expectedAnchors: Array<[string, string]> = [
      ["Listening on Raw TCP Sockets", "#listening-on-raw-tcp-sockets"],
      [
        "Parsing the HTTP/1.1 Request Line and Headers",
        "#parsing-the-http11-request-line-and-headers",
      ],
      ["Validating Request Structure", "#validating-request-structure"],
      [
        "Tokenizing Server Configs with a Custom RegEx Lexer",
        "#tokenizing-server-configs-with-a-custom-regex-lexer",
      ],
      ["From Tokens to Directives", "#from-tokens-to-directives"],
      ["Key Takeaways", "#key-takeaways"],
    ];

    for (const [text, href] of expectedAnchors) {
      const link = within(tocNav).getByRole("link", { name: text });
      expect(link).toHaveAttribute("href", href);

      const targetId = href.slice(1);
      expect(document.getElementById(targetId)).not.toBeNull();
    }

    // First heading is active initially, and clicking another heading highlights it
    const firstLink = within(tocNav).getByRole("link", {
      name: "Listening on Raw TCP Sockets",
    });
    expect(firstLink).toHaveAttribute("aria-current", "location");

    const keyTakeawaysLink = within(tocNav).getByRole("link", {
      name: "Key Takeaways",
    });
    expect(keyTakeawaysLink).not.toHaveAttribute("aria-current");

    await userEvent.click(keyTakeawaysLink);
    expect(keyTakeawaysLink).toHaveAttribute("aria-current", "location");
    expect(firstLink).not.toHaveAttribute("aria-current");

    // Mobile collapsible "On this page" drawer renders heading links and highlights active heading
    const mobileTocNav = screen.getByRole("navigation", {
      name: /^On this page$/i,
    });
    const mobileKeyTakeaways = within(mobileTocNav).getByRole("link", {
      name: "Key Takeaways",
    });
    expect(mobileKeyTakeaways).toHaveAttribute("href", "#key-takeaways");
    await userEvent.click(mobileKeyTakeaways);
    expect(mobileKeyTakeaways).toHaveAttribute("aria-current", "location");
  });

  it("compiles all newly published technical articles cleanly with matching TOC anchors", async () => {
    const newSlugs = [
      "django-vs-fastapi-choosing-python-backend",
      "backend-development-practices-and-conventions",
      "sql-vs-nosql-databases-when-to-use-which",
      "why-postgresql-and-redis-are-the-most-popular-databases",
    ];

    for (const slug of newSlugs) {
      const ui = await BlogPostPage({
        params: Promise.resolve({ slug }),
      });
      const { unmount } = render(ui);

      const tocNav = screen.getByRole("navigation", {
        name: /Table of contents/i,
      });
      const tocLinks = within(tocNav).getAllByRole("link");
      expect(tocLinks.length).toBeGreaterThanOrEqual(3);

      for (const link of tocLinks) {
        const targetId = link.getAttribute("href")?.slice(1);
        expect(targetId).toBeTruthy();
        expect(document.getElementById(targetId!)).not.toBeNull();
      }

      unmount();
    }
  });

  it("copies the code block text to clipboard and shows accessible copied feedback", async () => {
    const user = userEvent.setup();
    const writeTextSpy = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue(undefined);

    const ui = await BlogPostPage({
      params: Promise.resolve({ slug: "http-parser-from-scratch-python" }),
    });
    render(ui);

    const copyButtons = screen.getAllByRole("button", { name: /Copy code/i });
    expect(copyButtons.length).toBeGreaterThanOrEqual(3);
    expect(copyButtons[0]).toBeEnabled();

    await user.click(copyButtons[0]);

    expect(writeTextSpy).toHaveBeenCalledTimes(1);
    const copiedText = writeTextSpy.mock.calls[0][0];
    expect(copiedText).toContain("import socket");
    expect(copiedText).toContain("def read_http_head");
    expect(copiedText).not.toContain("Copy code");

    expect(
      await screen.findByRole("button", { name: /Copied/i }),
    ).toBeEnabled();

    const statuses = screen.getAllByRole("status");
    expect(
      statuses.some((el) => /Copied/i.test(el.textContent ?? "")),
    ).toBe(true);

    writeTextSpy.mockRejectedValueOnce(new Error("Clipboard denied"));
    await user.click(copyButtons[1]);

    const updatedStatuses = screen.getAllByRole("status");
    expect(
      updatedStatuses.some((el) => /Copy failed/i.test(el.textContent ?? "")),
    ).toBe(true);
    expect(copyButtons[1]).toBeEnabled();

    writeTextSpy.mockRestore();
  });
});
