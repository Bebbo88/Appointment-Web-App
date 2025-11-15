import { Link, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

export default function Banner() {
  const navigate = useNavigate();
  return (
    <div className="flex bg-primary rounded-lg px-6 sm:px-10 md:px-14 lg:px-17 my-30 md:mx-20">
      <div className="flex-1 py- sm:py-10 md:py-16 lg:py-20 lg:pl-5 sm:text-center md:text-start">
        <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white">
          <p>Book Appointment</p>
          <p className="mt-4 mb-10">With 100+ Trusted Doctors</p>
        </div>
        <button
          onClick={() => navigate("/login")}
          className="bg-white text-sm sm:text-base cursor-pointer text-gray-600 px-8 py-3 rounded-full mt-6 hover:scale-105 transition-all duration-500"
        >
          Create Account
        </button>
      </div>
      <div className="hidden md:block md:w-1/2 lg:w-[370px] relative">
        <img
          className="w-full absolute bottom-0 right-0 "
          src={assets.appointment_img}
          alt=""
        />
      </div>
    </div>
  );
}
