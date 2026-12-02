document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("enquiry-form");
  const status = document.getElementById("form-status");
  if (!form) return;

  function offerEmailDraft(data) {
    const subject = encodeURIComponent(`FluentWay course enquiry: ${data.course}`);
    const message = encodeURIComponent([
      `Student name: ${data.name}`, `WhatsApp number: ${data.phone}`,
      `Email: ${data.email}`, `Age: ${data.age}`, `City: ${data.city}`,
      `Course: ${data.course}`, `Preferred time: ${data.time}`,
      `Message: ${data.message || "Not provided"}`
    ].join("\n"));
    status.textContent = "Your enquiry has not been sent or stored yet. Open this email draft and press Send in your email app.";
    status.append(document.createElement("br"));
    const emailLink = document.createElement("a");
    emailLink.href = `mailto:760sankar@gmail.com?subject=${subject}&body=${message}`;
    emailLink.textContent = "Open your email app to send it";
    emailLink.className = "form-submit-link";
    status.append(emailLink);
    status.className = "form-status info";
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      status.textContent = "Please complete the required fields.";
      status.className = "form-status error";
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    status.textContent = "Preparing your email draft...";
    status.className = "form-status info";
    offerEmailDraft(data);
  });
});