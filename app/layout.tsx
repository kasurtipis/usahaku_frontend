// app/layout.tsx
export const metadata = {
  title: 'Usahaku | Solusi Digital UMKM',
  description: 'Platform digital untuk membantu UMKM berkembang dengan teknologi modern.',
  keywords: 'UMKM, website, digitalisasi, usaha kecil, bisnis online',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <header style={{ padding: '1rem', background: '#060d57', color: 'white' }}>
          <h1>Usahaku</h1>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
