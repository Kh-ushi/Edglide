import { Space_Mono, Playfair_Display } from 'next/font/google'
import './globals.css'

const spaceMono = Space_Mono({ 
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-space-mono'
})

const playfair = Playfair_Display({ 
  weight: ['700', '900'],
  subsets: ['latin'],
  variable: '--font-playfair'
})

export const metadata = {
  title: 'EdGlide | Elite MBA Consulting',
  description: 'Your 750 GMAT Will Not Save You.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceMono.variable} ${playfair.variable}`}>
      <head>
        <script src="https://assets.calendly.com/assets/external/widget.js" type="text/javascript" async></script>
      </head>
      <body>{children}</body>
    </html>
  )
}