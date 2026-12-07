export const CATEGORIES = [
  "All",
  "Productivity",
  "Business",
  "Tools",
  "Social",
  "Entertainment",
  "Education",
  "Finance",
  "Health",
  "Other",
];

export const SEEDED_APPS = [
  {
    slug: "social-task",
    name: "Social Task",
    tagline: "Do small social tasks from your phone and track every result.",
    description:
      "Social Task is an Android app by Riyan Ghouri for completing small social-media tasks in one place. It shows your dashboard, the current task, your history of completed work, and settings — with an in-app update banner when a newer version is available.",
    howItWorks:
      "Open the app, check the dashboard for available tasks, open a task and follow its steps, then confirm completion. Every finished task is saved in the History page with its date and result, so you can see exactly what you did.",
    useCase:
      "For people who earn small amounts from social tasks and want one simple app to see tasks, do them, and keep a clear record instead of jumping between websites.",
    advantages:
      "Simple dashboard, full task history, built-in update alerts, and its own app icon and stable signing key so updates install cleanly over the old version.",
    developer: "Riyan Ghouri",
    category: "Social",
    platform: "Android",
    version: "1.0.6",
    status: "Live",
    downloadUrl: "https://apk-lane.lovable.app/social-task/latest",
    downloadLabel: "Download APK",
    accent: "#ffb020",
    initials: "ST",
  },
  {
    slug: "phonepilot",
    name: "PhonePilot (Phone Mirror)",
    tagline: "See and control your second phone from your main phone.",
    description:
      "PhonePilot is a remote-control app by Riyan Ghouri. One APK works on both phones: the work phone runs as the Agent, your main phone runs as the Controller. Pair them with a 6-digit code and you can watch the other phone's screen live and tap, swipe, and press Back, Home, or Recents from anywhere.",
    howItWorks:
      "Install the same APK on both phones. Set one as Agent and one as Controller, pair with the 6-digit code, and the Controller shows the Agent's live screen. Taps and swipes you make are sent to the Agent phone. It works over a relay server, or directly over Wi-Fi when both phones are on the same network.",
    useCase:
      "For anyone who keeps a second phone running at home or at work and wants to check on it, restart an app, or control it without picking it up.",
    advantages:
      "One APK for both roles, fast live video, Wi-Fi direct mode for low delay, keep-awake support, and clear warnings when permissions like Accessibility are off.",
    developer: "Riyan Ghouri",
    category: "Tools",
    platform: "Android",
    version: "1.0.23",
    status: "Live",
    downloadUrl: "https://apk-lane.lovable.app/Riyanghouri353/latest",
    downloadLabel: "Download APK",
    accent: "#7ee2b8",
    initials: "PP",
  },
  {
    slug: "khata-king",
    name: "Khata King (Al Khair Trader)",
    tagline: "A simple ledger app for shopkeepers — customers, bills, and balances.",
    description:
      "Khata King is the ledger app Riyan Ghouri built for his Al Khair Trader bakery business, now also used by other shopkeepers. It keeps customer accounts, invoices, payments, and running balances in one place on the phone.",
    howItWorks:
      "Add a customer, record what they bought or paid, and the app keeps their running balance up to date. Open any customer page and tap Share to build a full-ledger PDF statement and send it on WhatsApp — it works offline, with no extra library needed.",
    useCase:
      "For small shops and traders who still keep customer credit in a paper khata book and want the same thing on their phone, with clear balances and shareable statements.",
    advantages:
      "Fast daily entry, correct running balances, PDF customer statements for WhatsApp, payment promises and reminders, and careful updates because real shopkeepers depend on it.",
    developer: "Riyan Ghouri",
    category: "Business",
    platform: "Android",
    version: "1.8",
    status: "Live",
    downloadUrl: "https://al-khair-trader.lovable.app/",
    downloadLabel: "Get the app",
    accent: "#ff8a5c",
    initials: "KK",
  },
  {
    slug: "mailflow",
    name: "Mailflow",
    tagline: "Your Gmail in a clean web app you can open on any device.",
    description:
      "Mailflow is a personal Gmail web client built by Riyan Ghouri. Sign up with an email code, connect your Gmail account, then read, reply, and forward mail from any device through one clean inbox.",
    howItWorks:
      "Create an account with a one-time email code, connect Gmail with Google sign-in, and Mailflow fetches your mail live — messages are not stored on the server. Refresh tokens are encrypted, sessions are short, and you can kill sessions or disconnect Gmail at any time.",
    useCase:
      "For people who manage email from different phones and computers and want a fast, simple inbox without installing a heavy mail app everywhere.",
    advantages:
      "Works on any device with a browser, mail is fetched live and never stored, encrypted tokens, remote session kill, and one-tap Gmail disconnect for safety.",
    developer: "Riyan Ghouri",
    category: "Productivity",
    platform: "Web",
    version: "Web",
    status: "Beta",
    downloadUrl: "https://mailflow-three-azure.vercel.app",
    downloadLabel: "Open web app",
    accent: "#6cb8ff",
    initials: "MF",
  },
];

export function getSeededApp(slug) {
  return SEEDED_APPS.find((a) => a.slug === slug) || null;
}
