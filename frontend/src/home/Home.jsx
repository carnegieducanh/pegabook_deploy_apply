import FavoriteBook from "./FavoriteBook";
import PromoBanner from "./PromoBanner";
import Review from "./Review";
import Hero from "./Hero";
import BestBooks from "../components/BestBooks";
import Banner from "./Banner";
import OtherBooks from "../components/OtherBooks";

const Home = () => {
  return (
    <div>
      <Banner />
      <div data-aos="fade-up">
        <Hero />
      </div>
      <div data-aos="fade-up" data-aos-delay="50">
        <BestBooks />
      </div>
      <div data-aos="fade-up" data-aos-delay="50">
        <FavoriteBook />
      </div>
      <div data-aos="fade-up" data-aos-delay="50">
        <PromoBanner />
      </div>
      <div data-aos="fade-up" data-aos-delay="50">
        <OtherBooks />
      </div>
      <div data-aos="fade-up" data-aos-delay="50">
        <Review />
      </div>
    </div>
  );
};

export default Home;
