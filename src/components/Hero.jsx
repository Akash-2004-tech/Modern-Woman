import "./Hero.css";


const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-left">
        <input type="text" placeholder="Search Product..." />

        <h1>Where Every Shade<br />Tells a Story.</h1>

        <p>
          Each shade is designed to celebrate confidence and beauty,
          crafted for every skin tone.
        </p>

        <button>Shop More</button>
      </div>

      <div className="hero-right">
        <img
          src="https://static.vecteezy.com/system/resources/thumbnails/026/704/479/small/red-lipstick-on-dark-background-generative-ai-photo.jpg"
          alt="lipstick"
        />
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5sdaZEpnwbaUYh8xbhc2wW8SyGMec1cUauw&s"
          alt="lipstick"
        />
        <img
          src="https://images.unsplash.com/photo-1626895872564-b691b6877b83?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGlwc3RpY2t8ZW58MHx8MHx8fDA%3D"
          alt="lipstick"
        />
      </div>
    </section>
  );
};

export default Hero;


