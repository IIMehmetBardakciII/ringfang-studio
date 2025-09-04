import Navbar from "./components/Navbar"
import About from "./container/AboutSection"
import ContactSection from "./container/ContactSection"
import Footer from "./container/Footer"
import HeroSection from "./container/HeroSection"
import ServicesSection from "./container/ServicesSection"
import Work from "./container/WorkSection"

const Home = () => {
  return (
    <div className="max-w-[1440px] h-full px-5 mx-auto relative overflow-clip ">
      <Navbar/>
      <HeroSection/>
      <About />
      <Work />
      <ServicesSection/>
      <ContactSection />
      <Footer/>
    </div>
  )
}

export default Home