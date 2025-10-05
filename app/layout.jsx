export const metadata = {
  title: "Momentum Advisory",
  description: "Transforming your ambitions into sustainable results.",
  openGraph: { title: "Momentum Advisory", images: ["/og-image.png"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
