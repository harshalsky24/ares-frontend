const express = require("express");
const path = require("path");
const fetch = require("node-fetch");
const app = express();

// ✅ Use port 3000 for frontend
const PORT = process.env.PORT || 3000;

// ✅ Backend URL (change to localhost for local testing, or keep 'backend' inside Docker)
const BACKEND_URL = "http://localhost:5000/api/submit";


// Serve static files from /public
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

// Proxy endpoint to forward form submissions to the backend
app.post("/proxy/submit", async (req, res) => {
  try {
    const response = await fetch(BACKEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    // Try parsing JSON, if backend returns HTML, log it
    let data;
    try {
      data = await response.json();
    } catch (err) {
      const text = await response.text();
      console.error("Non-JSON response from backend:", text);
      return res
        .status(500)
        .json({ success: false, error: "Backend returned non-JSON response" });
    }

    res.status(response.status).json(data);
  } catch (err) {
    console.error("Proxy error:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Optional: simple GET route for testing
app.get("/", (req, res) => {
  res.send("Frontend server is running. Submit data via POST /proxy/submit");
});

app.listen(PORT, () => {
  console.log(`✅ Frontend server running at http://localhost:${PORT}`);
});
