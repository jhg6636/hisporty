import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Hisporty - KBO 경기 리뷰",
  description: "KBO 야구 경기를 평가하고 리뷰하는 플랫폼",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          {/* Navigation */}
          <nav className="border-b border-[--color-border] bg-[--color-card]">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold text-[--color-primary]">
                  ⚾ Hisporty
                </Link>
                <div className="flex gap-4">
                  <Link
                    href="/login"
                    className="text-sm text-[--color-muted-foreground] hover:text-[--color-foreground] transition"
                  >
                    로그인
                  </Link>
                  <Link
                    href="/signup"
                    className="text-sm bg-[--color-primary] text-[--color-primary-foreground] px-4 py-2 rounded-md hover:bg-[--color-primary]/90 transition"
                  >
                    회원가입
                  </Link>
                </div>
              </div>
            </div>
          </nav>

          {/* Main Content */}
          <main className="flex-1">
            {children}
          </main>

          {/* Footer */}
          <footer className="border-t border-[--color-border] bg-[--color-muted] mt-auto">
            <div className="container mx-auto px-4 py-6">
              <p className="text-center text-sm text-[--color-muted-foreground]">
                © 2024 Hisporty. KBO 경기 리뷰 플랫폼
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
