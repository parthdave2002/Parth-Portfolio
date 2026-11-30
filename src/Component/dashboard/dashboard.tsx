import { useEffect } from "react";
import Profile from "../../../public/My_photo.jpeg";
import BlurText from "../common/blurtext";

const Dashboard = () => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <div className="relative w-screen overflow-hidden min-h-screen text-white">
      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10 lg:py-20 flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Left Column: Text Info */}
        <div className="max-w-2xl space-y-4">
          <h5 className="text-xl lg:text-lg text-gray-300 leading-tight font-nunito">
            Hello, I’m{" "}
            <span className="text-purple-400 font-medium">Parth Dave</span>.
          </h5>

          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-white leading-tight font-nunito">
            I design & build <br className="hidden sm:inline" />
            user-friendly websites.
          </h1>

          <BlurText
            text="Web designer & developer from India with 4+ years of experience. I create responsive, accessible, and performance-focused websites that help businesses grow."
            delay={200}
            animateBy="words"
            direction="top"
            className="mt-4 text-base lg:text-lg text-gray-400 leading-relaxed font-nunito"
          />

          <div className="mt-8 grid grid-cols-3 gap-4 ">
            <div className="border border-purple-500/20 p-4 rounded-xl text-center backdrop-blur-md">
              <h4 className="text-2xl font-bold ">4+</h4>
              <p className="text-md text-gray-300 mt-1 font-nunito">Years Experience</p>
            </div>
            <div className="border border-purple-500/20 p-4 rounded-xl text-center backdrop-blur-md">
              <h4 className="text-2xl font-bold ">10+</h4>
              <p className="text-md text-gray-300 mt-1 font-nunito">Projects Built</p>
            </div>
            <div className="border border-purple-500/20 p-4 rounded-xl text-center backdrop-blur-md">
              <h4 className="text-2xl font-bold ">100%</h4>
              <p className="text-md text-gray-300 mt-1 font-nunito ">Client Satisfaction</p>
            </div>
          </div>
        </div>

        {/* Right Column: Profile Image with Glow */}
        <div className="relative flex justify-center items-center">
          {/* Subtle Backlight Glow for Profile */}
          <div className="absolute inset-0 bg-purple-500/30 rounded-[3rem] blur-2xl transform rotate-[5deg] scale-95" />

          <div className="relative z-10">
            <img
              src={Profile}
              className="object-cover w-80 h-80 lg:w-96 lg:h-96 border-2 border-purple-500/50 hover:border-purple-400 transform skew-y-3 hover:skew-y-0 delay-150 duration-500 ease-in-out rounded-[3rem] rotate-[5deg] hover:rotate-[0deg] shadow-[0_0_30px_rgba(168,85,247,0.3)] p-1 bg-purple-950/40"
              alt="Parth Dave Profile Photo"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;