const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

/* -------------------- MIDDLEWARE -------------------- */
app.use(cors());
app.use(express.json());

/* -------------------- MONGODB CONNECT -------------------- */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

/* -------------------- SCHEMAS & MODELS -------------------- */

// Project
const ProjectSchema = new mongoose.Schema({
  image: String,
  name: String,
  description: String,
});
const Project = mongoose.model("Project", ProjectSchema);

// Client
const ClientSchema = new mongoose.Schema({
  image: String,
  name: String,
  description: String,
  designation: String,
});
const Client = mongoose.model("Client", ClientSchema);

// Contact
const ContactSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  mobile: String,
  city: String,
});
const Contact = mongoose.model("Contact", ContactSchema);

// Newsletter
const NewsletterSchema = new mongoose.Schema({
  email: String,
});
const Newsletter = mongoose.model("Newsletter", NewsletterSchema);

/* -------------------- TEST ROUTES -------------------- */

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from backend 🚀" });
});

/* -------------------- PROJECT APIs -------------------- */

// Add project
app.post("/api/projects", async (req, res) => {
  const project = new Project(req.body);
  await project.save();
  res.json(project);
});

// Get all projects
app.get("/api/projects", async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

/* -------------------- CLIENT APIs -------------------- */

// Add client
app.post("/api/clients", async (req, res) => {
  const client = new Client(req.body);
  await client.save();
  res.json(client);
});

// Get all clients
app.get("/api/clients", async (req, res) => {
  const clients = await Client.find();
  res.json(clients);
});

/* -------------------- CONTACT APIs -------------------- */

// Save contact form
app.post("/api/contact", async (req, res) => {
  const contact = new Contact(req.body);
  await contact.save();
  res.json({ success: true });
});

// Get all contact data
app.get("/api/contact", async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
});

/* -------------------- NEWSLETTER APIs -------------------- */

// Subscribe email
app.post("/api/newsletter", async (req, res) => {
  const newsletter = new Newsletter(req.body);
  await newsletter.save();
  res.json({ success: true });
});

// Get subscribed emails
app.get("/api/newsletter", async (req, res) => {
  const emails = await Newsletter.find();
  res.json(emails);
});

/* -------------------- SERVER -------------------- */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

