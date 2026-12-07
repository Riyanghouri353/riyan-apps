import Link from "next/link";

export const metadata = { title: "Publishing Guidelines — Riyan Apps" };

export default function GuidelinesPage() {
  return (
    <main className="page prose">
      <h1>Publishing guidelines &amp; safety</h1>
      <p>
        Riyan Apps is open to everyone, but every submission is reviewed by
        Riyan Ghouri before it appears publicly. These rules keep the store
        safe and useful.
      </p>
      <h2>Your app must</h2>
      <ul>
        <li>Be your own app, or an app you have permission to list.</li>
        <li>Have a working https download or open link that you control.</li>
        <li>Describe honestly how it works, what it is used for, and its advantages.</li>
        <li>Use your real developer name and a contact email you read.</li>
      </ul>
      <h2>Not allowed</h2>
      <ul>
        <li>Malware, spyware, phishing, scams, or apps that steal data or money.</li>
        <li>Fake copies of other apps, or using another developer&apos;s name/icon.</li>
        <li>Spam, duplicate listings, or misleading descriptions.</li>
        <li>Illegal content or apps that break the law where they are used.</li>
        <li>Direct APK file hosting on Riyan Apps — link to your own https page instead.</li>
      </ul>
      <h2>Review and removal</h2>
      <p>
        Submissions start as <strong>pending</strong>. Approved apps appear
        in the store; rejected apps never appear. Riyan Ghouri may remove any
        listing at any time if it breaks these rules or becomes unsafe.
        Approval is a listing check, not a guarantee — users should still
        check an app before installing it.
      </p>
      <p>
        Ready? <Link href="/publish">Publish your app</Link>.
      </p>
    </main>
  );
}
