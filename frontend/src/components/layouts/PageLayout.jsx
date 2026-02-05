import { Outlet } from "react-router-dom"
import Footer from "../common/Footer/Footer"
import Navbar from "../common/Navigation/Navbar"

const PageLayout = () => {
  return (
    <div className="page-container">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default PageLayout
