// =============================================
// CampusMate AI - Core Data & State (localStorage)
// =============================================

const defaultNotices = [
  {
    id: 1,
    title: "Mid-Semester Exam Schedule Released",
    category: "Exams",
    priority: "Urgent",
    date: "Dec 27, 2026",
    body: "Mid-semester exams begin next Monday. Check seating plans on the academic portal."
  },
  {
    id: 2,
    title: "Library Extended Study Hours",
    category: "Academic",
    priority: "Normal",
    date: "Dec 26, 2026",
    body: "Central Library will stay open until 11:30 PM during the exam preparation week."
  },
  {
    id: 3,
    title: "Hostel Maintenance Notice (Block B)",
    category: "Hostel",
    priority: "Normal",
    date: "Dec 25, 2026",
    body: "Water tank cleaning is scheduled on Sunday from 9:00 AM to 12:00 PM."
  }
];

const defaultEvents = [
  {
    id: 1,
    title: "Buildathon 2026 Demo & Showcase",
    type: "Hackathon",
    date: "Dec 27, 2026 • 5:30 PM",
    venue: "Central Lecture Hall, IIT Patna",
    desc: "Live project demos and judging round for solo and team builders."
  },
  {
    id: 2,
    title: "Intro to AI & Web Apps Workshop",
    type: "Workshop",
    date: "Jan 04, 2027 • 4:00 PM",
    venue: "Innovation Lab 201",
    desc: "Hands-on session on building practical student apps with HTML, JS, and AI tools."
  },
  {
    id: 3,
    title: "Resume & Internship Prep Seminar",
    type: "Seminar",
    date: "Jan 10, 2027 • 3:00 PM",
    venue: "Auditorium Hall",
    desc: "Tips from seniors on cracking summer internships and open-source programs."
  }
];

const defaultOpportunities = [
  {
    id: 1,
    title: "Frontend Web Developer Intern",
    org: "CampusTech Labs",
    skill: "Web Dev",
    deadline: "Jan 15, 2027",
    desc: "Build responsive web dashboards using HTML, CSS, and JavaScript. Remote friendly."
  },
  {
    id: 2,
    title: "AI/ML Research Student Fellowship",
    org: "OpenAI Campus Club",
    skill: "AI/ML",
    deadline: "Jan 22, 2027",
    desc: "Work on practical campus automation projects with faculty mentors."
  },
  {
    id: 3,
    title: "National Student Hackathon 2027",
    org: "DevSpark India",
    skill: "Hackathon",
    deadline: "Feb 02, 2027",
    desc: "36-hour online & hybrid hackathon with prizes for student innovation."
  },
  {
    id: 4,
    title: "Python Automation Intern",
    org: "EduFlow Systems",
    skill: "Python",
    deadline: "Jan 30, 2027",
    desc: "Create scripts and tools that help colleges streamline student support workflows."
  }
];

// Load saved state from localStorage
let notices = JSON.parse(localStorage.getItem("cm_notices")) || defaultNotices;
let tickets = JSON.parse(localStorage.getItem("cm_tickets")) || [];
let registeredEvents = JSON.parse(localStorage.getItem("cm_registered_events")) || [];
let savedOpps = JSON.parse(localStorage.getItem("cm_saved_opps")) || [];

function saveState() {
  localStorage.setItem("cm_notices", JSON.stringify(notices));
  localStorage.setItem("cm_tickets", JSON.stringify(tickets));
  localStorage.setItem("cm_registered_events", JSON.stringify(registeredEvents));
  localStorage.setItem("cm_saved_opps", JSON.stringify(savedOpps));
  updateStats();
}

function updateStats() {
  document.getElementById("stat-notices").textContent = notices.length;
  document.getElementById("stat-events").textContent = defaultEvents.length;
  const openCount = tickets.filter((t) => t.status === "Open").length;
  document.getElementById("stat-tickets").textContent = openCount;
}

// =============================================
// Navigation Tabs
// =============================================
const pageMeta = {
  assistant: {
    title: "AI Campus Assistant",
    subtitle: "Ask anything about exams, assignments, rules, hostel, library, or campus life."
  },
  notices: {
    title: "Smart Notice Board",
    subtitle: "Stay updated with college notices, exam dates, and important announcements."
  },
  events: {
    title: "Events & Workshops",
    subtitle: "Discover upcoming hackathons, seminars, and workshops on campus."
  },
  support: {
    title: "Student Help & Support",
    subtitle: "Report campus issues, track ticket status, and support fellow students."
  },
  opportunities: {
    title: "Internship & Opportunity Finder",
    subtitle: "Filter internships, hackathons, and learning programs by your skills."
  }
};

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-section").forEach((s) => s.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(`tab-${tab}`).classList.add("active");
    document.getElementById("page-title").textContent = pageMeta[tab].title;
    document.getElementById("page-subtitle").textContent = pageMeta[tab].subtitle;
  });
});

// =============================================
// 1. AI Campus Assistant (Rule-Based Smart Engine)
// =============================================
function getAIResponse(question) {
  const q = question.toLowerCase();

  if (q.includes("exam") || q.includes("mid") || q.includes("schedule")) {
    return "Mid-semester exams begin next Monday. Check the Smart Notices tab for seating updates and extended library timings.";
  }
  if (q.includes("attendance") || q.includes("rule") || q.includes("75")) {
    return "Minimum attendance requirement is typically 75% per course. If you have a medical emergency, submit proof to the academic office early.";
  }
  if (q.includes("library") || q.includes("book")) {
    return "Central Library is open until 11:30 PM during exam week. Students can usually borrow up to 4 books at a time with their ID card.";
  }
  if (q.includes("wi-fi") || q.includes("wifi") || q.includes("internet") || q.includes("hostel")) {
    return "For Wi-Fi, water, or hostel issues, open the 'Help & Support' tab and submit a ticket with your Block and Room number so it gets tracked.";
  }
  if (q.includes("assignment") || q.includes("project") || q.includes("study")) {
    return "Break big assignments into 25-minute focus blocks (Pomodoro), submit at least 12 hours before the deadline, and keep code backed up on GitHub!";
  }
  if (q.includes("internship") || q.includes("hackathon") || q.includes("opportunity") || q.includes("job")) {
    return "Check the 'Internships & More' tab to filter roles by Web Dev, AI/ML, Python, or Hackathon, and bookmark the ones you want to apply for.";
  }
  if (q.includes("event") || q.includes("workshop") || q.includes("seminar")) {
    return "Head to 'Events & Workshops' to see upcoming sessions like Buildathon 2026 and the AI & Web Apps Workshop, and register in one click.";
  }
  if (q.includes("scholarship") || q.includes("fee")) {
    return "Visit the Student Welfare / Academic Portal for merit-cum-means and state scholarships. Keep your ID, income certificate, and grade sheet ready.";
  }
  if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
    return "Hello! I'm CampusMate AI. Ask me about exams, attendance, library, hostel issues, events, or internships!";
  }
  return "Good question! Try checking the Smart Notices, Events, Help & Support, or Internships tabs—or ask me about exams, attendance, library, Wi-Fi, assignments, or scholarships.";
}

const chatMessages = document.getElementById("chat-messages");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");

function addMessage(sender, text) {
  const div = document.createElement("div");
  div.className = `message ${sender}`;
  div.innerHTML = sender === "bot" ? `<strong>CampusMate AI:</strong> ${text}` : text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;
  addMessage("user", question);
  chatInput.value = "";
  setTimeout(() => addMessage("bot", getAIResponse(question)), 250);
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    chatInput.value = chip.dataset.q;
    chatForm.dispatchEvent(new Event("submit"));
  });
});

// =============================================
// 2. Smart Notice Board
// =============================================
function renderNotices() {
  const search = document.getElementById("notice-search").value.toLowerCase();
  const filter = document.getElementById("notice-filter").value;
  const list = document.getElementById("notices-list");

  const filtered = notices.filter((n) => {
    const matchCat = filter === "All" || n.category === filter;
    const matchSearch =
      n.title.toLowerCase().includes(search) ||
      n.body.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    list.innerHTML = `<div class="card"><p class="desc">No notices match your search.</p></div>`;
    return;
  }

  list.innerHTML = filtered
    .map(
      (n) => `
      <div class="card">
        <div class="item-header">
          <span class="badge">${n.category}</span>
          <span class="badge ${n.priority.toLowerCase()}">${n.priority}</span>
        </div>
        <h4>${n.title}</h4>
        <p class="meta">${n.date}</p>
        <p class="desc">${n.body}</p>
      </div>
    `
    )
    .join("");
}

document.getElementById("notice-search").addEventListener("input", renderNotices);
document.getElementById("notice-filter").addEventListener("change", renderNotices);

document.getElementById("notice-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const newNotice = {
    id: Date.now(),
    title: document.getElementById("notice-title").value.trim(),
    category: document.getElementById("notice-category").value,
    priority: document.getElementById("notice-priority").value,
    date: "Just now",
    body: document.getElementById("notice-body").value.trim()
  };
  notices.unshift(newNotice);
  saveState();
  renderNotices();
  e.target.reset();
});

// =============================================
// 3. Events & Workshops
// =============================================
function renderEvents() {
  const list = document.getElementById("events-list");
  list.innerHTML = defaultEvents
    .map((ev) => {
      const isReg = registeredEvents.includes(ev.id);
      return `
        <div class="card">
          <div class="item-header">
            <span class="badge">${ev.type}</span>
          </div>
          <h4>${ev.title}</h4>
          <p class="meta">${ev.date} • ${ev.venue}</p>
          <p class="desc">${ev.desc}</p>
          <div class="card-actions">
            <button class="btn-secondary ${isReg ? "active" : ""}" onclick="toggleEvent(${ev.id})">
              ${isReg ? "Registered ✓" : "Register"}
            </button>
          </div>
        </div>
      `;
    })
    .join("");
}

window.toggleEvent = function (id) {
  if (registeredEvents.includes(id)) {
    registeredEvents = registeredEvents.filter((item) => item !== id);
  } else {
    registeredEvents.push(id);
  }
  saveState();
  renderEvents();
};

// =============================================
// 4. Student Help & Support (Ticket Tracker)
// =============================================
function renderTickets() {
  const list = document.getElementById("tickets-list");
  if (tickets.length === 0) {
    list.innerHTML = `<div class="card"><p class="desc">No tickets submitted yet. Use the form above to report a campus issue.</p></div>`;
    return;
  }

  list.innerHTML = tickets
    .map(
      (t) => `
      <div class="card">
        <div class="item-header">
          <span class="badge">${t.category}</span>
          <span class="badge ${t.status === "Resolved" ? "resolved" : t.priority.toLowerCase()}">
            ${t.status === "Resolved" ? "Resolved" : t.priority}
          </span>
        </div>
        <h4>${t.title}</h4>
        <p class="meta">Location: ${t.location} • ${t.date}</p>
        <p class="desc">${t.desc}</p>
        <div class="card-actions">
          <button class="btn-secondary ${t.status === "Resolved" ? "active" : ""}" onclick="toggleTicketStatus(${t.id})">
            ${t.status === "Resolved" ? "Reopen" : "Mark Resolved"}
          </button>
          <button class="btn-secondary" onclick="upvoteTicket(${t.id})">
            ▲ ${t.votes}
          </button>
          <button class="btn-secondary" onclick="deleteTicket(${t.id})">Delete</button>
        </div>
      </div>
    `
    )
    .join("");
}

document.getElementById("ticket-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const ticket = {
    id: Date.now(),
    title: document.getElementById("ticket-title").value.trim(),
    category: document.getElementById("ticket-category").value,
    location: document.getElementById("ticket-location").value.trim(),
    priority: document.getElementById("ticket-priority").value,
    desc: document.getElementById("ticket-desc").value.trim(),
    status: "Open",
    votes: 1,
    date: "Just now"
  };
  tickets.unshift(ticket);
  saveState();
  renderTickets();
  e.target.reset();
});

window.toggleTicketStatus = function (id) {
  tickets = tickets.map((t) =>
    t.id === id ? { ...t, status: t.status === "Open" ? "Resolved" : "Open" } : t
  );
  saveState();
  renderTickets();
};

window.upvoteTicket = function (id) {
  tickets = tickets.map((t) => (t.id === id ? { ...t, votes: t.votes + 1 } : t));
  saveState();
  renderTickets();
};

window.deleteTicket = function (id) {
  tickets = tickets.filter((t) => t.id !== id);
  saveState();
  renderTickets();
};

// =============================================
// 5. Internship & Opportunity Finder
// =============================================
function renderOpps() {
  const search = document.getElementById("opp-search").value.toLowerCase();
  const filter = document.getElementById("opp-filter").value;
  const list = document.getElementById("opps-list");

  const filtered = defaultOpportunities.filter((o) => {
    const matchSkill = filter === "All" || o.skill === filter;
    const matchSearch =
      o.title.toLowerCase().includes(search) ||
      o.org.toLowerCase().includes(search) ||
      o.skill.toLowerCase().includes(search);
    return matchSkill && matchSearch;
  });

  if (filtered.length === 0) {
    list.innerHTML = `<div class="card"><p class="desc">No opportunities match your filter.</p></div>`;
    return;
  }

  list.innerHTML = filtered
    .map((o) => {
      const isSaved = savedOpps.includes(o.id);
      return `
        <div class="card">
          <div class="item-header">
            <span class="badge">${o.skill}</span>
            <span class="badge medium">Due: ${o.deadline}</span>
          </div>
          <h4>${o.title}</h4>
          <p class="meta">${o.org}</p>
          <p class="desc">${o.desc}</p>
          <div class="card-actions">
            <button class="btn-secondary ${isSaved ? "active" : ""}" onclick="toggleOpp(${o.id})">
              ${isSaved ? "Saved ★" : "Save"}
            </button>
          </div>
        </div>
      `;
    })
    .join("");
}

window.toggleOpp = function (id) {
  if (savedOpps.includes(id)) {
    savedOpps = savedOpps.filter((item) => item !== id);
  } else {
    savedOpps.push(id);
  }
  saveState();
  renderOpps();
};

document.getElementById("opp-search").addEventListener("input", renderOpps);
document.getElementById("opp-filter").addEventListener("change", renderOpps);

// Initial render
updateStats();
renderNotices();
renderEvents();
renderTickets();
renderOpps();
