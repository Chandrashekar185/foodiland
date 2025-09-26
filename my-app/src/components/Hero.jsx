import "./Hero.css";
import foodimage from '../assets/foodimage.jpg';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="hero-content">
                <h1>Welcome to Foodieland</h1>
                <p>Discover mouthwatering recipes and culinary adventures that will tantalize your taste buds.</p>
                <button className="cta-button">Explore Recipes</button>
            </div>
            <div className="hero-image">
                <img src={foodimage} alt="Featured Food" />
            </div>
        </section>
    );
};

export default Hero;
