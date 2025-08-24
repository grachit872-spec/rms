import Header from "../commponent/Header";
import { Outlet } from "react-router-dom";
import Footer from "../commponent/Footer";

const Applayout = () => {
    return (
        <>
                <Header />
              <div className="container-fluid">
                        <Outlet />

              </div>
              <Footer/>
                       


        </>
    )
}
export default Applayout;