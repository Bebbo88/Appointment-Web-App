import React from "react";
import { assets } from "../assets/assets";

export default function Header() {
  return (
    <div className="flex flex-col md:flex-row flex-wrap bg-primary rounded-lg px-6 md:px-10 lg:px-20 lg:pt-30">
      {/* <=======left side=========> */}
      <div className="w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[-30px] md:mb-[70px]">
        <h3 className=" text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight md:leading-tight lg:leading-tight">
          Book Appointment <br />
          With Trusted Doctors
        </h3>
        <div className="flex flex-col md:flex-row gap-3">
          <img className="w-28" src={assets.group_profiles} alt="" />
          <p className="text-sm text-white font-light">
            Simply browse through our extensive list of trusted doctors,
            <br className="hidden sm:block" />
            schedule your appointment hassle-free.
          </p>
        </div>
        <a
          href="#speciality"
          className="flex items-center gap-2 bg-white px-8 py-3  rounded-full text-gray-600 cursor-pointer hover:scale-105 transition-all duration-300"
        >
          Book appointment
          <img className="w-3" src={assets.arrow_icon} alt="" />
        </a>
      </div>
      {/* <=======right side=========> */}
      <div className="md:w-1/2 relative">
        <img
          className="w-full md:absolute bottom-0 h-auto rounded-lg"
          src={assets.header_img}
          alt=""
        />
      </div>
    </div>
  );
}
