import React from "react";
import Chicken from "./image/chicken";
import Panner from "./image/panner";
import Tikkamasala from "./image/Tikkamasala";
import Mashroom from "./image/Mushroom";
import Cheese from "./image/cheese";

function Shop() {
  return (
    <div className=" min-h-screen w-full bg-gray-950 py-10">
      <div className="flex justify-center mb-10">
        <h2 className=" text-2xl md:text-5xl font-bold text-white ">Featured Product</h2>
      </div>

      <div className="overflow-x-auto scroll-smooth py-6">
  <div className="flex space-x-6 px-4">
    <Chicken />
    <Panner />
    <Tikkamasala />
    <Mashroom />
    <Cheese />
    <Panner />
  </div>
</div>
</div>
  );
}

export default Shop;
