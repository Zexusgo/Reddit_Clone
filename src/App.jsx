import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Home from './pages/home'
import Login from './pages/login'
import RegisterPage from './pages/account_creation'

function App() {

  return (
    <Router>
      <Routes>
        <Route path = "/" element = {<Login/>}/>
        <Route path = "/home" element = {<Home/>}/>
        <Route path="/createacc" element = {<RegisterPage/>}/>
      </Routes>
    </Router>
  )
}

export default App
