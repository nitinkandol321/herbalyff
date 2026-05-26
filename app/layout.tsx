import '../src/index.css';

export const metadata = {
  title: 'herballyf',
  description: 'Premium shop for Moringa powder, capsules, and tea leaves. Includes a wellness blog, active cart, and order tracking.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
