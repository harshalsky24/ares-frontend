// Load names from backend
const backendUrl = window.BACKEND_URL || "http://localhost:5000"; // fallback
async function loadNames() {
  try {
    const res = await fetch(`${backendUrl}/api/get`);

    if (!res.ok) {
      throw new Error("Backend error");
    }

    const data = await res.json();

    const list = document.getElementById("names-list");
    list.innerHTML = "";

    if (!data.data || data.data.length === 0) {
      list.innerHTML = "<li>No names found</li>";
      return;
    }

    data.data.forEach((name) => {
      const li = document.createElement("li");
      li.textContent = name;
      list.appendChild(li);
    });
  } catch (err) {
    console.error(err);
    document.getElementById("names-list").innerHTML =
      "<li>Error loading names</li>";
  }
}

// Call the function when page loads
window.onload = loadNames;
