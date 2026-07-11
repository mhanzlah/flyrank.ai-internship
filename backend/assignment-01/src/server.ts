import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.json({ message: "Hello from the server!" });
});

app.get("/api", (req, res) => {
  res.json({ message: "Hellor from the api endpoint!" });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log("Server started at port", PORT);
});
