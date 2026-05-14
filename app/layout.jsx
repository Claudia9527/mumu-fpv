import "./globals.css";

export const metadata = {
  title: "木木FPV俱乐部",
  description: "Tech-Zen FPV club landing page for 木木FPV俱乐部"
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
