import Link from "next/link";

export const metadata = { title: "About — Riyan Apps" };

export default function AboutPage() {
  return (
    <main className="page prose">
      <h1>About Riyan Apps</h1>
      <p>
        <strong>Riyan Apps</strong> is a public app store platform{" "}
        <strong>built and owned by Riyan Ghouri</strong>. It exists so apps
        built by Riyan Ghouri — and apps built by anyone else — can be found,
        understood, and downloaded from one open place.
      </p>
      <p>
        Every app page explains, in plain English, what the app is,{" "}
        <strong>how it works</strong>, <strong>what it is used for</strong>,
        and its <strong>advantages</strong> — before you download anything.
      </p>
      <h2>Open source</h2>
      <p>
        The Riyan Apps platform code is open source under the MIT License,
        copyright Riyan Ghouri. You can read it, learn from it, and fork it
        on{" "}
        <a href="https://github.com/Riyanghouri353/riyan-apps" target="_blank" rel="noreferrer">
          GitHub
        </a>
        . Open source code does not transfer ownership of this platform or
        its name — Riyan Apps remains Riyan Ghouri&apos;s platform.
      </p>
      <p>
        Listed apps, their names, icons, and trademarks remain the property
        of their own developers. Riyan Apps only links to each developer&apos;s
        own download page; it does not host or repackage other people&apos;s apps.
      </p>
      <h2>Publish your app</h2>
      <p>
        Anyone can <Link href="/publish">publish an app</Link> for free, and
        it appears publicly immediately — there is no approval step.
        Publishers are responsible for their own apps; Riyan Apps does not
        scan or endorse community apps, and abusive or illegal listings can
        be removed by the owner. See the{" "}
        <Link href="/guidelines">publishing guidelines</Link>.
      </p>
    </main>
  );
}
