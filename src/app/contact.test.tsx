import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { ROOT_METADATA } from "@/lib/seo";
import HomePage, { metadata as homeMetadata } from "./page";

describe("Contact section on Home route (/)", () => {
  it("renders Contact me action, Copy email, LinkedIn, and GitHub while hiding raw email and phone", () => {
    render(<HomePage />);

    const contactHeading = screen.getByRole("heading", {
      name: /Get in touch/i,
    });
    const contactSection = contactHeading.closest("section");
    expect(contactSection).not.toBeNull();
    expect(contactSection).toHaveAttribute("id", "contact");

    const sectionScope = within(contactSection!);

    const contactMeLink = sectionScope.getByRole("link", {
      name: /Contact me/i,
    });
    expect(contactMeLink).toHaveAttribute("href", "mailto:sfuyal59@gmail.com");

    expect(
      sectionScope.queryByText(/sfuyal59@gmail\.com/i),
    ).not.toBeInTheDocument();
    expect(
      sectionScope.queryByText(/\+977-9861840424/i),
    ).not.toBeInTheDocument();
    expect(
      sectionScope.queryByRole("link", { name: /\+977-9861840424/i }),
    ).not.toBeInTheDocument();

    const linkedinLink = sectionScope.getByRole("link", {
      name: /LinkedIn/i,
    });
    expect(linkedinLink).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/suman-phuyal-85595a209/",
    );

    const githubLink = sectionScope.getByRole("link", {
      name: /GitHub/i,
    });
    expect(githubLink).toHaveAttribute("href", "https://github.com/suman03-en");
  });

  it("copies sfuyal59@gmail.com to clipboard and announces accessible confirmation feedback", async () => {
    const user = userEvent.setup();
    const writeTextSpy = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue(undefined);

    render(<HomePage />);

    const copyButton = screen.getByRole("button", { name: /Copy email/i });
    expect(copyButton).toBeEnabled();

    await user.click(copyButton);

    expect(writeTextSpy).toHaveBeenCalledTimes(1);
    expect(writeTextSpy).toHaveBeenCalledWith("sfuyal59@gmail.com");

    expect(
      await screen.findByRole("button", { name: /Copied/i }),
    ).toBeEnabled();

    const liveStatus = screen.getByRole("status");
    expect(liveStatus).toHaveAttribute("aria-live", "polite");
    expect(liveStatus).toHaveTextContent(/Copied/i);
    const firstAnnouncement = liveStatus.textContent;

    // Repeat copy produces a distinct live-region text so screen readers re-announce
    await user.click(screen.getByRole("button", { name: /Copied/i }));
    expect(writeTextSpy).toHaveBeenCalledTimes(2);
    expect(liveStatus.textContent).not.toBe(firstAnnouncement);
    expect(liveStatus).toHaveTextContent(/Copied/i);

    writeTextSpy.mockRestore();
  });

  it("announces accessible fallback feedback if clipboard write fails", async () => {
    const user = userEvent.setup();
    const writeTextSpy = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockRejectedValue(new Error("Clipboard denied"));

    render(<HomePage />);

    const copyButton = screen.getByRole("button", { name: /Copy email/i });
    await user.click(copyButton);

    const liveStatus = await screen.findByRole("status");
    expect(liveStatus).toHaveAttribute("aria-live", "polite");
    expect(liveStatus).toHaveTextContent(/Copy failed/i);
    expect(copyButton).toBeEnabled();

    writeTextSpy.mockRestore();
  });

  it("renders the minimalist footer with copyright attribution and quick links", () => {
    render(<Footer />);

    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveTextContent(
      "© 2026 Suman Phuyal — Crafted with creativity and code.",
    );

    const footerNav = within(footer).getByRole("navigation", {
      name: /Footer/i,
    });
    expect(
      within(footerNav).getByRole("link", { name: "Home" }),
    ).toHaveAttribute("href", "/");
    expect(
      within(footerNav).getByRole("link", { name: "Blog" }),
    ).toHaveAttribute("href", "/blog");
    expect(
      within(footerNav).getByRole("link", { name: "GitHub" }),
    ).toHaveAttribute("href", "https://github.com/suman03-en");
    expect(
      within(footerNav).getByRole("link", { name: "LinkedIn" }),
    ).toHaveAttribute("href", "https://www.linkedin.com/in/suman-phuyal-85595a209/");
    expect(
      within(footerNav).queryByRole("link", { name: /Resume/i }),
    ).not.toBeInTheDocument();
  });

  it("renders Reveal children visibly with reduced-motion-safe entrance styling", () => {
    render(
      <Reveal>
        <p>Visible content</p>
      </Reveal>,
    );

    const content = screen.getByText("Visible content");
    expect(content).toBeVisible();
    expect(content.parentElement).toHaveClass("animate-fade-up");
  });

  it("exposes SEO metadataBase, keywords, OpenGraph, and Twitter card defaults", () => {
    expect(ROOT_METADATA.metadataBase).toBeInstanceOf(URL);
    expect(ROOT_METADATA.keywords).toEqual(
      expect.arrayContaining([
        "Suman Phuyal",
        "Backend Developer",
        "Django",
        "Python",
      ]),
    );
    expect(ROOT_METADATA.openGraph).toMatchObject({
      title: "Suman Phuyal | Backend Developer",
      type: "website",
      locale: "en_US",
      siteName: "Suman Phuyal",
    });
    expect(ROOT_METADATA.twitter).toMatchObject({
      card: "summary_large_image",
      title: "Suman Phuyal | Backend Developer",
    });
    expect(homeMetadata.alternates).toEqual({ canonical: "/" });
  });
});
