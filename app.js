import express from "express";
import fileRouter from "#api/files";
import folderRouter from "#api/folders";

const app = express();
export default app;

// ### Pre-routing middleware

// Parse JSON request bodies
app.use(express.json());

// Simple logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

// ### Routing middleware
app.use('/files', fileRouter);
app.use('/folders', folderRouter);

// ### Error-handling middleware
// Catch-all error-handling middleware
app.use((err, req, res, next) => {
  if (err.code === "22P02") return res.status(400).send("Invalid data type sent in request");
  if (err.code === "23503") return res.status(404).send("Folder does not exist");
  if (err.code === "23505") return res.status(400).send("File already exists");
  return res.status(500).send("Sorry! Something went wrong :(");
});