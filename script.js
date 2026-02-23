// Elements
const trackInput = document.getElementById("trackInput");
const trackBtn = document.getElementById("trackBtn");
const resultPanel = document.getElementById("resultPanel");
const trackingDisplay = document.getElementById("trackingDisplay");
const statusDisplay = document.getElementById("statusDisplay");
const progressCircle = document.querySelector(".ring");
const progressPct = document.getElementById("progressPct");
const timelineList = document.getElementById("timelineList");
const historyList = document.getElementById("historyList");

// Load history
let history = JSON.parse(localStorage.getItem("history")) || [];
function renderHistory() {
    historyList.innerHTML = "";
    history.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        li.onclick = () => { trackInput.value = item; trackBtn.click(); };
        historyList.appendChild(li);
    });
}
renderHistory();

// Mock tracking data (replace with API later)
const mockData = {
    status: "In Transit",
    progress: 65,
    timeline: [
        { time: "08:00 AM", title: "Registered", desc: "Shipment registered." },
        { time: "12:00 PM", title: "Departed Facility", desc: "Left sorting center." },
        { time: "03:30 PM", title: "In Transit", desc: "On route to destination." }
    ]
};

// Track
trackBtn.addEventListener("click", () => {
    const code = trackInput.value.trim();
    if (code.length < 3) { alert("Enter a tracking number"); return; }

    // Save history
    if (!history.includes(code)) {
        history.unshift(code);
        history = history.slice(0, 5);
        localStorage.setItem("history", JSON.stringify(history));
        renderHistory();
    }

    // Show results
    trackingDisplay.textContent = `Tracking: ${code}`;
    statusDisplay.textContent = `Status: ${mockData.status}`;

    // Animate progress ring
    const circumference = 2 * Math.PI * 52;
    const offset = circumference - (mockData.progress / 100) * circumference;
    progressCircle.style.strokeDashoffset = offset;
    progressPct.textContent = mockData.progress + "%";

    // Populate timeline
    timelineList.innerHTML = "";
    mockData.timeline.forEach(ev => {
        const div = document.createElement("div");
        div.className = "timeline-item";
        div.innerHTML = `<h4>${ev.title} — ${ev.time}</h4><p>${ev.desc}</p>`;
        timelineList.appendChild(div);
    });

    resultPanel.classList.remove("hidden");
});