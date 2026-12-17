import BestSeller from "../components/BestSeller";
import Brand from "../components/Brand";
import Category from "../components/Category";
import DealsToday from "../components/DealsToday";
import HeroSection from "../components/HeroSection";
import MostViews from "../components/MostViews";
import Gift from "../components/Gift";


function Home() {
    return (
        <>
        
            <HeroSection/>
            <Category/>
            <DealsToday/>
            <Gift/>
            <BestSeller/>
            <MostViews/>
            <Brand/>
           
        </>
    );
}

export default Home;
