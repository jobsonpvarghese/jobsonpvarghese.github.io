import "./globals.css"
import { Fraunces, Raleway } from "next/font/google"
import MouseTrail from "./components/MouseTrail.js"
import ScrollObserver from "./components/ScrollObserver.js"

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap"
})

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  display: "swap"
})

export const metadata = {
  title: "Jobson Portfolio",
  description: "Portfolio Website"
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${raleway.variable}`} suppressHydrationWarning>
      <head>
        {/* apply saved theme before paint to avoid a flash; light is the default */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`
          }}
        />
      </head>
      <body className="bg-page text-gray-900">
        <ScrollObserver />
        {children}
      </body>
    </html>
  )
}
