import aboutImg from "../images/about.jpeg";
import Title from "./Title";

const About = () => {
  return (
    <section className="section" id="about">
      <Title title="about" subTitle="us" />

      <div className="section-center about-center">
        <div className="about-img">
          <img src={aboutImg} className="about-photo" alt="awesome beach" />
        </div>
        <article className="about-info">
          <h3>explore the difference</h3>
          <p>
            At Backroads, we believe travel should be more than sightseeing. Our
            expert guides take you off the beaten path to experience the true
            culture, cuisine, and landscapes of every destination.
          </p>
          <p>
            With over a decade of experience crafting immersive journeys across
            Asia, we handle every detail so you can focus on what matters most —
            creating memories that last a lifetime.
          </p>
          <a href="#tours" className="btn">
            our tours
          </a>
        </article>
      </div>
    </section>
  );
};

export default About;
