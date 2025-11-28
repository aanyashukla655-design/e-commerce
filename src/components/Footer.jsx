import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-12">
      <div className="container py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} MyStore — Demo project. No real payments.
      </div>
    </footer>
  )
}
