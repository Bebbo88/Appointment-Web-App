import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import RelatedDocs from "../components/RelatedDocs";

export default function Appointments() {
  const { doctors, currency } = useContext(AppContext);
  const { docId } = useParams();
  const [docInfo, setDocInfo] = useState(null);

  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");
  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const getDocInfo = () => {
    setDocInfo(doctors.find((doc) => doc._id === docId));
  };
  const getAvailableSlots = () => {
    const baseDate = new Date();
    const now = new Date();

    // آخر وقت اليوم: 8:30 مساء
    const lastTodaySlot = new Date();
    lastTodaySlot.setHours(20, 30, 0, 0);

    // لو الوقت الحالي >= 8:30 → نبدأ من بكرة
    let startFrom = now >= lastTodaySlot ? 1 : 0;

    let allSlots = [];

    for (let i = startFrom; i < startFrom + 7; i++) {
      const day = new Date(
        baseDate.getFullYear(),
        baseDate.getMonth(),
        baseDate.getDate() + i
      );

      const start = new Date(day);
      const end = new Date(day);
      end.setHours(21, 0, 0, 0);

      // لو دا أول يوم وبيمثل النهاردة
      if (i === 0 && startFrom === 0) {
        start.setHours(now.getHours() >= 10 ? now.getHours() + 1 : 10);
        start.setMinutes(now.getMinutes() > 30 ? 30 : 0);
      } else {
        start.setHours(10);
        start.setMinutes(0);
      }

      let slots = [];

      while (start < end) {
        const time = start.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        slots.push({
          datetime: new Date(start),
          time,
        });

        start.setMinutes(start.getMinutes() + 30);
      }

      allSlots.push(slots);
    }

    setDocSlots(allSlots);
  };

  useEffect(() => {
    getDocInfo();
    getAvailableSlots();
  }, [docId]);

  useEffect(() => {
    console.log(docSlots);
  }, [docSlots]);
  return (
    docInfo && (
      <div className="flex gap-10 flex-col">
        <div className="flex flex-col lg:flex-row gap-2">
          <div>
            <img
              className="bg-primary w-full sm:w-96 md:m-auto lg:w-72 rounded-lg"
              src={docInfo.image}
              alt=""
            />
          </div>
          <div className="flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0">
            <p className="flex items-center gap-2 text-2xl text-gray-900 font-medium">
              {docInfo.name} <img src={assets.verified_icon} alt="" />
            </p>{" "}
            <div className="flex items-center gap-2 text-sm mt-1 text-gray-600">
              <p>
                {docInfo.degree} - {docInfo.speciality}
              </p>
              <p className="py-0.5 px-2 text-sm border rounded-full">
                {docInfo.experience}
              </p>
            </div>
            <div className="mt-4">
              <p className="flex items-center gap-1 text-sm font-medium text-gray-900">
                About <img src={assets.info_icon} alt="" />
              </p>
              <p className="text-sm text-gray-500 max-w-[700] mt-1">
                {docInfo.about}
              </p>
            </div>
            <p className="text-gray-500 font-medium mt-7">
              Appointment fee:{" "}
              <span className="text-gray-600">
                {currency}
                {docInfo.fees}
              </span>
            </p>
          </div>
        </div>

        <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700">
          <p>Booking slots</p>
          <div className="flex gap-3 items-center w-full mt-4 overflow-x-scroll no-scrollbar">
            {docSlots.length &&
              docSlots.map((item, index) => (
                <div
                  onClick={() => setSlotIndex(index)}
                  key={index}
                  className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${
                    slotIndex === index
                      ? "bg-primary text-white"
                      : "border border-gray-200"
                  }`}
                >
                  <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                  <p>{item[0] && item[0].datetime.getDay()}</p>
                </div>
              ))}
          </div>
          <div className="flex items-center gap-3 w-full mt-4 overflow-x-scroll no-scrollbar">
            {docSlots.length &&
              docSlots[slotIndex].map((item, index) => (
                <p
                  onClick={() => setSlotTime(item.time)}
                  className={`text-sm font-light shrink-0 px-5 py-2 rounded-full cursor-pointer ${
                    item.time === slotTime
                      ? "bg-primary text-white"
                      : "text-gray-400 border border-gray-300"
                  }`}
                  key={index}
                >
                  {item.time.toLowerCase()}
                </p>
              ))}
          </div>
          <button className="bg-primary cursor-pointer text-white text-sm font-light px-14 py-3 mt-7 rounded-full">
            Book an appointment
          </button>
        </div>

        <RelatedDocs docId={docId} speciality={docInfo.speciality} />
      </div>
    )
  );
}
