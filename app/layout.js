import "./globals.css";

export const metadata = {
  title: "Droid | Autonomous Engineering Agent",
  description: "Discover Droid, the autonomous software engineering agent built for high-velocity web experiences."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
