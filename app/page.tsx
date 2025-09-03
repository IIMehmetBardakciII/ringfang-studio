import Navbar from "./components/Navbar"
import HeroSection from "./container/HeroSection"

const Home = () => {
  return (
    <div className="max-w-[1440px] h-full px-5 mx-auto relative overflow-clip ">
      <Navbar/>
      <HeroSection/>
      <div className="min-h-screen">

      </div>
    </div>
  )
}

export default Home