export const metadata = { title: "StockQuest", description: "Learn to invest, gamified." };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Nunito, sans-serif" }}>{children}</body>
    </html>
  );
}
