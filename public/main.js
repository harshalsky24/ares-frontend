const form = document.getElementById("contactForm");
const resultDiv = document.getElementById("result");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    message: document.getElementById("message").value.trim(),
  };

  // When running docker-compose the node server can proxy to backend via /proxy/submit
  // If running locally and backend at http://localhost:5000 change url accordingly
  const proxyUrl = "/proxy/submit"; // uses node's proxy route
  try {
    const resp = await fetch(proxyUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    if (resp.ok) {
      resultDiv.innerText = "Success: " + JSON.stringify(data.received);
      form.reset();
    } else {
      resultDiv.innerText = "Error: " + (data.error || JSON.stringify(data));
    }
  } catch (err) {
    resultDiv.innerText = "Network error: " + err.message;
  }
});
