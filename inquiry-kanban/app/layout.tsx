import './globals.css'

export const metadata = {
  title: 'Inquiry Kanban Board - B2B Event Management',
  description: 'ERP system for managing hotel inquiries and event planning',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        {children}
      </body>
    </html>
  )
}