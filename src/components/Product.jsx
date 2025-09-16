import React from "react";
import "./App.css";
import image from "../image/penne chicken.png";
import secondImage from "../image/tagilatte.png";
import lastimage from "../image/trio cheese.png";
function Product() {
  return (
    <>
      <div className="container">
        <div className="FirstItem">
          <CardItem
            image={image}
            SecondText={
              "A mighty meaty double helping of all the reasons you love our burger."
            }
          />
        </div>
        <div className="FirstItem">
          <CardItem
            image={secondImage}
            SecondText={
              "A mighty meaty double helping of all the reasons you love our burger."
            }
          />
        </div>
        <div className="FirstItem">
          <CardItem
            image={lastimage}
            SecondText={
              "Mouth watering pepperoni, cabanossi, mushroom, capsicum, black olives and stretchy mozzarella."
            }
          />
        </div>
      </div>
    </>
  );
}
export default Product;
const CardItem = ({ image, Text, SecondText }) => {
  return (
    <>
      <img src={image} alt="" />
      <p>{SecondText}</p>
    </>
  );
};
