import "./globals.css";
import Footer from "../components/Footer"
import Header from "../components/Header"

export default function layout({ children }) {
  return (
    <html lang="en">
        <body>
            <Header />
            <main>{children}</main>
            <Footer />
        </body>
    </html>
  )
}
