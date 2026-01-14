import "./Spotlight.css";

const Spotlight = () => {
  return (
    <section className="spotlight">
      <h2>Spotlight of the Month</h2>

      <div className="spotlight-row">
        <div className="spotlight-box">
          <img src="https://thumbs.dreamstime.com/b/beautiful-white-girl-red-lipstick-lips-stunning-brunette-long-black-hair-closeup-face-young-woman-healthy-clean-skin-199543608.jpg" />
          <p>Influencer of the Month</p>
          <button>Learn More</button>
        </div>

        <div className="spotlight-box">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUeAQpcgEFbIyJeJoPQiHF9zYDjsxT5CnNAg&s" />
          <p>Makeup of the Month</p>
          <button>Learn More</button>
        </div>

        <div className="spotlight-box">
          <img src="https://as1.ftcdn.net/jpg/00/91/04/16/1000_F_91041626_jJLL4DRRM9Ag3oV2Z82atuUl7HzFnUvM.jpg" />
          <p>Purchaser of the Month</p>
          <button className="dark">Apply</button>
        </div>
      </div>
    </section>
  );
};

export default Spotlight;



