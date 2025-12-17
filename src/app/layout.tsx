import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "时光印记 - 珍藏每一个重要时刻 | 家庭纪念日管理",
  description: "时光印记是一款温馨的家庭纪念日管理应用，支持公历农历自动转换，智能提醒功能，记录家人生日、结婚纪念日、恋爱纪念日，让爱不被遗忘。",
  keywords: ["时光印记", "纪念日", "生日提醒", "家庭", "农历生日", "结婚纪念日", "倒计时", "家人生日", "纪念日管理", "生日管理"],
  authors: [{ name: "时光印记团队" }],
  creator: "时光印记",
  publisher: "时光印记",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://shiguangyinji.com",
    siteName: "时光印记",
    title: "时光印记 - 珍藏每一个重要时刻",
    description: "温馨的家庭纪念日管理应用，支持公历农历，智能提醒，让你不再错过每一个重要的日子。",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "时光印记 - 家庭纪念日管理",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "时光印记 - 珍藏每一个重要时刻",
    description: "温馨的家庭纪念日管理应用，支持公历农历，智能提醒。",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://shiguangyinji.com",
  },
  other: {
    "geo.region": "CN",
    "geo.placename": "China",
    "content-language": "zh-CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#9B8BB4" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="format-detection" content="telephone=no" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className={GeistSans.className}>{children}</body>
    </html>
  );
}
