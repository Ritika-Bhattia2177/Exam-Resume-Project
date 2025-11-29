import React from 'react'
import { Link } from 'react-router-dom'

export default function Project2() {
  return (
    <div className="min-h-screen bg-light-bg flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Quiz Web Application</h1>
        <p className="text-gray-600 mb-6">
          A dynamic quiz application built with the MERN stack (MongoDB, Express.js, React, Node.js) that allows users to test their knowledge across various topics. The app features a user-friendly interface and robust backend functionality.
        </p>
        
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Key Features:</h2>
          <ul className="list-disc ml-6 text-gray-700 space-y-2">
            <li><span className="font-semibold">Interactive Quiz Experience:</span> Users can select quizzes, answer questions, and receive real-time feedback on their performance.</li>
            <li><span className="font-semibold">Dynamic Content:</span> Questions and quiz categories are fetched from the backend, allowing for easy updates and expansion.</li>
            <li><span className="font-semibold">User Authentication:</span> Secure sign-up and login functionality to track user progress and scores.</li>
          </ul>
        </div>

        <div className="flex items-center justify-between mt-8">
          <a 
            className="inline-block text-indigo-600 hover:text-indigo-700 font-semibold" 
            href="https://exams-quiz-project.vercel.app/" 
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
