
import reactLogo from './assets/react.svg'
import Navigation from './components/navigation'
import './App.css'
import Home from './components/home'
import About from './components/about'
import Services from './components/services'
import Footer from './components/footer'
import HomePage from './components/homepage'
import {BrowserRouter , Routes , Route} from "react-router-dom"
import Contact from './components/contact'
import SuccessPage from './components/successpage'

function App() {
  

  return (
    <div className="App">
      <Navigation />
      <BrowserRouter>
		  <Routes>
		    <Route path="/" element={<HomePage />}/>
		    {/* This means that when user types in / (forward slash) render the homepage element */}
		
		    <Route path="/contact" element={<Contact />}/>
        <Route path="/message" element={<SuccessPage />}/>
	  </Routes>
		</BrowserRouter>
      <Footer />
   
    </div>
  )
}

export default App
