import "./globals.css";

export const metadata = {
  title: "Gopal Devmurari — Quant Finance · Algo Trading",
  description:
    "Portfolio of Gopal Devmurari — final-year ECE student & quant analyst building high-performance algorithmic trading systems in Python & Rust.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
