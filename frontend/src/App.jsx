
import { BrowserRouter, Routes, Route, Outlet} from 'react-router-dom'
import Header from './components/Header'
import './App.css'
import Footer from './components/Footer'


function App() {
 
  return (
    <>
      <Header/>
      <main className='min-h-[calc(100vh-120px)]'>
         <Outlet/>
      </main>
      <Footer/>
    </>
  )
}

export default App
