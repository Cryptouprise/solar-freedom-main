// Fail loudly if the static article data no longer parses.
//
// Used as the safety net at the end of scripts/add-orphan-inbound-links.py: any
// script that rewrites client/src/data/*.ts must prove the modules still import
// before its changes are kept. Two earlier rewrites of this data shipped a
// syntax error that only surfaced on the next full parse.
import { loadArticles } from "./load-articles.mjs";

try {
  const { posts } = await loadArticles();
  if (!Array.isArray(posts) || posts.length === 0) {
    console.error("PARSE FAILED: loadArticles returned no posts");
    process.exit(1);
  }
  console.log(`parsed OK, posts=${posts.length}`);
} catch (error) {
  console.error(`PARSE FAILED: ${error.message}`);
  process.exit(1);
}
