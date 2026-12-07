import Link from "next/link";

export const metadata = { title: "Publish API — Riyan Apps" };

const FIELDS = [
  ["name", "Yes", "App name, 2-60 characters"],
  ["tagline", "Yes", "One clear line, 5-120 characters"],
  ["description", "Yes", "What the app is, 20-2000 characters"],
  ["how_it_works", "Yes", "How a user uses it, 10-1000 characters"],
  ["use_case", "Yes", "What it is used for / who it is for, 10-1000 characters"],
  ["advantages", "Yes", "Why choose this app, 10-1000 characters"],
  ["developer_name", "Yes", "Your developer name, 2-60 characters"],
  ["contact_email", "Yes", "Valid email. Private — never shown publicly"],
  ["category", "Yes", "Productivity, Business, Tools, Social, Entertainment, Education, Finance, Health, or Other"],
  ["platform", "Yes", "Android, Web, Android + Web, Windows, or Other"],
  ["download_url", "Yes", "Your https download/open link, max 500 characters"],
  ["version", "No", "Max 30 characters, e.g. 1.0.0"],
  ["icon_url", "No", "https icon image link, max 500 characters"],
];

const CURL = `curl -X POST https://riyan-apps.vercel.app/api/apps \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "My App",
    "tagline": "One clear line about my app",
    "description": "What my app is, in plain words, at least twenty characters.",
    "how_it_works": "Open the app, tap start, and it does the job step by step.",
    "use_case": "For people who need this job done quickly every day.",
    "advantages": "Free, fast, works offline, and no account needed.",
    "developer_name": "Your Name",
    "contact_email": "you@example.com",
    "category": "Tools",
    "platform": "Android",
    "version": "1.0.0",
    "download_url": "https://your-site.example/download",
    "icon_url": "https://your-site.example/icon.png"
  }'`;

const JS = `const res = await fetch("https://riyan-apps.vercel.app/api/apps", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "My App",
    tagline: "One clear line about my app",
    description: "What my app is, in plain words, at least twenty characters.",
    how_it_works: "Open the app, tap start, and it does the job step by step.",
    use_case: "For people who need this job done quickly every day.",
    advantages: "Free, fast, works offline, and no account needed.",
    developer_name: "Your Name",
    contact_email: "you@example.com",
    category: "Tools",
    platform: "Android",
    version: "1.0.0",
    download_url: "https://your-site.example/download"
  })
});
const data = await res.json();
console.log(res.status, data); // 201, data.listing_url is your live listing`;

const PYTHON = `import requests

res = requests.post("https://riyan-apps.vercel.app/api/apps", json={
    "name": "My App",
    "tagline": "One clear line about my app",
    "description": "What my app is, in plain words, at least twenty characters.",
    "how_it_works": "Open the app, tap start, and it does the job step by step.",
    "use_case": "For people who need this job done quickly every day.",
    "advantages": "Free, fast, works offline, and no account needed.",
    "developer_name": "Your Name",
    "contact_email": "you@example.com",
    "category": "Tools",
    "platform": "Android",
    "version": "1.0.0",
    "download_url": "https://your-site.example/download",
})
print(res.status_code, res.json())`;

const SUCCESS = `HTTP 201
{
  "id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "status": "published",
  "live": true,
  "listing_url": "https://riyan-apps.vercel.app/community/9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "storefront_url": "https://riyan-apps.vercel.app/"
}`;

const ERROR = `HTTP 400
{
  "error": "Validation failed",
  "fields": {
    "download_url": "download_url must be an https:// link, max 500 characters.",
    "category": "category must be one of: Productivity, Business, Tools, Social, Entertainment, Education, Finance, Health, Other."
  }
}`;

export default function ApiDocsPage() {
  return (
    <main className="page prose">
      <h1>Publish API</h1>
      <p>
        Publish your app on Riyan Apps directly from code — no manual upload,
        no form, and <strong>no API key needed</strong>. One POST request and
        your app is <strong>live immediately</strong>. There is no approval
        step.
      </p>
      <div className="notice">
        You publish a <strong>download URL only</strong> — Riyan Apps does not
        host APK files. Publishers are responsible for their apps and links;
        Riyan Apps does not scan or endorse community apps, and abusive or
        illegal listings can be removed by the owner.
      </div>

      <h2>Endpoint</h2>
      <pre className="docs-code">POST https://riyan-apps.vercel.app/api/apps{"\n"}Content-Type: application/json</pre>
      <p>
        You can also read public listings (contact emails are never included):
      </p>
      <pre className="docs-code">GET https://riyan-apps.vercel.app/api/apps</pre>

      <h2>Fields</h2>
      <table className="docs-table">
        <thead>
          <tr><th>Field</th><th>Required</th><th>Rules</th></tr>
        </thead>
        <tbody>
          {FIELDS.map(([field, required, rules]) => (
            <tr key={field}>
              <td><code>{field}</code></td>
              <td>{required}</td>
              <td>{rules}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>cURL example</h2>
      <pre className="docs-code">{CURL}</pre>

      <h2>JavaScript example</h2>
      <pre className="docs-code">{JS}</pre>

      <h2>Python example</h2>
      <pre className="docs-code">{PYTHON}</pre>

      <h2>Success response</h2>
      <pre className="docs-code">{SUCCESS}</pre>

      <h2>Error response</h2>
      <p>Invalid fields return HTTP 400 with a message per field:</p>
      <pre className="docs-code">{ERROR}</pre>

      <p>
        Prefer a form? Use the <Link href="/publish">Publish page</Link>. Read
        the <Link href="/guidelines">publishing guidelines</Link> first.
      </p>
    </main>
  );
}
