import { Hero } from "@/components/Hero";
import { LatestWriting } from "@/components/LatestWriting";
import { getAllPosts } from "@/lib/blog";

/**
 * Portfolio home page route (/).
 */
export default function HomePage() {
  const latestPosts = getAllPosts().slice(0, 2);

  return (
    <>
      <Hero />
      <LatestWriting posts={latestPosts} />
    </>
  );
}
