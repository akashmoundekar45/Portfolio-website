import Footer from "./componant/Footer"
import Navbar from "./componant/Navbar"
import {Outlet} from "react-router-dom"
const Layout = () => {
  return (
    <>
    <Navbar/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default Layout