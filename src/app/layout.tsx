export const metadata = {
  title: 'Ikhwan Library — Muslim Brotherhood Revivalist Literature',
  description: 'A digital library publishing works by prominent Muslim Brotherhood authors in English.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Source+Sans+3:wght@300;400;500;600;700&family=Amiri:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />
      </head>
      <body>
        <header style={{
          background: '#0a2540',
          color: '#f8f6f2',
          padding: '1.5rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: '"Source Sans 3", sans-serif',
        }}>
          <a href="/" style={{ color: '#f8f6f2', textDecoration: 'none', fontSize: '1.5rem', fontWeight: 600 }}>
            Ikhwan Library
          </a>
          <nav>
            <a href="/" style={{ color: '#f8f6f2', textDecoration: 'none', marginLeft: '1.5rem', fontSize: '0.95rem' }}>Authors</a>
            <a href="/#translated" style={{ color: '#f8f6f2', textDecoration: 'none', marginLeft: '1.5rem', fontSize: '0.95rem' }}>Translated</a>
            <a href="/#untranslated" style={{ color: '#f8f6f2', textDecoration: 'none', marginLeft: '1.5rem', fontSize: '0.95rem' }}>Untranslated</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer style={{
          background: '#0a2540',
          color: '#f8f6f2',
          padding: '2rem',
          textAlign: 'center',
          fontFamily: '"Source Sans 3", sans-serif',
          fontSize: '0.85rem',
        }}>
          <p>Ikhwan Library — Preserving and translating the literature of the Islamic revivalist movement.</p>
        </footer>
      </body>
    </html>
  );
}
