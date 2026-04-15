import React from "react";
import heroimg from "../../../public/assets/hero_img.jpg"
import AllBook from "./AllBook";
const Homepage = () => {
  return (
    <>
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <img
          src={heroimg}
          className="max-w-sm rounded-lg shadow-2xl"
        />
        <div>
          <h1 className="text-5xl font-bold">Books to freshen up your bookshelf</h1>
          
          <button className="btn btn-primary">View The List</button>
        </div>
      </div>
    </div>
    <AllBook/>
    </>
  );
};

export default Homepage;
