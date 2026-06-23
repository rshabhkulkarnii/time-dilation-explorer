import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Starfield from './components/shared/Starfield'
import HomePage from './pages/HomePage'
import TimeDilationPage from './pages/TimeDilationPage'

function App() {
  return (
    <BrowserRouter>
      <Starfield />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/time-dilation" element={<TimeDilationPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App