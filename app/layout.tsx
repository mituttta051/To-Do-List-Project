import '../styles/globals.css';

export const metadata = {
  title: 'Todo List',
  description: 'A clean and simple todo list built with Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100">{children}</body>
    </html>
  );
}