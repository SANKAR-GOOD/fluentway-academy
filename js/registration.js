document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registration-form");
  const status = document.getElementById("auth-status");
  if (!form) return;

  const courseSelect = document.getElementById("course-select");
  if (courseSelect) {
    const requestedCourse = new URLSearchParams(location.search).get("course");
    if (requestedCourse) {
      const matchingOption = [...courseSelect.options].find(
        option => option.value === requestedCourse
      );
      if (matchingOption) courseSelect.value = requestedCourse;
    }
  }

  const setStatus = (message, kind = "info") => {
    status.textContent = message;
    status.className = `form-status ${kind}`;
  };

  const getFirebaseErrorMessage = (error) => {
    if (error instanceof Error && !error.code) return error.message;
    const code = error && error.code;
    const messages = {
      "auth/email-already-in-use": "An account already exists for this email.",
      "auth/invalid-email": "Enter a valid email address.",
      "auth/operation-not-allowed": "Email/password registration is not enabled in Firebase.",
      "auth/weak-password": "Use a password with at least 6 characters.",
      "auth/network-request-failed": "Network error. Check your connection and try again."
    };
    return messages[code] || "Registration could not be completed. Please try again.";
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus("Complete all required fields correctly.", "error");
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    const phone = String(data.phone || "").replace(/\D/g, "");
    if (phone.length < 10 || phone.length > 15) {
      setStatus("Enter a valid mobile number with 10 to 15 digits.", "error");
      form.elements.phone.focus();
      return;
    }

    setStatus("Creating your student account...", "info");
    const submitButton = form.querySelector("button[type='submit']");
    submitButton.disabled = true;

    try {
      const services = await window.fluentwayFirebaseReady;
      if (!services.enabled) {
        throw new Error("Firebase Authentication is not configured yet. Add the Firebase web configuration before registration can be used.");
      }

      const credential = await services.auth.createUserWithEmailAndPassword(
        String(data.email).trim(),
        String(data.password)
      );

      await credential.user.updateProfile({ displayName: String(data.name).trim() });

      const profile = {
        name: String(data.name).trim(),
        email: String(data.email).trim(),
        phone,
        age: Number(data.age),
        city: String(data.city).trim(),
        course: data.course,
        preference: data.preference,
        role: "student",
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      };

      await services.db.collection("users").doc(credential.user.uid).set(profile);
      localStorage.setItem("fluentwayStudent", JSON.stringify({
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        city: profile.city,
        course: profile.course
      }));

      setStatus("Account created successfully. Complete the payment step below.", "success");
      const paymentStep = document.getElementById("payment-step");
      if (paymentStep) {
        paymentStep.hidden = false;
        paymentStep.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      const courseName = document.getElementById("payment-course");
      const amount = document.getElementById("payment-amount");
      if (courseName) courseName.textContent = data.course;
      if (amount && typeof window.fluentwayCourseFeesPaise === "object") {
        amount.textContent = `₹${window.fluentwayCourseFeesPaise[data.course] / 100}`;
      }
      if (typeof window.buildFluentwayUpiPaymentLink === "function") {
        const payLink = document.getElementById("upi-pay-link");
        if (payLink) payLink.href = window.buildFluentwayUpiPaymentLink(data.course);
      }
      const gpayNumber = document.getElementById("gpay-number");
      if (gpayNumber && window.fluentwayUpiPaymentDetails) {
        gpayNumber.textContent = window.fluentwayUpiPaymentDetails.gpayNumber;
      }

      const copyButton = document.getElementById("copy-upi-id");
      if (copyButton && window.fluentwayUpiPaymentDetails) {
        copyButton.onclick = async () => {
          try {
            await navigator.clipboard.writeText(window.fluentwayUpiPaymentDetails.upiId);
            copyButton.textContent = "Copied";
          } catch (_) {
            copyButton.textContent = "Select UPI ID";
          }
        };
      }

      const submitReference = document.getElementById("submit-upi-reference");
      if (submitReference) {
        submitReference.onclick = () => {
          const reference = document.getElementById("upi-reference");
          if (!reference.checkValidity()) {
            reference.reportValidity();
            return;
          }
          const subject = encodeURIComponent(`UPI payment verification: ${data.course}`);
          const body = encodeURIComponent([
            `Name: ${data.name}`,
            `Email: ${data.email}`,
            `Mobile: ${phone}`,
            `Course: ${data.course}`,
            `UPI reference / UTR: ${reference.value.trim()}`
          ].join("\n"));
          document.getElementById("payment-status").textContent =
            "Open your email app to send the payment reference for manual verification.";
          document.getElementById("payment-status").className = "form-status info";
          location.href = `mailto:760sankar@gmail.com?subject=${subject}&body=${body}`;
        };
      }
    } catch (error) {
      setStatus(getFirebaseErrorMessage(error), "error");
    } finally {
      submitButton.disabled = false;
    }
  });
});
