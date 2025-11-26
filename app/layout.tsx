import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { Providers } from "@/app/providers";

const pretendard = Noto_Sans_KR({
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mobile-community.example.com"),
  title: {
    default: "Weave - Mobile Community",
    template: "%s | Weave",
  },
  description: "모바일 퍼스트 감성의 커뮤니티에서 게시글을 읽고, 쓰고, 서로 연결되어 보세요.",
  openGraph: {
    title: "Weave - Mobile Community",
    description: "모바일 퍼스트 감성의 커뮤니티에서 게시글을 읽고, 쓰고, 서로 연결되어 보세요.",
    url: "https://mobile-community.example.com",
    siteName: "Weave",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Weave 커뮤니티 미리보기",
      },
    ],
  },
  themeColor: "#ff2d55",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  minimumScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${pretendard.variable} app-shell antialiased`}>
        <Providers>
          <div className="flex min-h-screen w-full justify-center bg-[var(--color-bg)] px-0 sm:px-4">{children}</div>
        </Providers>
      </body>
    </html>
  );
}
