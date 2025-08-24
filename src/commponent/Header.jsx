import Logo from "../../public/images/Logo.svg"
const Header = () => {
    return (
             <>
            <div className="container align-items-center" id="header">
                <div className="row py-5 ">
                    <div className="col-10">
                        <ul className="navication">
                            <li><a href=""><img src={Logo} /></a></li>
                            <li><a href="">GAMES</a></li>
                            <li>
                                <a class="dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    HOW IT WORK
                                    <div class="dropdown">
                                        <ul class="dropdown-menu menu-itmes-bg">
                                            <li><a class="dropdown-item menu-itmes-bg" href="#">STEP-BY-STEP</a></li>
                                            <li><a class="dropdown-item menu-itmes-bg" href="#">TECHNOLOGY</a></li>
                                        </ul>
                                    </div>
                                </a>
                            </li>
                            <li> <a href="">PRICING <button className="bg-grn">50%OFF</button></a></li>
                            <li><a href="">DOWNLOD</a></li>
                            <li> <a href="">AFFILIATES</a></li>
                            <li> <a href="">HELP CENTER</a></li>
                            <li> <a href="">BLOG</a></li>

                        </ul>
                    </div>

                    <div className="col-2 ">

                        <button className="border-0 text-hover ">LOGIN</button>
                        <button className="ms-3 upr-sign-up-btn btn-hover">GET EXITLAG</button>


                    </div>
                </div>
            </div>


        </>
    )
}
export default Header;