const express = require("express");
const path = require("path");
const posts = require("./data/posts");

const app = express();
const PORT = process.env.PORT || 8080;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use("/assets", express.static(path.join(__dirname, "assets")));

function sorted() {
  return [...posts].sort((a, b) => new Date(b.date) - new Date(a.date));
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

app.locals.formatDate = formatDate;

app.get("/", (req, res) => {
  res.render("index", { posts: sorted() });
});

app.get("/beitrag/:slug", (req, res) => {
  const post = posts.find((p) => p.slug === req.params.slug);
  if (!post) return res.status(404).render("404");
  const all = sorted();
  const idx = all.findIndex((p) => p.slug === post.slug);
  const prev = all[idx + 1] || null;
  const next = all[idx - 1] || null;
  res.render("post", { post, prev, next });
});

app.get("/ueber-mich", (req, res) => {
  res.render("ueber-mich");
});

app.use((req, res) => {
  res.status(404).render("404");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Bücherreviews läuft auf Port ${PORT}`);
});
