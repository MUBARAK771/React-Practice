import React from 'react';
import "../dashboard/Productbar.css";
import image from"../image/WhatsApp Image 2024-09-02 at 09.15.42_76b516bf.jpg";

const ProductSidebar = () => {
  return (
    <div className='all'> 
      <div className="top">
            <h4>Edit Product</h4>
            <p>see more</p>
      </div>
      <div class="Ptabs">
            <input type="radio" class="radio" id="tab" name="example-tab" checked></input>
            <label for="tab" class=" labels">describtions</label>
            <div class="tab-content">
                  <img src={image} alt="" style={{width: "50%"}} />
            </div>
            
            <input type="radio" class="radio" id="tabss" name="example-tab" checked></input>
            <label for="tabss" class="labels ">inventory</label>
            <div class="tab-content">
                  
            </div>
            <input type="radio" class="radio" id="tab2s" name="example-tab" checked></input>
            <label for="tab2s" class="labels ">pricing</label>
            <div class="tab-content">
                  
            </div>
      </div>
    </div>
  )
}

export default ProductSidebar