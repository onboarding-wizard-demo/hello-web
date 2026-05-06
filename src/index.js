const express = require("express");
const axios = require("axios");

const HELLO_API_URL = process.env.HELLO_API_URL || "http://hello-api:8000";

const app = express();

app.get("/", async (_req, res) => {
  try {
    const upstream = await axios.get(`${HELLO_API_URL}/hello`);
    res.send(`<h1>${upstream.data.msg}</h1>`);
  } catch (err) {
    res.status(502).send(`upstream hello-api unreachable: ${err.message}`);
  }
});

app.get("/health", (_req, res) => res.json({ status: "ok" }));

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => console.log(`hello-web listening on :${port}, calling ${HELLO_API_URL}`));
