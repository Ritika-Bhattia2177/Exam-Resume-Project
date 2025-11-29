import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import LinkedIn from './pages/LinkedIn'
import GitHub from './pages/GitHub'
import Project1 from './pages/Project1'
import Project2 from './pages/Project2'
import Project3 from './pages/Project3'

export default function App() {
  return (
    <div className="min-h-screen">
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/linkedin" element={<LinkedIn />} />
          <Route path="/github" element={<GitHub />} />
          <Route path="/project1" element={<Project1 />} />
          <Route path="/project2" element={<Project2 />} />
          <Route path="/project3" element={<Project3 />} />
        </Routes>
      </main>
    </div>
  )
}
