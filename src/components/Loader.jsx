import React from 'react'

export default function Loader() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-accent"></div>
    </div>
  )
}
