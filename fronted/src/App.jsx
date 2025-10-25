import { BrowserRouter,Route,Routes } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Signin from "./pages/Signin"
import Signup from "./pages/Signup"
import Dashboard from "./pages/Dashboard"
import Project from "./pages/Project"
import Header from "./components/Header"
import Footer1 from "./components/Footer1"
function App() {
 

  return (
    <>
    <BrowserRouter>
    <Header></Header>
    <Routes>
      <Route path="/" element={<Home></Home>}></Route>
      <Route path="/about" element={<About></About>}></Route>
       <Route path="/signin" element={<Signin></Signin>}></Route>
        <Route path="/signup" element={<Signup></Signup>}></Route>
         <Route path="/dashboard" element={<Dashboard></Dashboard>}></Route>
          <Route path="/project" element={<Project></Project>}></Route>

      </Routes>
      <Footer1></Footer1>
      </BrowserRouter>
    </>
  )
}

export default App
