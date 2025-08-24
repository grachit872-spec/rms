import Featureslist from "../Data/Featureslist.json";
import Starsicon from "../../public/images/Starsicon.png"
import imgcol from "../../public/images/imgcol.webp"
import Playcard from "../Data/Playcard.json";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Creater from "../Data/Creater.json";
import software from "../../public/images/software.png"


const Home = () => {
    var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    centerPadding:"60px",
        className: "center",  
    centerMode: true,

    slidesToShow: 6,
    slidesToScroll: 2,
    initialSlide: 0,
    autoplay: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 5,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 1,
          
        }
      },
      {
        breakpoint: 480,
    
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerPadding : "70px",
        
        }
      }
    ]
  };
    var slickslider = {
    dots: true,
    infinite: true,
    speed: 500,
    centerPadding:"60px",
        className: "center",
    centerMode: true,

    slidesToShow: 4,
    slidesToScroll: 2,
    initialSlide: 0,
    autoplay: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 5,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 1,
          
        }
      },
      {
        breakpoint: 480,
    
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerPadding : "70px",
        
        }
      }
    ]
  };
    return (
        
        <>
            <div className="container">
                <div className="row">
                        <div className="col">
                            <button className="bg-btn-grn"><img className="bg-transparent pe-2" src={Starsicon} />STEP INTO THE FUTURE WITH THE NEW EXITLAG </button>
                            <h1 className="main-heading">ExitLag: Reduce Game Freezing</h1>
                            <p className="fw-semibold text-gry">How to boost game performance? Join the ExitLag B-Day! Slash lag with maximum speed and connection stability.</p>
                            <h2>GET NOW <span className="promo-ads">6 MONTHS FREE </span> ON ANNUAL PLAN</h2>
                            <p>*See terms and conditions.</p>
                            <button className="low-sign-up-btn btn-hover">GET IT NOW </button>
                            <div className="d-flex align-items-center gap-4 mt-4  ">
                                <div className="textsection"><h4 > Multipath<sup> <i class="fa-regular fa-registered small "></i></sup>
                                    <br /> Technology
                                </h4></div>
                                <div className="textsection">
                                    <h4>30M<i class="fa-solid fa-plus fs-6 "></i></h4>
                                    <p>USERS TRUST
                                        <br />all time</p>
                                </div>
                                <div className="textsection">
                                    <h4>18M<i class="fa-solid fa-plus fs-6"></i></h4>
                                    <p>OPTIMIZATION
                                        <br />PER WEEK</p>
                                </div>
                            </div>  
                        </div>
                        <div className="col text-end">
                            <img src={imgcol} />
                        </div>
                    </div>
                    </div>
                    <div className="container-fluid bg-red text-center py-4 mt-5 ">
               <h4><a href="">PLAY 1 YEAR LAG-FREE FOR HALF THE PRICE*</a> </h4>
               <a className="small" href="">*Check trems.</a>
                    </div>

                 

                   <div className="container">
                    <div className="text-center mt-5">
                        <h1 className="text-case">FEATURES</h1>
                        <h1>One software <br />
                            to rule them all</h1>
                    </div>                         
 
                 <div className="row">
                    <div className="col-6">
                 <video src="https://www.exitlag.com/templates/exit-lag/img/promotion/ExlV5/Exitlag_V5_ON.webm" controls class="object-fit-contain w-100" autoplay></video>
                
                    </div>
                    <div className="col-6">
                  <video src="https://www.exitlag.com/templates/exit-lag/img/promotion/ExlV5/Exitlag_V5_OFF.webm" controls class="object-fit-contain w-100" autoplay></video>
                
                    </div>
                 </div>
                



                    <div className="row mt-5">
                        {Featureslist && Featureslist.labeled.map((content, index) => {
                            return (

                                <div className="col" key={index}>

                                    <div className="d-flex">
                                        <div className="icon"><img src={"public/images/" + content.image} alt="Dynamic Image" /></div>
                                        <h4>{content.tittle}</h4>
                                    </div>
                                    <p className="text-gry">{ content.content}</p>
                                </div>

                            );
                        })}
                    </div>

                    </div>

<div className="container-fluid bg-slider-section mt-5 ">

    <div className="slider-container">
      <Slider {...settings}>
          {Playcard && Playcard.event.map((content, index) => (
        <div className="imagebox">
          <div className="card-hover">
            <span className="icon-hover"><i class="fa-solid fa-face-smile"></i></span>
            </div>
         <div className="imagepart">
           <img  src={"public/images/"+ content.image}alt="Dynamic Image" className="rounded-2"/>
          </div>
         <p>{content.tittle}</p>
         <button className="card-bg-gry">{content.btn}</button>
                           
        </div>

          ))}   
      
      </Slider>
    </div>
                       <div className="d-flex justify-content-space-between mt-5 justify-content-center">
                     <h1>New games and apps added every day!</h1>
                    <button className=" upr-sign-up-btn btn-hover px-5 ms-5">CHECK ALL GAMES!</button>

                       </div>
</div>
{/* 
        <div className="slider-container mt-5">
      <Slider {...slickslider}>
{Creater && Creater.characters.map((content,index) =>
  (
   <div className=" mb-4" key={index} >
    <div className="card bg-card mx-3" >
    <img className="img-size" src={"public/images/" + content.image} alt="Dynamic Image" />
      <div className="card-body">
    <h5>{content.heading}</h5>
    <p className="card-tittle-clr">{content.tittle}</p>
    <p>{content.content}</p>
            <ul className="list-inline mt-3">
            {content.social_link.map((social, index) => (
              <li className="list-inline-item mx-1 card-icon" key={index}>
                <i className={social.link} title={social.icon}></i>
              </li>
            ))}
          </ul>
    </div>  
      </div>
    </div>
) 
)}
</Slider>
</div> */}





<div className="text-center mt-5">

  <h1>Our Ambassadors</h1>
<p className="text-gry">Discover who are the standout players representing our brand.
  <br/>
Get to know their stories, achievements and follow their journeys on social media.</p>
  </div>
<div className="slider-container">
      <Slider {...slickslider}>
  {Creater && Creater.characters.map((content, index) => (
    <div className="   mt-5" key={index}>
      <div className="card bg-card mx-2">
          <img
            src={"/images/" + content.image} // "public" folder is not required in path
            alt={content.heading}
            className="kite mb-3"
          />
        <div className="card-body">
          <h5>{content.heading}</h5>
          <span className="card-tittle-clr">{content.tittle}</span>
          <p>{content.content}</p>

          {/* Social Media Icons */}
          <div className="d-flex gap-3 mt-3">
            {content.social_link.map((social, idx) => (
             <div className="card-icon"> <i className={social.link} key={idx} title={social.icon}></i></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  ))}
      </Slider>
    </div>






<div className="container-fluid software-bg mt-5">
  <div className="container">
  <div className="text-center">
<h2 className="text-case">Easy to use. Easy to master.</h2>
<h1>Customize your <br/>
gaming experience
</h1>
  </div>
  <div className="row mt-5 ">
    <div className="col">
      <img src={software} alt="" />
    </div>
    <div className="col">
<p className="text-gry fw-bolder">Perfect for every gamer: set it to automatic and let us optimize your settings, or tweak and fine-tune to maximize performance as your skills demand.</p>
    <h5>The power is in your hands!
</h5>
<div className="d-flex mt-5">
<span className="check"><i class="fa-solid fa-check" ></i></span>
<span className="text-gry ms-3">Automatically optimizes your connection0</span>
</div>

<div className="d-flex mt-3">
<span className="check"><i class="fa-solid fa-check" ></i></span>
<span className="text-gry ms-3">Custom settings for hardcore gamers</span>
</div>

<div className="d-flex mt-3">
<span className="check"><i class="fa-solid fa-check" ></i></span>
<span className="text-gry ms-3">Desktop Account also works for ExitLag Mobile</span>
</div>

<div className="d-flex mt-3">
<span className="check"><i class="fa-solid fa-check" ></i></span>
<span className="text-gry ms-3">Support team ready to help you</span>
</div>

<button className="mt-4  upr-sign-up-btn btn-hover">STEP-BY-STEP <i class="fa-solid fa-arrow-right"></i> </button>
<button className="watch-btn">WATCH THE VIDEO</button>

    </div>
  </div>
</div>
</div>

<div className="container-fluid bg-clr-section">
  <div className="container">
  <h1>Take your connection
    <br/>
to the next level!</h1>
<button className="action">JOIN NOW!</button>

  </div>
</div>

 






        </>

    )
}

export default Home;        