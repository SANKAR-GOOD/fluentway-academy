document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("course-grid");
  if (!grid || typeof courses === "undefined") return;

  const limit = Number(grid.dataset.courseLimit || courses.length);
  const visibleCourses = courses.slice(0, limit);

  grid.innerHTML = visibleCourses.map((course, index) => `
    <article class="course-card reveal" style="--delay:${index * 70}ms">
      <div class="course-card-top">
        <span>${String(index + 1).padStart(2, "0")}</span>
        <span class="course-level">${course.level}</span>
      </div>
      <h3>${course.name}</h3>
      <p>${course.description}</p>
      <div class="course-meta">
        <div><small>Duration</small><strong>${course.duration}</strong></div>
        <div><small>Course Fee</small><strong>${course.fee}</strong></div>
      </div>
      <a class="course-link" href="courses/${course.slug}.html">View Course <span>→</span></a>
    </article>
  `).join("");
});