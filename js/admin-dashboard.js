const adminPages = {
  dashboard: "Dashboard",
  students: "Students",
  courses: "Courses",
  "live-class-management": "Live Classes",
  assignments: "Assignments",
  attendance: "Attendance",
  payments: "Payments",
  materials: "Study Materials",
  certificates: "Certificates",
  enquiries: "Enquiries",
  settings: "Settings"
};

const adminModules = {
  dashboard: {
    title: "Administration overview",
    text: "A preview of academy operations. Connect Firebase and update each module when live records are available."
  },
  students: {
    title: "Student management",
    text: "Registered student profiles and course enrolments will appear here."
  },
  courses: {
    title: "Course management",
    text: "Create, update and schedule academy courses in this management area."
  },
  "live-class-management": {
    title: "Live class management",
    text: "Manage meeting links, batches and upcoming class schedules."
  },
  assignments: {
    title: "Assignments",
    text: "Create practice assignments and review student submissions."
  },
  attendance: {
    title: "Attendance",
    text: "Record attendance and review student participation."
  },
  payments: {
    title: "Payment verification",
    text: "Review submitted UPI references and manually verify enrolment payments."
  },
  materials: {
    title: "Study materials",
    text: "Publish PDFs, notes and other course resources for students."
  },
  certificates: {
    title: "Certificates",
    text: "Issue certificates after attendance and completion requirements are met."
  },
  enquiries: {
    title: "Student enquiries",
    text: "Enquiries submitted through the website will be available for follow-up."
  },
  settings: {
    title: "Academy settings",
    text: "Manage academy contact details, UPI payment details and portal preferences."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("admin-app");
  if (!root) return;

  const page = root.dataset.page || "dashboard";
  const title = adminPages[page] || "Admin";
  const module = adminModules[page] || adminModules.dashboard;
  const menu = Object.entries(adminPages).map(([key, label]) =>
    `<a class="${key === page ? "active" : ""}" href="${key === "dashboard" ? "dashboard.html" : key + ".html"}">${label}</a>`
  ).join("");

  document.body.innerHTML = `
    <div class="admin-shell">
      <aside class="admin-sidebar">
        <a class="brand" href="../index.html"><img class="brand-logo" src="../assets/images/logo.png" alt="FluentWay Academy"></a>
        <p class="admin-sidebar-caption">ADMINISTRATION</p>
        <nav class="admin-menu" aria-label="Admin navigation">${menu}</nav>
        <div class="admin-sidebar-footer"><span class="admin-secure-dot"></span><span><strong>FluentWay Academy</strong><small>Administration</small></span></div>
      </aside>
      <main class="admin-main">
        <header class="admin-topbar"><div><span class="topbar-eyebrow">MANAGEMENT PORTAL</span><h1>${title}</h1></div><a class="btn btn-outline btn-small" href="login.html">Sign out</a></header>
        <section class="admin-content">
          <div class="admin-preview-note"><strong>Preview workspace</strong><span>Live management data is not connected yet.</span></div>
          ${page === "dashboard" ? `
            <div class="stats-grid">
              <article class="stat-card"><span class="stat-icon">01</span><small>Students</small><strong>--</strong><span class="stat-caption">Awaiting data</span></article>
              <article class="stat-card"><span class="stat-icon">02</span><small>Courses</small><strong>7</strong><span class="stat-caption">Active programs</span></article>
              <article class="stat-card"><span class="stat-icon">03</span><small>Enquiries</small><strong>--</strong><span class="stat-caption">Awaiting data</span></article>
              <article class="stat-card"><span class="stat-icon">04</span><small>Certificates</small><strong>--</strong><span class="stat-caption">Awaiting data</span></article>
            </div>
          ` : ""}
          <section class="panel admin-module-panel">
            <div class="panel-heading"><div><span class="panel-kicker">ADMIN MODULE</span><h2>${module.title}</h2></div></div>
            <p>${module.text}</p>
            <div class="admin-module-placeholder"><span>◆</span><div><strong>No live records yet</strong><small>This preview page is ready for Firebase or backend integration.</small></div></div>
          </section>
        </section>
      </main>
    </div>`;
});
