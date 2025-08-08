import { Outlet } from "react-router-dom";
import Header from "../Partials/Header"
import Footer from "../Partials/Footer"
function Layout(){
    return (
        <>
            <Header></Header>
            {/* bọc outlet trong div vì outlet không nhận style  */}
            <div style={{minHeight: "70vh"}}>
            <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </>
    )
}
export default Layout;