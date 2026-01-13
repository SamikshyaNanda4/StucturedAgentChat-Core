//express application here

import express from "express";
import cors from "cors";

import { loadEnv } from "./env";
import { askStructure } from "./ask-core";

loadEnv();

const app = express();

app.use(
  cors({
    origin: ["http://localhost:3000"],
    methods: ["POST", "GET", "OPTIONS", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: false,
  })
);

app.use(express.json());

app.post("/ask", async (req, res) => {
  try {
    const { query } = req.body ?? {};
    if (!query || !String(query).trim()) {
      return res.status(400).json({
        error: "Failed because of wrong query.",
      });
    }
    const output = await askStructure(query);
    return res.status(200).json(output);
  } catch (err: any) {
    console.log("Error found:", err);
    return res.status(500).json({
      error: "Failed to answer from the LLM",
    });
  }
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`API is listening to PORT-> ${PORT}`);
});
