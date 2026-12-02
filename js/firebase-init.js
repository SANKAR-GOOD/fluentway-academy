(function () {
  const config = window.FIREBASE_CONFIG || {};
  const configKeys = ["apiKey", "authDomain", "projectId", "appId"];
  const missingConfig = configKeys.some(key => !config[key]);

  function loadSdkFile(fileName) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `https://www.gstatic.com/firebasejs/10.14.1/${fileName}`;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Unable to load Firebase SDK: ${fileName}`));
      document.head.appendChild(script);
    });
  }

  window.fluentwayFirebaseReady = (async () => {
    if (missingConfig) {
      return { enabled: false, reason: "Firebase web configuration is missing." };
    }

    try {
      await loadSdkFile("firebase-app-compat.js");
      await loadSdkFile("firebase-auth-compat.js");
      await loadSdkFile("firebase-firestore-compat.js");

      const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(config);
      return {
        enabled: true,
        auth: app.auth(),
        db: app.firestore()
      };
    } catch (error) {
      return { enabled: false, error };
    }
  })();
})();
