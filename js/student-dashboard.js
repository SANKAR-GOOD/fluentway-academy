const studentPages = {
  dashboard:"Overview", "my-profile":"My Profile", "my-courses":"My Courses", "live-classes":"Live Classes",
  "study-materials":"Study Materials", attendance:"Attendance", assignments:"Assignments",
  certificates:"Certificates", "payment-history":"Payment History"
};
function escapeDashboardText(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"
  })[character]);
}
function studentFrame(page, student) {
  const title = studentPages[page] || "Student Dashboard";
  const firstName = student.name ? student.name.trim().split(/\s+/)[0] : "Student";
  const menu = Object.entries(studentPages).map(([key,label]) => `<a class="${key===page?"active":""}" href="${key==="dashboard"?"dashboard.html":key+".html"}">${label}</a>`).join("");
  document.body.innerHTML = `<div class="dashboard-shell"><aside class="dashboard-sidebar"><a class="brand" href="../index.html"><img class="brand-logo" src="../assets/images/logo.png" alt="FluentWay Academy"></a><p class="sidebar-caption">STUDENT PORTAL</p><nav class="dashboard-menu">${menu}</nav><div class="sidebar-footer"><span class="sidebar-avatar">S</span><span><strong class="sidebar-footer-name">Student</strong><small>Student account</small></span></div></aside><main class="dashboard-main"><header class="dashboard-topbar"><div><span class="topbar-eyebrow">LEARN • SPEAK • GROW</span><h1>${title}</h1></div><a class="btn btn-outline btn-small" href="../login.html">Sign out</a></header><section class="dashboard-content" id="student-content"></section></main></div>`;
  document.querySelector(".sidebar-footer-name").textContent = firstName;
  document.querySelector(".sidebar-avatar").textContent = firstName.charAt(0).toUpperCase() || "S";
}
async function loadDashboardFirebase() {
  const loadScript = src => new Promise((resolve,reject) => {
    const script=document.createElement("script");
    script.src=src;
    script.onload=resolve;
    script.onerror=()=>reject(new Error(`Unable to load ${src}`));
    document.head.appendChild(script);
  });
  if (!window.fluentwayFirebaseReady) {
    await loadScript("../js/firebase-config.js");
    await loadScript("../js/firebase-init.js");
  }
  return window.fluentwayFirebaseReady;
}
function waitForUser(auth) {
  return auth.onAuthStateChanged ? new Promise(resolve => {
    let unsubscribe;
    unsubscribe = auth.onAuthStateChanged(user => {
      if (unsubscribe) unsubscribe();
      resolve(user);
    });
  }) : Promise.resolve(null);
}
document.addEventListener("DOMContentLoaded",async()=>{
  const root=document.getElementById("student-app");
  if(!root)return;
  const page=root.dataset.page;
  let student=JSON.parse(localStorage.getItem("fluentwayStudent")||"{}");
  let signedInUser=null;
  try {
    const services=await loadDashboardFirebase();
    if(!services.enabled){
      document.body.innerHTML=`<main class="auth-page"><section class="auth-card account-card"><span class="section-label">Account required</span><h1>Firebase is not configured</h1><p class="registration-intro">Add the Firebase web configuration before student login and dashboard access can be enabled.</p><a class="btn btn-primary" href="../login.html">Return to login</a></section></main>`;
      return;
    }
    signedInUser=await waitForUser(services.auth);
    if(!signedInUser){location.href="../login.html";return;}
    const profile=await services.db.collection("users").doc(signedInUser.uid).get();
    student=profile.exists?profile.data():{name:signedInUser.displayName,email:signedInUser.email};
  } catch(error) {
    document.body.innerHTML=`<main class="auth-page"><section class="auth-card"><h1>Dashboard unavailable</h1><p>${escapeDashboardText(error.message)}</p><a class="btn btn-outline" href="../login.html">Return to login</a></section></main>`;
    return;
  }
  studentFrame(page,student);
  if(signedInUser){
    document.querySelector(".dashboard-topbar .btn").addEventListener("click",async event=>{
      event.preventDefault();
      const services=await window.fluentwayFirebaseReady;
      await services.auth.signOut();
      location.href="../login.html";
    });
  }
  const content=document.getElementById("student-content");
  if(page==="dashboard"){
    const course=student.course||"English Talk Class";
    content.innerHTML=`<div class="demo-notice"><span>${signedInUser?"Learning preview":"Preview dashboard"}</span><p>Attendance, assignments, schedules and course activity shown here are sample information, not live records.</p></div><section class="student-welcome"><div><span>YOUR LEARNING SPACE</span><h2>Keep growing<span id="student-first-name"></span>.</h2><p>Your next step in English starts with consistent practice.</p></div><a class="btn btn-primary" href="live-classes.html">View Live Classes <span>→</span></a></section><div class="stats-grid"><div class="stat-card"><span class="stat-icon">01</span><small>My Course</small><strong class="stat-course"></strong></div><div class="stat-card"><span class="stat-icon">02</span><small>Attendance</small><strong>92%</strong></div><div class="stat-card"><span class="stat-icon">03</span><small>Assignments</small><strong>4</strong></div><div class="stat-card"><span class="stat-icon">04</span><small>Certificates</small><strong>0</strong></div></div><div class="student-dashboard-grid"><section class="panel"><div class="panel-heading"><div><span class="panel-kicker">NEXT SESSION</span><h2>Upcoming Live Class</h2></div><a href="live-classes.html">See schedule →</a></div><div class="upcoming-class"><div class="class-date"><strong>SAT</strong><span>6:00 PM</span></div><div><h3>Daily Conversation Practice</h3><p class="class-course"></p></div><span class="status">Scheduled</span></div></section><section class="panel quick-actions"><span class="panel-kicker">QUICK ACCESS</span><h2>Continue learning</h2><a href="study-materials.html">Open study materials <span>→</span></a><a href="assignments.html">Check assignments <span>→</span></a><a href="my-profile.html">View my profile <span>→</span></a></section></div>`;
    content.querySelector("#student-first-name").textContent = student.name ? `, ${student.name.trim().split(/\s+/)[0]}` : "";
    content.querySelector(".stat-course").textContent = course;
    content.querySelector(".class-course").textContent = `${course} · Online via Google Meet / Zoom`;
  }else if(page==="my-profile"){
    content.innerHTML=`<div class="demo-notice"><span>${signedInUser?"Account profile":"Profile preview"}</span><p>${signedInUser?"These details are read from your account profile.":"Your registration details are stored in this browser demo only."}</p></div><section class="panel"><div class="panel-heading"><div><span class="panel-kicker">ACCOUNT DETAILS</span><h2>Student Profile</h2></div></div><table class="data-table"><tr><th>Full Name</th><td>${escapeDashboardText(student.name||"New Student")}</td></tr><tr><th>Email</th><td>${escapeDashboardText(student.email||"Not added")}</td></tr><tr><th>Mobile</th><td>${escapeDashboardText(student.phone||"Not added")}</td></tr><tr><th>City</th><td>${escapeDashboardText(student.city||"Not added")}</td></tr><tr><th>Course</th><td>${escapeDashboardText(student.course||"Not selected")}</td></tr></table></section>`;
  }else if(page==="my-courses"){
    content.innerHTML=`<div class="demo-notice"><span>Sample course</span><p>Course enrolments will appear here when the learning service is connected.</p></div><section class="panel"><div class="panel-heading"><div><span class="panel-kicker">YOUR LEARNING</span><h2>My Courses</h2></div></div><table class="data-table"><tr><th>Course</th><th>Duration</th><th>Status</th></tr><tr><td>English Talk Class</td><td>3 Months</td><td><span class="status">Sample</span></td></tr></table></section>`;
  }else if(page==="live-classes"){
    content.innerHTML=`<div class="demo-notice"><span>Schedule preview</span><p>Class times and meeting links shown here are sample information.</p></div><section class="panel"><div class="panel-heading"><div><span class="panel-kicker">ONLINE LEARNING</span><h2>Live Classes</h2></div></div><table class="data-table"><tr><th>Topic</th><th>Schedule</th><th>Platform</th></tr><tr><td>Daily Conversation</td><td>Saturday, 6 PM</td><td>Google Meet / Zoom</td></tr></table></section>`;
  }else if(page==="study-materials"){
    content.innerHTML=`<div class="demo-notice"><span>Materials preview</span><p>Downloadable resources will be available when storage is connected.</p></div><section class="panel"><div class="panel-heading"><div><span class="panel-kicker">LEARNING RESOURCES</span><h2>Study Materials</h2></div></div><table class="data-table"><tr><th>Material</th><th>Type</th><th>Status</th></tr><tr><td>Beginner Grammar Notes</td><td>PDF</td><td>Sample</td></tr></table></section>`;
  }else if(page==="attendance"){
    content.innerHTML=`<section class="panel"><h2>Attendance</h2><div class="stats-grid"><div class="stat-card"><small>Present</small><strong>23</strong></div><div class="stat-card"><small>Absent</small><strong>2</strong></div><div class="stat-card"><small>Percentage</small><strong>92%</strong></div></div></section>`;
  }else if(page==="assignments"){
    content.innerHTML=`<div class="demo-notice"><span>Assignment preview</span><p>Assignment status is sample data and does not represent a submission.</p></div><section class="panel"><div class="panel-heading"><div><span class="panel-kicker">PRACTICE & PROGRESS</span><h2>Assignments</h2></div></div><table class="data-table"><tr><th>Assignment</th><th>Due</th><th>Status</th></tr><tr><td>Introduce Yourself</td><td>Saturday</td><td><span class="status">Sample</span></td></tr></table></section>`;
  }else if(page==="certificates"){
    content.innerHTML=`<section class="panel empty-state"><span class="empty-state-icon">✓</span><span class="panel-kicker">COURSE MILESTONE</span><h2>Certificates</h2><p>Certificates will appear here after successful course completion and approval.</p><a class="text-link" href="my-courses.html">View my courses →</a></section>`;
  }else{
    content.innerHTML=`<div class="demo-notice"><span>Payment preview</span><p>No real transactions are recorded in this interface preview.</p></div><section class="panel"><div class="panel-heading"><div><span class="panel-kicker">TRANSACTION RECORDS</span><h2>Payment History</h2></div></div><table class="data-table"><tr><th>Payment</th><th>Amount</th><th>Status</th></tr><tr><td>Course Enrolment</td><td>₹1,800</td><td><span class="status">Sample</span></td></tr></table></section>`;
  }
});