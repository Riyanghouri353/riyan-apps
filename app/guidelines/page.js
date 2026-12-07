import Link from "next/link";

export const metadata = { title: "Publishing Guidelines — Riyan Apps" };

export default function GuidelinesPage() {
  return (
    <main className="page prose">
      <h1>Publishing guidelines &amp; safety</h1>
      <p>
        Riyan Apps is open to everyone and there is no approval step: your
        app appears publicly as soon as you publish it. That freedom comes
        with responsibility — these rules still apply.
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
      <h2>Your responsibility, and removal</h2>
      <p>
        Publishers are responsible for their apps and download links. Riyan
        Apps does not scan, test, or endorse community apps, so users should
        check an app carefully before installing it. Riyan Ghouri may remove
        any listing at any time if it is abusive, illegal, unsafe, or breaks
        these rules.
      </p>
      <p>
        Ready? <Link href="/publish">Publish your app</Link>.
      </p>
    </main>
  );
}
