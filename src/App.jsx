
import Home from './pages/Home'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import './App.css'
import './Responcive.css'
import Applayout from './layout/App'; 

function App() {

  return (
    <>

      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Applayout/>}>7
 
        <Route path='/' element={<Home/>} />

        </Route>

        
      </Routes>
      </BrowserRouter>

 </>
  )

}

export default App
 