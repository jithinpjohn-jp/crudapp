
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Home'


import TransactionPage from './TransactionPage'

import NavBar from './NavBar'


function App() {
  

  return (
    <>
   
    <NavBar/>
    <Routes>
      <Route path='/' element={<Home/>} />
      
      <Route path='/transactions' element={<TransactionPage/>}/>
    </Routes>
     
    </>
  )
}

export default App
