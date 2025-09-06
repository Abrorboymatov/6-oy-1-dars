import Showcase from "./showcase";
import Header from "./header";
import Autosection from "./autosection";
import Aksiya from "./aksiya"
import Novinki from "./novinki";
import Tovar from "./tovar"
import Footer from "./footer"
import cart_img from "./assets/img/cat.jpg"
import { CiHeart } from "react-icons/ci";
import { Fragment } from "react";
const App = () => {
  let a = 22;
  return <div>
  <div className="w-full !p-4 md:!p-[80px]">
    <Header />
    <Autosection />
    <Aksiya />
    <Novinki/>
    <Tovar/>
    <Footer />

   
   
   
  </div>
  </div>
}
export default App;