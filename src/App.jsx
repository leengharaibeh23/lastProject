import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import Header from './pages/Header'
import Pricing from './pages/Pricing'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Support from './pages/Support'
import Enterprise from './pages/Enterprise'
import Features from './pages/Features'
function App() {

  return (
    <>
    <Router>
      <Header/>
      <Routes>
        <Route index element={<Pricing/>}/>
        <Route path='support' element={<Support/>}/>
        <Route path='enterprise' element={<Enterprise/>}/>
        <Route path='features' element={<Features/>}/>
      </Routes>
    </Router>
    </>
  )
}

export default App

