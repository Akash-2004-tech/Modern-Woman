import "./Deals.css";

const Deals = () => {
  return (
    <>
      {/* DISCOUNT BANNER */}
      <section className="discount">
        <div className="discount-left">
          <h1>
            50% <br /> DISCOUNT
          </h1>

          <div className="lipsticks">
            <img
              src="https://i.pinimg.com/474x/2b/3d/99/2b3d99f1a17da962d9b121ebacdc3bd3.jpg"
              alt="lipstick"
            />
            <img
              src="https://images.unsplash.com/photo-1626895872564-b691b6877b83?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGlwc3RpY2t8ZW58MHx8MHx8fDA%3D"
              alt="lipstick"
            />
          </div>
        </div>

        <div className="discount-right">
          <p className="hurry">Hurry</p>
          <p className="sale">SUMMER SALE START SOON</p>

          <div className="timer">
            <div>
              <span>20</span>
              <small>Hour</small>
            </div>
            <div>
              <span>14</span>
              <small>Minutes</small>
            </div>
            <div>
              <span>00</span>
              <small>Sec</small>
            </div>
          </div>

          <button>Shop More</button>
        </div>
      </section>

      {/* LUXE LIPS */}
      <section className="luxe">
        <p className="small-title">BEST DEALS</p>
        <h2>Luxe Lips Collection</h2>

        <div className="products">
          <div className="product-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSOFmEZnPh6xC8zLRo24rW7MNpQrinIfgwMQ&s" />
          </div>

          <div className="product-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8eEJKPjoEZJIvkXhu1-d2AofG_4yID7Sa1zgOQbXZ1A&s" />
          </div>
          <div className="product-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUeAQpcgEFbIyJeJoPQiHF9zYDjsxT5CnNAg&s" />
          </div>
          <div className="product-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDRCkbewVZktd4zvsf7tZdHFlQ9mySAPdfIw&s" />
          </div>
         

          <div className="product-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTpRBTpIW6CYKEmtb4CeYfTTkRPhQwZaIgbQ&s" />
          </div>

          <div className="product-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3mgh4QVYeHPthUxYVu-QZ5a_S_ep_myvScg&s" />
          </div>
        </div>

        <button className="view-all">VIEW ALL</button>
      </section>
    </>
  );
};

export default Deals;
