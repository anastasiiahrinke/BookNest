import React from "react";
import Calendar from "../components/Calendar";

const Home = () => {
  return (
    <>
      <div className="flex justify-between items-start p-15 mx-15">
        {/* Ліва частина */}
        <div className="max-w-xl">
          <h1 className="font-secondary text-5xl mb-6">
            Welcome to BookNest
          </h1>
          <p className="font-primary text-lg mb-6">
            Explore your personal library, add new books, and discover detailed
            information about your favorite reads.
          </p>
        </div>

        {/* Права частина */}
        <div className="mb-10 mr-60 mt-20">
          <Calendar />
        </div>
      </div>
    </>
  );
};

export default Home;
