"use client";
import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Slider from "react-slick";
import Data from "./data";
import Login from "@/components/Login";
import SculptureData from "./sculpturedata";

const user = {
  name: "Rock  Lamarr",
  imageUrl: "https://i.imgur.com/yXOvdOSs.jpg",
  imageSize: 90,
  imageRadius: "100%",
};

const emp = {
  name: "Mock",
  fontSize: "50px",
};

function MyButton() {
  return <button>I'm a button</button>;
}

const products = [
  { title: "Cabbage", isFruit: false, id: 1 },
  { title: "Garlic", isFruit: false, id: 2 },
  { title: "Apple", isFruit: true, id: 3 },
];

function Profile() {
  return <img src="https://i.imgur.com/MK3eW3As.jpg" alt="Katherine Johnson" />;
}

export default function Home() {
  const listItems = products.map((product) => (
    <li
      key={product.id}
      style={{
        color: product.isFruit ? "magenta" : "darkgreen",
      }}
    >
      {product.title}
    </li>
  ));

  const [selectedDate, setSelectedDate] = useState(new Date());

  function handleClick() {
    alert("test");
  }

  const [count, setCount] = useState(0);

  function handsonClick() {
    setCount(count + 1);
  }

  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

    const [open, setOpen] = useState(false);
  return (
    <>
      <Login />
      <h1 className="text-lg font-bold mb-3">{user.name}</h1>
      <img
        src={user.imageUrl}
        alt={user.name} 
        style={{
          width: user.imageSize,
          height: user.imageSize,
          borderRadius: user.imageRadius,
        }}
      />
      <MyButton />

      <ul>{listItems}</ul>

      <DatePicker
        selected={selectedDate}
        onChange={(date) => setSelecteDatePickerdDate(date)}
        calendarClassName="bg-red shadow-lg"
        className="mx-10 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
        dayClassName={(date) =>
          " !inline-flex justify-center items-center !rounded-full p-1 hover:!bg-red-600 hover:!text-white " +
          (date.toDateString() === new Date().toDateString()
            ? "!bg-green-500 !text-white"
            : "")
        }
      />

      <button
        type="button"
        className="btn border border-red-600 rounded-sm p-2 hover:border-amber-950 transition-colors clear-both block"
        onClick={handleClick}
      >
        on click me
      </button>

      <button onClick={handsonClick}>Click {count} times</button>

      <Profile />

      <div className="m-5 w-full max-w-sm rounded-md border border-gray-900/5 p-4">
        <div className="flex animate-pulse space-x-4">
          <div className="size-10 rounded-full bg-gray-200"></div>
          <div className="flex-1 space-y-6 py-1">
            <div className="h-2 rounded bg-gray-200"></div>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 h-2 rounded bg-gray-200"></div>
                <div className="col-span-1 h-2 rounded bg-gray-200"></div>
              </div>
              <div className="h-2 rounded bg-gray-200"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="size-40 p-10">
        <div className="size-20  rotate-[0.75_1_0.75_45deg] transform-3d">
          <div className="absolute inset-0 translate-z-12 rotate-x-0 bg-sky-300/75 text-center text-4xl leading-20 font-bold text-sky-900 backface-hidden dark:bg-sky-400/85 dark:text-white">
            1
          </div>
          <div className="absolute inset-0 -translate-z-12 rotate-y-180 bg-sky-300/75 text-center text-4xl leading-20 font-bold text-sky-900 opacity-75 backface-hidden dark:bg-sky-400/85 dark:text-white">
            2
          </div>
          <div className="absolute inset-0 translate-x-12 rotate-y-90 bg-sky-300/75 text-center text-4xl leading-20 font-bold text-sky-900 opacity-75 backface-hidden dark:bg-sky-400/85 dark:text-white">
            3
          </div>
          <div className="absolute inset-0 -translate-x-12 -rotate-y-90 bg-sky-300/75 text-center text-4xl leading-20 font-bold text-sky-900 backface-hidden dark:bg-sky-400/85 dark:text-white">
            4
          </div>
          <div className="absolute inset-0 -translate-y-12 rotate-x-90 bg-sky-300/75 text-center text-4xl leading-20 font-bold text-sky-900 opacity-75 backface-hidden dark:bg-sky-400/85 dark:text-white">
            5
          </div>
          <div className="absolute inset-0 translate-y-12 -rotate-x-90 bg-sky-300/75 text-center text-4xl leading-20 font-bold text-sky-900 backface-hidden dark:bg-sky-400/85 dark:text-white">
            6
          </div>
        </div>
      </div>

      <h2 style={{ fontSize: emp.fontSize }}>{emp.name}</h2>
      <SculptureData />


    {/* <div className="bg-[url(../img/car.jpg)] w-[200px] h-[200px] block bg-contain bg-no-repeat"></div> */}

  {/* <div className="max-w-md mx-auto mt-10">

      <div
        className="cursor-pointer bg-gray-100 p-4 rounded-lg shadow"
        onClick={() => setOpen(!open)}
      >
        <h2 className="text-lg font-semibold">Click to Toggle Content</h2>
      </div>


      <div className={`${open ? "block" : "hidden"} lg:block mt-3 p-4 bg-white border rounded-lg`}>
        <p className="text-gray-700">
          Content is visible when "open" is true. Otherwise it stays hidden.
        </p>
      </div>

    </div> */}

















    </>
  );
}
