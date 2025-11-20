
import './App.css'
import Banner from './components/Banner/Banner'
import Navbar from './components/Navbar/Navbar'
import Blogs from './components/Blogs/Blogs'
import Footer from './components/Footer/Footer'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function App() {
  
  return (
    <>
    <Navbar></Navbar>
    <Banner></Banner>
      <Blogs></Blogs>
      <Footer></Footer>
    
    </>
  )
}

export default App
