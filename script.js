
const opportunities = [
  {
    id: 1,
    title: "AI & Machine Learning Internship",
    org: "TechNova Learning",
    category: "Internship",
    level: "Beginner",
    mode: "Remote",
    cost: "Free",
    deadline: "2027-02-15",
    duration: "6 weeks",
    skills: ["Python", "AI", "Machine Learning"],
    desc: "Build your foundational AI and machine learning knowledge through guided activities and practical projects.",
    initial: "T",
    color: "#EEEAFE",
    link: ""
  },
  {
    id: 2,
    title: "Women in Technology Scholarship",
    org: "BrightPath Foundation",
    category: "Scholarship",
    level: "Beginner",
    mode: "Online",
    cost: "Free",
    deadline: "2027-02-28",
    duration: "Academic year",
    skills: ["STEM", "Technology", "Leadership"],
    desc: "Explore a scholarship opportunity supporting students pursuing technology and STEM education.",
    initial: "B",
    color: "#FFF0F5",
    link: ""
  },
  {
    id: 3,
    title: "Build for Tomorrow Hackathon",
    org: "CodeSphere Community",
    category: "Hackathon",
    level: "Intermediate",
    mode: "Hybrid",
    cost: "Free",
    deadline: "2027-03-08",
    duration: "24 hours",
    skills: ["Web Development", "AI", "Innovation"],
    desc: "Collaborate with other innovators and develop a prototype addressing a real-world challenge.",
    initial: "C",
    color: "#EAF8F2",
    link: ""
  },
  {
    id: 4,
    title: "Data Analytics Starter Workshop",
    org: "DataBridge Academy",
    category: "Workshop",
    level: "Beginner",
    mode: "Online",
    cost: "Free",
    deadline: "2027-03-12",
    duration: "2 days",
    skills: ["Python", "Data Analysis", "Excel"],
    desc: "Learn the foundations of data analysis, visualization and practical data workflows.",
    initial: "D",
    color: "#FFF5E8",
    link: ""
  },
  {
    id: 5,
    title: "National Student Innovation Challenge",
    org: "FutureMinds Forum",
    category: "Competition",
    level: "All levels",
    mode: "Hybrid",
    cost: "Free",
    deadline: "2027-02-22",
    duration: "3 weeks",
    skills: ["Innovation", "Problem Solving"],
    desc: "Present your innovative solution to a real-world problem and receive feedback from mentors.",
    initial: "F",
    color: "#E8F4FF",
    link: ""
  },
  {
    id: 6,
    title: "Campus Tech Ambassador",
    org: "NextGen Network",
    category: "Internship",
    level: "Beginner",
    mode: "Remote",
    cost: "Free",
    deadline: "2027-03-18",
    duration: "8 weeks",
    skills: ["Communication", "Technology"],
    desc: "Represent a student technology community and coordinate learning activities.",
    initial: "N",
    color: "#EDF1FF",
    link: ""
  },
  {
    id: 7,
    title: "Open Source Starter Sprint",
    org: "DevLaunch",
    category: "Competition",
    level: "Beginner",
    mode: "Remote",
    cost: "Free",
    deadline: "2027-03-25",
    duration: "10 days",
    skills: ["GitHub", "HTML", "JavaScript"],
    desc: "Learn GitHub collaboration and explore beginner-friendly open-source contributions.",
    initial: "D",
    color: "#F0EDFF",
    link: ""
  },
  {
    id: 8,
    title: "Student Research Fellowship",
    org: "Young Researchers Collective",
    category: "Scholarship",
    level: "Intermediate",
    mode: "Online",
    cost: "Free",
    deadline: "2027-04-02",
    duration: "1 month",
    skills: ["Research", "Writing", "Presentation"],
    desc: "Explore research topics and develop your academic presentation skills.",
    initial: "Y",
    color: "#EAF7F8",
    link: ""
  }
];

// APPLICATION STATE

let saved = JSON.parse(localStorage.getItem("or_saved") || "[]");
let tracked = JSON.parse(localStorage.getItem("or_tracked") || "{}");
let currentUser = localStorage.getItem("or_user") || "";

let currentView = "discover";
let currentCategory = "All";
let currentQuick = "";
let currentSearch = "";
let currentLevel = "All";

const $ = id => document.getElementById(id);

// SAVE DATA

function saveData() {
  localStorage.setItem("or_saved", JSON.stringify(saved));
  localStorage.setItem("or_tracked", JSON.stringify(tracked));
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// DASHBOARD COUNTS

function updateStats() {
  $("totalCount").textContent =
    String(opportunities.length).padStart(2, "0");

  $("savedCount").textContent =
    String(saved.length).padStart(2, "0");

  $("trackedCount").textContent =
    String(Object.keys(tracked).length).padStart(2, "0");
}

// FILTER OPPORTUNITIES

function getFiltered() {
  return opportunities.filter(item => {

    const searchable = [
      item.title,
      item.org,
      item.category,
      item.mode,
      item.cost,
      ...item.skills
    ].join(" ").toLowerCase();

    const matchesSearch =
      searchable.includes(currentSearch.toLowerCase());

    const matchesCategory =
      currentCategory === "All" ||
      item.category === currentCategory;

    const matchesLevel =
      currentLevel === "All" ||
      item.level === currentLevel ||
      item.level === "All levels";

    let matchesQuick = true;

    if (currentQuick === "Remote") {
      matchesQuick = item.mode === "Remote";
    }

    if (currentQuick === "Free") {
      matchesQuick = item.cost === "Free";
    }

    if (currentQuick === "Beginner") {
      matchesQuick = item.level === "Beginner";
    }

    if (currentQuick === "AI") {
      matchesQuick = searchable.includes("ai") ||
                     searchable.includes("python");
    }

    return matchesSearch &&
           matchesCategory &&
           matchesLevel &&
           matchesQuick;
  });
}

// DISPLAY OPPORTUNITIES

function renderOpportunities() {

  let items = getFiltered();

  if (currentView === "saved") {
    items = items.filter(item => saved.includes(item.id));
  }

  const grid = $("opportunityGrid");

  grid.innerHTML = items.map(item => `

    <article class="op-card">

      <div class="card-top">
        <div class="org-icon"
          style="background:${item.color};color:#6654D6">
          ${item.initial}
        </div>

        <button class="bookmark ${saved.includes(item.id) ? "saved" : ""}"
          data-save="${item.id}">
          ${saved.includes(item.id) ? "♥" : "♡"}
        </button>
      </div>

      <span class="category-tag">
        ${item.category.toUpperCase()}
      </span>

      <h3>${item.title}</h3>

      <div class="org-name">${item.org}</div>

      <p>${item.desc}</p>

      <div class="card-meta">
        <span>◷ ${formatDate(item.deadline)}</span>
        <span>⌖ ${item.mode}</span>
        <span>◇ ${item.cost}</span>
      </div>

      <div class="card-bottom">
        <span class="level">${item.level}</span>

        <button class="details-button"
          data-detail="${item.id}">
          View details →
        </button>
      </div>

    </article>

  `).join("");

  $("resultCount").textContent =
    `${items.length} opportunities`;

  $("emptyState").classList.toggle(
    "hidden",
    items.length !== 0
  );

  updateStats();
}

// DATE FORMAT

function formatDate(date) {
  return new Date(date + "T00:00:00").toLocaleDateString(
    "en-IN",
    { day: "numeric", month: "short", year: "numeric" }
  );
}

// SAVE / UNSAVE

function toggleSave(id) {

  id = Number(id);

  if (saved.includes(id)) {
    saved = saved.filter(x => x !== id);
    showToast("Removed from saved opportunities");
  } else {
    saved.push(id);
    showToast("Opportunity saved successfully");
  }

  saveData();
  renderOpportunities();
}

// OPPORTUNITY DETAILS

function showDetails(id) {

  const item = opportunities.find(x => x.id === Number(id));

  if (!item) return;

  $("detailsContent").innerHTML = `

    <div class="org-icon"
      style="background:${item.color};color:#6654D6">
      ${item.initial}
    </div>

    <span class="category-tag">
      ${item.category.toUpperCase()}
    </span>

    <h2>${item.title}</h2>

    <p>${item.org}</p>

    <p style="font-size:11px;line-height:1.8;color:#788096;margin-top:15px">
      ${item.desc}
    </p>

    <div class="detail-info">

      <div>
        <small>APPLICATION DEADLINE</small>
        <b>${formatDate(item.deadline)}</b>
      </div>

      <div>
        <small>FORMAT</small>
        <b>${item.mode}</b>
      </div>

      <div>
        <small>DURATION</small>
        <b>${item.duration}</b>
      </div>

      <div>
        <small>FEE</small>
        <b>${item.cost}</b>
      </div>

      <div>
        <small>EXPERIENCE</small>
        <b>${item.level}</b>
      </div>

      <div>
        <small>SKILLS</small>
        <b>${item.skills.join(", ")}</b>
      </div>

    </div>

    <div class="detail-actions">

      <button class="hero-button" data-track="${item.id}">
        + Add to tracker
      </button>

      <button class="secondary-button" data-save="${item.id}">
        ${saved.includes(item.id) ? "♥ Saved" : "♡ Save"}
      </button>

    </div>

    <p style="font-size:9px;color:#999;margin-top:15px">
      Demonstration listing. Verify the organizer, eligibility
      and application details before applying.
    </p>

  `;

  $("detailsModal").classList.remove("hidden");
}

// TRACK APPLICATIONS

function addToTracker(id) {

  id = Number(id);

  if (tracked[id]) {
    showToast("Already added to your tracker");
  } else {
    tracked[id] = "Planning";
    showToast("Added to application tracker");
  }

  saveData();
  $("detailsModal").classList.add("hidden");
  updateStats();
}

// TRACKER PAGE

function renderTracker() {

  const entries = Object.entries(tracked);

  $("trackerList").innerHTML = entries.length
    ? entries.map(([id, status]) => {

      const item = opportunities.find(x => x.id === Number(id));

      if (!item) return "";

      return `

        <div class="tracker-item">

          <div>
            <strong>${item.title}</strong>
            <small>${item.org} · ${formatDate(item.deadline)}</small>
          </div>

          <select data-status="${id}">
            ${["Planning","Applied","Shortlisted","Selected","Rejected"]
              .map(s => `<option ${s === status ? "selected" : ""}>${s}</option>`)
              .join("")}
          </select>

          <button class="remove-button" data-remove="${id}">
            Remove
          </button>

        </div>

      `;

    }).join("")

    : `<div class="empty">
        <h3>No applications tracked yet</h3>
        <p>Explore an opportunity and add it to your tracker.</p>
      </div>`;
}

// CALENDAR

function renderCalendar() {

  const upcoming = opportunities
    .filter(x => new Date(x.deadline + "T23:59:59") >= new Date())
    .sort((a, b) => a.deadline.localeCompare(b.deadline));

  $("calendarList").innerHTML = upcoming.map(item => `

    <div class="calendar-item">
      <div>
        <strong>${item.title}</strong>
        <small>${item.org} · ${item.category}</small>
      </div>
      <span class="level">${formatDate(item.deadline)}</span>
    </div>

  `).join("");
}

// PAGE NAVIGATION

function showView(view) {

  currentView = view;
  currentQuick = "";
  currentSearch = "";
  currentLevel = "All";
  currentCategory = "All";

  $("searchInput").value = "";
  $("categoryFilter").value = "All";
  $("levelFilter").value = "All";

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });

  const pages = [
    "directory",
    "trackerSection",
    "calendarSection",
    "profileSection",
    "adminSection"
  ];

  pages.forEach(id => $(id).classList.add("hidden"));

  $("directory").classList.remove("hidden");

  const titles = {
    discover: "Discover",
    saved: "Saved opportunities",
    tracker: "Application Tracker",
    calendar: "Deadlines",
    profile: "My Profile",
    admin: "Admin Dashboard"
  };

  $("breadcrumb").textContent = titles[view] || "Discover";

  $("heroTitle").innerHTML =
    view === "saved"
      ? 'Your saved<br><span>opportunities.</span>'
      : 'Discover opportunities.<br><span>Unlock your potential.</span>';

  if (view === "tracker") {
    $("directory").classList.add("hidden");
    $("trackerSection").classList.remove("hidden");
    renderTracker();
  }

  else if (view === "calendar") {
    $("directory").classList.add("hidden");
    $("calendarSection").classList.remove("hidden");
    renderCalendar();
  }

  else if (view === "profile") {
    $("directory").classList.add("hidden");
    $("profileSection").classList.remove("hidden");
    loadProfile();
  }

  else if (view === "admin") {
    $("directory").classList.add("hidden");
    $("adminSection").classList.remove("hidden");
  }

  else {
    renderOpportunities();
  }
}

// PROFILE

function loadProfile() {

  $("profileName").value = currentUser;

  const profile = JSON.parse(
    localStorage.getItem("or_profile") || "{}"
  );

  $("department").value = profile.department || "";
  $("studyYear").value = profile.year || "First Year";
  $("skills").value = profile.skills || "";
}

$("profileForm").addEventListener("submit", e => {

  e.preventDefault();

  const profile = {
    department: $("department").value,
    year: $("studyYear").value,
    skills: $("skills").value
  };

  localStorage.setItem("or_profile", JSON.stringify(profile));

  showToast("Profile updated successfully");
});

// ADMIN DEMO LISTING

$("addForm").addEventListener("submit", e => {

  e.preventDefault();

  const title = $("newTitle").value.trim();
  const org = $("newOrg").value.trim();
  const category = $("newCategory").value;
  const deadline = $("newDeadline").value;

  if (!title || !org || !deadline) return;

  opportunities.unshift({
    id: Date.now(),
    title,
    org,
    category,
    level: "Beginner",
    mode: "Online",
    cost: "Free",
    deadline,
    duration: "Not specified",
    skills: ["Student opportunity"],
    desc: "New opportunity added through the demonstration admin interface.",
    initial: org.charAt(0).toUpperCase(),
    color: "#EEEAFE",
    link: ""
  });

  e.target.reset();

  renderOpportunities();
  showToast("Demo opportunity added");
});

// SEARCH AND FILTERS

$("searchInput").addEventListener("input", e => {
  currentSearch = e.target.value;
  renderOpportunities();
});

$("categoryFilter").addEventListener("change", e => {
  currentCategory = e.target.value;
  renderOpportunities();
});

$("levelFilter").addEventListener("change", e => {
  currentLevel = e.target.value;
  renderOpportunities();
});

// ALL CLICK ACTIONS

document.addEventListener("click", e => {

  const save = e.target.closest("[data-save]");

  if (save) {
    toggleSave(save.dataset.save);
    if (!$("detailsModal").classList.contains("hidden")) {
      showDetails(save.dataset.save);
    }
    return;
  }

  const detail = e.target.closest("[data-detail]");

  if (detail) {
    showDetails(detail.dataset.detail);
    return;
  }

  const track = e.target.closest("[data-track]");

  if (track) {
    addToTracker(track.dataset.track);
    return;
  }

  const remove = e.target.closest("[data-remove]");

  if (remove) {
    delete tracked[remove.dataset.remove];
    saveData();
    renderTracker();
    updateStats();
    showToast("Application removed");
    return;
  }

  const status = e.target.closest("[data-view]");

  if (status) {
    showView(status.dataset.view);
    return;
  }

  const category = e.target.closest("[data-category]");

  if (category) {
    showView("discover");
    currentCategory = category.dataset.category;
    $("categoryFilter").value = currentCategory;
    renderOpportunities();
    return;
  }

  const quick = e.target.closest("[data-quick]");

  if (quick) {
    currentQuick =
      currentQuick === quick.dataset.quick
        ? ""
        : quick.dataset.quick;

    document.querySelectorAll("[data-quick]").forEach(btn => {
      btn.classList.toggle(
        "selected",
        btn.dataset.quick === currentQuick
      );
    });

    renderOpportunities();
    return;
  }

  const close = e.target.closest("[data-close]");

  if (close) {
    $(close.dataset.close).classList.add("hidden");
  }
});

// CLEAR FILTERS

$("clearBtn").addEventListener("click", () => {

  currentSearch = "";
  currentCategory = "All";
  currentLevel = "All";
  currentQuick = "";

  $("searchInput").value = "";
  $("categoryFilter").value = "All";
  $("levelFilter").value = "All";

  document.querySelectorAll("[data-quick]").forEach(btn => {
    btn.classList.remove("selected");
  });

  renderOpportunities();
});

// LOGIN DEMO

function setUser() {

  $("userName").textContent = currentUser;
  $("avatar").textContent = currentUser.charAt(0).toUpperCase();
}

$("loginForm").addEventListener("submit", e => {

  e.preventDefault();

  currentUser = $("loginName").value.trim();

  if (!currentUser) return;

  localStorage.setItem("or_user", currentUser);

  setUser();

  $("loginModal").classList.add("hidden");

  showToast("Welcome to Opportunity Radar!");
});

$("profileButton").addEventListener("click", () => {
  showView("profile");
});

// MOBILE MENU

$("menuBtn").addEventListener("click", () => {
  $("sidebar").classList.toggle("open");
});

document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", () => {
    $("sidebar").classList.remove("open");
  });
});

// EXPLORE BUTTON

$("exploreBtn").addEventListener("click", () => {
  $("directory").scrollIntoView({ behavior: "smooth" });
});

// MODAL BACKDROP

document.querySelectorAll(".modal-overlay").forEach(modal => {

  modal.addEventListener("click", e => {
    if (e.target === modal) {
      modal.classList.add("hidden");
    }
  });

});

// INITIALIZE WEBSITE

if (!currentUser) {
  $("loginModal").classList.remove("hidden");
} else {
  setUser();
}

renderOpportunities();
updateStats();
