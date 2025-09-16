import React from "react";
import svg from "..//logo.svg"

const Index = () => {
  const cardItems = ["apple", "egg", "fish"];
  const messages = [
    { heading: "Hello", para: "welcome" },
    { heading: "Hello2", para: "welcome2" },
    { heading: "Hello3", para: "welcome3" },
  ];
  return (
    <div>
      <div className="card">
        {/* {cardItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))} */}
        {messages.map((mass, index) => (
          <div className="cart-item" key={index}>
            <h2>{mass.heading}</h2>
            <p style={{}}>{mass.para}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Index;
