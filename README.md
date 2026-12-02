# FluentWay Academy

Premium online English learning website.

## Local preview

Run the homepage locally with Node.js/npm:

```powershell
npm start
```

Alternatively, in VS Code run the **Start FluentWay preview server** task and open `http://127.0.0.1:5500/`. Stop it with the **Stop FluentWay preview server** task. Firebase-dependent features require the web app configuration in `js/firebase-config.js`.

## Firebase and UPI payment setup

1. Create a Firebase project, enable Email/Password authentication, create the Firestore database, and register a web app.
2. Copy the web app configuration into `js/firebase-config.js`. These values are public project identifiers; never place service-account credentials or Razorpay secrets in this file.
3. This project uses `asia-south2` (Delhi) for Firestore and callable functions. Firestore was created in production mode, and the rules in `firestore.rules` have been published to the project.
4. The registration page offers direct UPI payment to the academy-provided UPI ID and Google Pay number. Students submit their UPI transaction reference in an email draft; the academy must verify it manually. Opening the UPI app or email draft does not mark a payment as paid or activate enrolment.
5. Homepage/contact enquiries also open a prefilled email draft; they are not stored or sent automatically. This current manual UPI/email flow works without Cloud Functions or a Blaze billing upgrade.
6. To deploy rule changes in the future, install the Firebase CLI, sign in, and select this project from the workspace:

   ```powershell
   firebase login
   firebase use --add
   ```

7. Deploy Firestore rules only with:

   ```powershell
   firebase deploy --only firestore:rules
   ```

The `backend/functions` folder contains optional server-side Razorpay integration scaffolding; it is not used by the current manual payment flow. Deploying Cloud Functions requires Blaze billing. Student/admin dashboards still show sample learning and management data. Verify each UPI payment manually before activating a student.

Registration creates the Firebase Auth account and profile first. Direct UPI payments are manual and are not recorded or automatically verified by the website. Student/admin dashboards still show sample learning and management data. Test the flow and verify all payment details before accepting live payments.