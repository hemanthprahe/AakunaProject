import '../styles/globals.css'

// ── Metadata for SEO ──────────────────────────────────────────
export const metadata = {
  title: 'Markham Infiniti | Inspired Performance',
  description:
    'Markham Infiniti is a family-owned Infiniti dealership in the GTA. ' +
    'Browse new & used vehicles, book service, and explore current specials.',
  keywords: 'Infiniti, Markham, GTA, new cars, used cars, QX70, Q50',
}

// ── Root Layout ───────────────────────────────────────────────
// Every page in the app is wrapped by this component.
// We keep it minimal — just the HTML shell and global styles.
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect to Google Fonts for faster load */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Raleway:wght@300;400;500;600;700&family=Open+Sans:wght@300;400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
