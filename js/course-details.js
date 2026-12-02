document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("course-detail");
  if (!root || typeof courseDetails === "undefined") return;
  const slug = root.dataset.course;
  const course = courseDetails[slug];
  if (!course) {
    root.innerHTML = "<section class='section'><div class='container'><h1>Course not found</h1></div></section>";
    return;
  }
  document.title = `${course.name} | FluentWay Academy`;
  root.innerHTML = `
    <section class="course-detail-hero"><div class="container course-detail-grid">
      <div><a class="back-link" href="../all-courses.html">← All Courses</a><span class="section-label light">${course.level} Course</span><h1>${course.name}</h1><p>${course.intro}</p>
      <div class="course-detail-actions"><a class="btn btn-primary" href="../registration.html?course=${encodeURIComponent(course.name)}">Enrol Now</a><a class="btn btn-light" href="../contact.html">Ask a Question</a></div></div>
      <aside class="course-summary"><span>Course Fee</span><strong>${course.fee}</strong><div><small>Duration</small><b>${course.duration}</b></div><div><small>Mode</small><b>Online Live</b></div><div><small>Certificate</small><b>Available*</b></div></aside>
    </div></section>
    <section class="section"><div class="container detail-layout"><article>
      <h2>Who Can Join?</h2><ul class="detail-list">${course.audience.map(x => `<li>${x}</li>`).join("")}</ul>
      <h2>Course Objectives</h2><ul class="detail-list">${course.objectives.map(x => `<li>${x}</li>`).join("")}</ul>
      <h2>Detailed Syllabus</h2><div class="syllabus-grid">${course.syllabus.map((x,i) => `<div><b>${String(i+1).padStart(2,"0")}</b><span>${x}</span></div>`).join("")}</div>
      <h2>Week-wise Learning Plan</h2><div class="week-grid">${[1,2,3,4,5,6,7,8,9,10,11,12].map(w => `<div><small>Week ${w}</small><p>${course.syllabus[(w-1)%course.syllabus.length]}</p></div>`).join("")}</div>
      <h2>Practical Activities</h2><ul class="detail-list">${course.activities.map(x => `<li>${x}</li>`).join("")}</ul>
    </article><aside class="detail-sidebar"><h3>Course Benefits</h3>${course.benefits.map(x => `<p>✓ ${x}</p>`).join("")}<h3>Trainer</h3><p><strong>Sankar M.A., B.Ed., D.C.A.</strong><br>Spoken English & Placement Trainer</p><a class="btn btn-primary" href="../registration.html?course=${encodeURIComponent(course.name)}">Enrol Now</a></aside></div></section>
    <section class="section faq-section"><div class="container faq-layout"><div class="faq-intro"><span class="section-label">Course FAQ</span><h2>Questions & <span>answers</span></h2></div><div class="faq-list">
      <article class="faq-item"><button aria-expanded="true"><span>Is this course conducted online?</span><b>−</b></button><div class="faq-answer"><p>Yes. Classes are conducted live online through Google Meet or Zoom.</p></div></article>
      <article class="faq-item"><button aria-expanded="false"><span>Do I receive a certificate?</span><b>+</b></button><div class="faq-answer" hidden><p>Eligible students receive a certificate after successful course completion and attendance requirements.</p></div></article>
      <article class="faq-item"><button aria-expanded="false"><span>How do I join?</span><b>+</b></button><div class="faq-answer" hidden><p>Select Enrol Now, complete registration and proceed with the online payment options.</p></div></article>
    </div></div></section>`;
  document.querySelectorAll(".faq-item button").forEach(button => button.addEventListener("click", () => {
    const item = button.closest(".faq-item"), answer = item.querySelector(".faq-answer"), open = button.getAttribute("aria-expanded")==="true";
    document.querySelectorAll(".faq-item button").forEach(other => {other.setAttribute("aria-expanded","false");other.querySelector("b").textContent="+";other.closest(".faq-item").querySelector(".faq-answer").hidden=true;});
    if (!open) {button.setAttribute("aria-expanded","true");button.querySelector("b").textContent="−";answer.hidden=false;}
  }));
});