import React, { useState } from "react";
import "./UGCProducts.css";

const ugcData = [
  {
    name: "Dr. Nadeeka",
    role: "Specialist",
    review:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCfC00Zq8mXh1RitLgk2AAw6oaDOIP8aBG2g&s",
    rating: 5,
  },
  {
    name: "Jane Doe",
    role: "Customer",
    review:
      "This product changed my life! High quality and amazing results.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbKG1LRerfpLRTR_uL-dyyjcBrugAPwiuGbg&s",
    rating: 4,
  },
];

const UGCProduct = () => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((index + 1) % ugcData.length);
  const prev = () =>
    setIndex((index - 1 + ugcData.length) % ugcData.length);

  return (
    <section className="ugc-section">
      <h2>UGC Product</h2>
      <div className="ugc-card">
        <img src={ugcData[index].img} alt={ugcData[index].name} />
        <div className="ugc-review">
          <div className="ugc-rating">{"⭐".repeat(ugcData[index].rating)}</div>
          <p>{ugcData[index].review}</p>
          <h4>{ugcData[index].name}</h4>
          <span>{ugcData[index].role}</span>
          <div className="ugc-nav">
            <button onClick={prev}>{"<"}</button>
            <button onClick={next}>{">"}</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UGCProduct;
