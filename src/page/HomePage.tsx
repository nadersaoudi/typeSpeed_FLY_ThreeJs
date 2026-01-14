import React from "react";

const HomePage = () => {
  return (
    <div className="container">
      <div className="w-2/3 mx-auto h-full flex items-center gap-5 flex-col">
        <span className="lg:text-7xl text-2xl font-bold text-center text-primary ">
          Manage Your Side Projects in One Place
        </span>
        <p className="text-gray-400 text-center text-xs lg:text-lg">
          Effortlessly track and maintain all aspects of your side projects from
          tasks, messaging, finances, and more — with Project.
        </p>
      </div>
    </div>
  );
};

export default HomePage;
