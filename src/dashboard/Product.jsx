import React from "react";
import DashHeader from "./DashHeader";
import "../dashboard/product.css";
import image from "../image/AIR+MAX+DN+BG.png";
import Retrograde from "../image/Retrograde-BlackLow1.png";
import ProductSidebar from "./ProductSidebar";
import XGL from "../image/eng_pl_Adidas-Originals-Superstar-Foundation-black-AF5666-20301_1-removebg-preview.png"
import skool from "../image/482-4823872_vans-shoes-png-old-skool-vans-transparent-png-removebg-preview.png"

const Product = () => {
  return (
    <div>
      <DashHeader />
      <div className="Product">
        <ProductSidebar />
        <main>
          <div className="container">
            <h2>Products</h2>
            <div className="leftContent">
              <div className="input">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                  <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z" />
                </svg>
                <input type="text" placeholder="Search Products..." />
              </div>
              <div className="newProduct">
                <p>add new product</p>
                {/* <FaPlus /> */}
              </div>
            </div>
          </div>
          <div className="tabs">
            <input type="radio" className="radio" id="tab1" name="tab" />
            <label htmlFor="tab1" class="tab--label">
              all Products
            </label>
            <div class="tab-content">
              <div className="carditem">
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"Rp 819,000"}
                />
                <CardItem
                  image={Retrograde}
                  Text={"Compass Retrograde"}
                  paragraph={"Rp 668,000"}
                />
                <CardItem
                  image={XGL}
                  Text={"Addidas Superstar XLG"}
                  paragraph={"Rp 2,000,000"}
                />
                <CardItem
                  image={skool}
                  Text={"Vans Old Skool Shoe"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
              </div>
            </div>
            <input type="radio" className="radio" id="tab2" name="tab" />
            <label htmlFor="tab2" class="tab--label">
              most purchased
            </label>
            <div class="tab-content">
              <div className="carditem">
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"Rp 819,000"}
                />
                <CardItem
                  image={Retrograde}
                  Text={"Compass Retrograde"}
                  paragraph={"Rp 668,000"}
                />
                <CardItem
                  image={XGL}
                  Text={"Addidas Superstar XLG"}
                  paragraph={"Rp 2,000,000"}
                />
                <CardItem
                  image={skool}
                  Text={"Vans Old Skool Shoe"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
              </div>
            </div>
            <input type="radio" className="radio" id="tab3" name="tab" />
            <label htmlFor="tab3" class="tab--label">
              basketball
            </label>
            <div class="tab-content">
              <div className="carditem">
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"Rp 819,000"}
                />
                <CardItem
                  image={Retrograde}
                  Text={"Compass Retrograde"}
                  paragraph={"Rp 668,000"}
                />
                <CardItem
                  image={XGL}
                  Text={"Addidas Superstar XLG"}
                  paragraph={"Rp 2,000,000"}
                />
                <CardItem
                  image={skool}
                  Text={"Vans Old Skool Shoe"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
              </div>
            </div>
            <input type="radio" className="radio" id="tab4" name="tab" />
            <label htmlFor="tab4" class="tab--label">
              running
            </label>
            <div class="tab-content">
              <div className="carditem">
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"Rp 819,000"}
                />
                <CardItem
                  image={Retrograde}
                  Text={"Compass Retrograde"}
                  paragraph={"Rp 668,000"}
                />
                <CardItem
                  image={XGL}
                  Text={"Addidas Superstar XLG"}
                  paragraph={"Rp 2,000,000"}
                />
                <CardItem
                  image={skool}
                  Text={"Vans Old Skool Shoe"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
              </div>
            </div>
            <input type="radio" className="radio" id="tab5" name="tab" />
            <label htmlFor="tab5" class="tab--label">
              skateboard
            </label>
            <div class="tab-content">
              <div className="carditem">
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"Rp 819,000"}
                />
                <CardItem
                  image={Retrograde}
                  Text={"Compass Retrograde"}
                  paragraph={"Rp 668,000"}
                />
                <CardItem
                  image={XGL}
                  Text={"Addidas Superstar XLG"}
                  paragraph={"Rp 2,000,000"}
                />
                <CardItem
                  image={skool}
                  Text={"Vans Old Skool Shoe"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
              </div>
            </div>
            <input type="radio" className="radio" id="tab6" name="tab" />
            <label htmlFor="tab6" class="tab--label">
              football
            </label>
            <div class="tab-content">
              <div className="carditem">
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"Rp 819,000"}
                />
                <CardItem
                  image={Retrograde}
                  Text={"Compass Retrograde"}
                  paragraph={"Rp 668,000"}
                />
                <CardItem
                  image={XGL}
                  Text={"Addidas Superstar XLG"}
                  paragraph={"Rp 2,000,000"}
                />
                <CardItem
                  image={skool}
                  Text={"Vans Old Skool Shoe"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
              </div>
            </div>
            <input type="radio" className="radio" id="tab7" name="tab" />
            <label htmlFor="tab7" class="tab--label">
              fun sneakers
            </label>
            <div class="tab-content">
              <div className="carditem">
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"Rp 819,000"}
                />
                <CardItem
                  image={Retrograde}
                  Text={"Compass Retrograde"}
                  paragraph={"Rp 668,000"}
                />
                <CardItem
                  image={XGL}
                  Text={"Addidas Superstar XLG"}
                  paragraph={"Rp 2,000,000"}
                />
                <CardItem
                  image={skool}
                  Text={"Vans Old Skool Shoe"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
                <CardItem
                  image={image}
                  Text={"Nike Downshifter"}
                  paragraph={"$819"}
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Product;
const CardItem = ({ image, Text, paragraph }) => {
  return (
    <div className="cardContainer">
      <img src={image} alt="" className="image" />
      <h5>{Text}</h5>
      <p>{paragraph}</p>
    </div>
  );
};
 
