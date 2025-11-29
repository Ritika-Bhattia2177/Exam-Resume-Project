import React from 'react'
import { Link } from 'react-router-dom'

export default function LinkedIn() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-2xl bg-white shadow rounded p-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-4">LinkedIn</h1>
        <p className="text-gray-600 mb-6">This is an in-app page representing the LinkedIn profile link.</p>
        <div className="flex gap-3">
          <a className="px-4 py-2 bg-indigo-600 text-white rounded" href="https://www.linkedin.com" target="_blank" rel="noreferrer">Open LinkedIn</a>
          <Link to="/" className="px-4 py-2 border rounded text-gray-700">Back to Resume</Link>
        </div>
      </div>
    </div>
  )
}
