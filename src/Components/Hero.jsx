import { ArrowRight, BadgePercent } from "lucide-react";
import React from "react";

const Hero = () => {
  return (
    <>
      <section className=" bg-no-repeat bg-cover max-lg:bg-[url(/hero.jpg)] lg:bg-[#cebdb5] h-screen md:h-136 overflow-hidden flex items-center bg-center justify-between md:px-6 w-full ">
        <div className="lg:w-1/2 w-full backdrop-blur-sm h-screen lg:backdrop-blur-none flex items-start justify-center flex-col text-left px-6 lg:pl-10">
          {/* sale  */}
          <div className="inline-block bg-white/60 backdrop-blur-sm rounded-full px-3 py-1 text-lg md:text-xl">
            <div className="flex items-center justify-center gap-x-2">
              <BadgePercent fill="#7f5539" className="text-white w-8 h-8" />
              <span className="font-semibold">50% OFF </span> Summer Super Sale
            </div>
          </div>

          {/* title */}
          <h1 className="md:text-3xl xl:text-5xl text-2xl font-medium xl:leading-relaxed text-nowrap leading-normal">
            Step into Style : Your
            <br />
            Ultimate Fashion Destination
          </h1>

          {/* description */}
          <p className="text-lg md:text-xl font-noraml leading-normal text-black/60">
            Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Ab  <br /> vel nihil quaerat illum qui? Natus.
          </p>

          {/* button */}
          <button className="bg-[#583101] flex items-center justify-center text-white px-6 py-3 my-4 gap-x-4 active:scale-95  active:rounded-md">
            Show Now <ArrowRight />
          </button>
        </div>

        <img
          src="/hero.jpg"
          alt="hero-img"
          className="lg:block hidden lg:w-1/2 h-150 object-contain lg:-mt-5 rotate-y-180"
        />
      </section>
    </>
  );
};

export default Hero;
