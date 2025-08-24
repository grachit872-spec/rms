import React from 'react'
import exitlog from "../../public/images/exitlog.svg"
const Footer = () => {
  return (
    <div>
        
        <div className="footer-content">
            <div className="container">
   <div className="row">
        <div className="col">
            <h3>Support</h3>
            <p className="text-gry fw-semibold">Our friendly team is here to help.</p>
          <p> <a href="" className="footer-cta">Get Support</a><svg width="21" height="20" viewBox="0 0 21 20" className="ms-3" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.5 15V15.01M10.5 11.5C10.4816 11.1754 10.5692 10.8535 10.7495 10.583C10.9299 10.3125 11.1933 10.1078 11.5 9.99998C11.8759 9.85624 12.2132 9.62722 12.4856 9.33094C12.7579 9.03465 12.9577 8.6792 13.0693 8.29257C13.1809 7.90594 13.2013 7.49868 13.1287 7.10285C13.0562 6.70702 12.8928 6.33343 12.6513 6.0115C12.4099 5.68956 12.097 5.42807 11.7373 5.2476C11.3776 5.06713 10.9809 4.97262 10.5785 4.97151C10.1761 4.97039 9.77892 5.0627 9.41824 5.24117C9.05756 5.41964 8.74323 5.67939 8.5 5.99998M19.5 10C19.5 14.9706 15.4706 19 10.5 19C5.52944 19 1.5 14.9706 1.5 10C1.5 5.02944 5.52944 1 10.5 1C15.4706 1 19.5 5.02944 19.5 10Z" stroke="#F5F5F6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                    </svg></p>
        </div>
        <div className="col">
            <h3>For business</h3>
            <p className="text-gry fw-semibold">Questions about B2B? Get in touch!.</p>
          <p> <a href="" className="footer-cta">Contect Us</a><svg width="21" height="20" viewBox="0 0 21 20"  className="ms-3" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1.5 19H19.5M7.5 6H8.5M7.5 10H8.5M7.5 14H8.5M12.5 6H13.5M12.5 10H13.5M12.5 14H13.5M3.5 19V3C3.5 2.46957 3.71071 1.96086 4.08579 1.58579C4.46086 1.21071 4.96957 1 5.5 1H15.5C16.0304 1 16.5391 1.21071 16.9142 1.58579C17.2893 1.96086 17.5 2.46957 17.5 3V19" stroke="#E0E1E2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                    </svg></p>
        </div>
        <div className="col">
            <h3>Discord</h3>
            <p className="text-gry fw-semibold">Be part of our community on Discord.</p>

          <p> <a href="" className="footer-cta">Join now!</a><svg width="21" height="18" viewBox="0 0 21 18"  className="ms-3" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.50012 4.5C9.00012 3.5 11.0001 3.5 14.5001 4.5M5.00012 13.5C8.50012 14.5 11.5001 14.5 15.0001 13.5M13.5001 14C13.5001 15 15.0001 17 15.5001 17C17.0001 17 18.3331 15.333 19.0001 14C19.6671 12.333 19.5001 8.167 17.5001 2.5C16.0431 1.485 14.5001 1.16 13.0001 1L12.0001 3.5M6.50011 14C6.50011 15 5.14411 17 4.66811 17C3.23911 17 1.97011 15.333 1.33511 14C0.700111 12.333 0.859111 8.167 2.76311 2.5C4.15111 1.485 5.54511 1.16 7.00011 1L8.00011 3.5M8.00012 9C8.00012 9.55228 7.55241 10 7.00012 10C6.44784 10 6.00012 9.55228 6.00012 9C6.00012 8.44771 6.44784 8 7.00012 8C7.55241 8 8.00012 8.44771 8.00012 9ZM14.0001 9C14.0001 9.55228 13.5524 10 13.0001 10C12.4478 10 12.0001 9.55228 12.0001 9C12.0001 8.44771 12.4478 8 13.0001 8C13.5524 8 14.0001 8.44771 14.0001 9Z" stroke="#E0E1E2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                    </svg></p>
        </div>
       
      </div>
            </div>  
        </div>

        <div className="footer-content2">
            <div className="container">
                <div className="row">
                  <div className="col">
               <a href=""><img src={exitlog} alt="" /></a> 
                  </div>
                  <div className="col d-flex align-items-center gap-3">
                  <h5>ABOUT</h5>
                 <ul className="list-unstyled">
                  <a href=""><li className="menu-item">How it works</li></a> 
                    <a href=""><li className="menu-item">Technology</li></a>
                 <a href=""><li className="menu-item">Work with us</li></a>
                    <a href=""><li className="menu-item">Games</li></a>
                    <a href=""><li className="menu-item">Blog</li></a>
                </ul>
                  </div>
                  <div className="col d-flex align-items-center gap-3">
                    <h5>EXITLAG</h5>
                 <ul className="list-unstyled">
                  <a href=""><li className="menu-item">Free Trial</li></a> 
                    <a href=""><li className="menu-item">Pricing</li></a>
                   <a href=""><li className="menu-item">My Account</li></a>
                    <a href=""><li className="menu-item">Mobile</li></a>
                    <a href=""><li className="menu-item">Affiliates</li></a>
                </ul>
                  </div>
                  <div className="col d-flex align-items-center gap-3">
                    <h5>HELP</h5>
                 <ul className="list-unstyled">
                  <a href=""><li className="menu-item">How can we help you?</li></a> 
                    <a href=""><li className="menu-item">Discord</li></a>
                   <a href=""><li className="menu-item">Privacy Policy</li></a>
                    <a href=""><li className="menu-item">Terms Of Service</li></a>
                </ul>
                  </div>
                </div>
               
            </div>
        </div>

        
   
    </div>
  )
}

export default Footer;
