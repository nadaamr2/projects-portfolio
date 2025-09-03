import About from "./about";
import Home from "./home";
import Services from "./services";

export default function HomePage(){
  return (
    <div>
      <Home />
      <Services />
      <About />
    </div>
  )
}