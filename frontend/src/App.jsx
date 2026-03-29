import React from 'react'
import {Route,Routes} from 'react-router-dom'
import HomePage from './pages/HomePage'
import CreatePage from './pages/CreatePage'
import Detail from './pages/Detail'
import toast from 'react-hot-toast'

const App = () => {
return (
<div className="relative min-h-screen w-full">
  
  <div className="fixed inset-0 -z-10 bg-[radial-gradient(125%_125%_at_50%_10%,#000_60%,#00FF9D40_100%)]" />

  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/create" element={<CreatePage />} />
    <Route path="/note/:id" element={<Detail />} />
  </Routes>

</div>
)
}

export default App
