import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import InitialLoader from "../components/InitialLoader";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata = {
  title: "CivicFix | Community Issue Reporting System",
  description:
    "CivicFix helps citizens report community issues, track progress, and build better neighborhoods.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={jakarta.className}>
        <InitialLoader>
          {children}
        </InitialLoader>
      </body>
    </html>
  );
}
