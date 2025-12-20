app.post("/api/projects", (req, res) => {
  projects.push(req.body);
  res.json({ message: "Project added" });
});

app.get("/api/contacts", (req, res) => {
  res.json(contacts);
});

app.get("/api/newsletter", (req, res) => {
  res.json(newsletters);
});
