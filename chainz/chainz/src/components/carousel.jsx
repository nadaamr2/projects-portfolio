import "slick-carousel/slick/slick.css";
import React from "react";
import Slider from "react-slick";
export default function Carousel(){
    var settings = {
        dots: false,
        infinite: true,
        speed: 1500,              // smoother transition duration (lower than 2000)
        cssEase: "linear",  // smoother acceleration and deceleration
        slidesToShow: 5,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 0,     // delay between slides
        arrows: false,
        pauseOnHover: false,
      };
      return (
        <Slider {...settings}>
        <div><img src="img/clients/1.png" alt="Slide 1" style={{ width: "70%", height: "auto" }} /></div>
        <div><img src="img/clients/2.png" alt="Slide 2" style={{ width: "70%", height: "auto" }} /></div>
        <div><img src="img/clients/3.png" alt="Slide 3" style={{ width: "70%", height: "auto" }} /></div>
        <div><img src="img/clients/4.png" alt="Slide 4" style={{ width: "70%", height: "auto" }} /></div>
        <div><img src="img/clients/5.png" alt="Slide 5" style={{ width: "70%", height: "auto" }} /></div>
        <div><img src="img/clients/6.png" alt="Slide 6" style={{ width: "70%", height: "auto" }} /></div>
        <div><img src="img/clients/7.png" alt="Slide 7" style={{ width: "70%", height: "auto" }} /></div>
        <div><img src="img/clients/8.png" alt="Slide 8" style={{ width: "70%", height: "auto" }} /></div>
        <div><img src="img/clients/9.png" alt="Slide 9" style={{ width: "70%", height: "auto" }} /></div>

      </Slider>
      );
    }