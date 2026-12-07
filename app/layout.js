import "./globals.css";
import { Header, Footer } from "../components/Chrome";

export const metadata = {
  title: "Riyan Apps — Public App Store by Riyan Ghouri",
  description:
    "Riyan Apps is a public, open-source app store built and owned by Riyan Ghouri. Browse apps, see how each app works, what it is used for, and its advantages — or publish your own app for free.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
