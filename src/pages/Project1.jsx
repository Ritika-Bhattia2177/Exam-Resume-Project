import React from 'react'
import { Link } from 'react-router-dom'

export default function Project1() {
  return (
    <div className="min-h-screen bg-light-bg flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Countries Data Explorer (Web App)</h1>
        <p className="text-gray-600 mb-6">
          A web application that allows users to explore detailed information about countries around the world.
        </p>
        
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Key Features:</h2>
          <ul className="list-disc ml-6 text-gray-700 space-y-2">
            <li>Displays detailed country information such as population, capital, area, and other data.</li>
            <li>Includes charts and graphs for visualizing population and area.</li>
            <li>Includes sorting functionality for sorting by country name and capital name.</li>
            <li>Fetches real-time data and presents it in a clean UI.</li>
          </ul>
        </div>

        <div className="flex items-center justify-between mt-8">
          <a 
            className="inline-block text-indigo-600 hover:text-indigo-700 font-semibold" 
            href="https://countries-iota-eosin.vercel.app/" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            View Live Demo
          </a>
          <Link to="/" className="px-6 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            Back to Resume
          </Link>
        </div>
      </div>
    </div>
  )
}
