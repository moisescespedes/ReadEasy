import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router'; 
import Home from './pages/home';

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
