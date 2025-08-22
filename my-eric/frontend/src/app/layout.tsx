import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light">
      <body>
        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}
