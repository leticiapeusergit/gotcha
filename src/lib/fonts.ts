import localFont from "next/font/local";

export const almarai = localFont({
  src: [
    {
      path: "../../fonts/almarai/Almarai-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../fonts/almarai/Almarai-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../fonts/almarai/Almarai-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../fonts/almarai/Almarai-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-almarai",
  display: "swap",
  fallback: ["Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
});

export const clashDisplay = localFont({
  src: [
    {
      path: "../../fonts/clash/WEB/fonts/ClashDisplay-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../fonts/clash/WEB/fonts/ClashDisplay-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../fonts/clash/WEB/fonts/ClashDisplay-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../fonts/clash/WEB/fonts/ClashDisplay-Semibold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../fonts/clash/WEB/fonts/ClashDisplay-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-clash",
  display: "swap",
  fallback: ["Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
});
