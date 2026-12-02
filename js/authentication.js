document.addEventListener("DOMContentLoaded", () => {
  const login = document.getElementById("login-form");
  const reset = document.getElementById("reset-form");
  const status = document.getElementById("auth-status");
  if (!status) return;

  const setStatus = (message, kind = "info") => {
    status.textContent = message;
    status.className = `form-status ${kind}`;
  };

  const authErrorMessage = (error) => {
    if (error instanceof Error && !error.code) return error.message;
    const messages = {
      "auth/invalid-email": "Enter a valid email address.",
      "auth/user-disabled": "This account has been disabled. Contact FluentWay Academy.",
      "auth/user-not-found": "No student account was found with this email.",
      "auth/wrong-password": "The email or password is incorrect.",
      "auth/invalid-credential": "The email or password is incorrect.",
      "auth/too-many-requests": "Too many attempts. Wait a few minutes and try again.",
      "auth/network-request-failed": "Network error. Check your internet connection.",
      "auth/missing-email": "Enter the email address associated with your account."
    };
    return messages[error?.code] || "The request could not be completed. Please try again.";
  };

  const handleSubmit = (form, action) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        setStatus("Complete all required fields correctly.", "error");
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());
      const submitButton = form.querySelector("button[type='submit']");
      submitButton.disabled = true;
      setStatus("Please wait...", "info");

      try {
        const services = await window.fluentwayFirebaseReady;
        if (!services.enabled) {
          throw new Error("Firebase Authentication is not configured yet. Login and password recovery are unavailable.");
        }
        await action(services, data);
      } catch (error) {
        setStatus(authErrorMessage(error), "error");
      } finally {
        submitButton.disabled = false;
      }
    });
  };

  if (login) {
    window.fluentwayFirebaseReady.then(async (services) => {
      if (services.enabled) {
        services.auth.onAuthStateChanged((user) => {
          if (user && document.visibilityState === "visible") {
            location.href = "student/dashboard.html";
          }
        });
      }
    });

    handleSubmit(login, async (services, data) => {
      await services.auth.signInWithEmailAndPassword(
        String(data.email).trim(),
        String(data.password)
      );
      setStatus("Signed in successfully. Opening your dashboard...", "success");
      setTimeout(() => {
        location.href = "student/dashboard.html";
      }, 300);
    });
  }

  if (reset) {
    handleSubmit(reset, async (services, data) => {
      await services.auth.sendPasswordResetEmail(String(data.email).trim());
      setStatus("Password reset email sent. Check your inbox and spam folder.", "success");
    });
  }
});
