import React from "react";
import img1 from "../../assets/imgi_1_img_1.jpg";
import img2 from "../../assets/imgi_2_img_2.jpg";
import img3 from "../../assets/imgi_3_img_3.jpg";
import img4 from "../../assets/imgi_4_img_4.jpg";
import img5 from "../../assets/imgi_5_img_5.jpg";
import img6 from "../../assets/imgi_6_img_6.jpg";
import img7 from "../../assets/imgi_7_img_7.jpg";

export default function Home() {
  return (
    <div className="my-7">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          <div className="relative overflow-hidden group">
            <img
              className=" grayscale group-hover:opacity-100 transform group-hover:scale-105 group-hover:grayscale-0 transition duration-500"
              src={img1}
              alt=""
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
              <h2 className="text-xl md:text-2xl font-light mb-4">Nature</h2>
              <a
                href="#"
                className="border border-white px-4 py-2 text-xs tracking-wider uppercase hover:bg-white hover:text-black transition"
              >
                More Photos
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden group">
            <img
              className=" grayscale group-hover:opacity-100 transform group-hover:scale-105 group-hover:grayscale-0 transition duration-500"
              src={img2}
              alt=""
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
              <h2 className="text-xl md:text-2xl font-light mb-4">Portrait</h2>
              <a
                href="#"
                className="border border-white px-4 py-2 text-xs tracking-wider uppercase hover:bg-white hover:text-black transition"
              >
                More Photos
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden group">
            <img
              className=" grayscale filter  group-hover:opacity-100 transform group-hover:scale-105 group-hover:grayscale-0 transition duration-500"
              src={img3}
              alt=""
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
              <h2 className="text-xl md:text-2xl font-light mb-4">People</h2>
              <a
                href="#"
                className="border border-white px-4 py-2 text-xs tracking-wider uppercase hover:bg-white hover:text-black transition"
              >
                More Photos
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden group">
            <img
              className=" grayscale group-hover:opacity-100 transform group-hover:scale-105 group-hover:grayscale-0 transition duration-500"
              src={img4}
              alt=""
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
              <h2 className="text-xl md:text-2xl font-light mb-4">
                Architecture
              </h2>
              <a
                href="#"
                className="border border-white px-4 py-2 text-xs tracking-wider uppercase hover:bg-white hover:text-black transition"
              >
                More Photos
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden group">
            <img
              className=" grayscale group-hover:opacity-100 transform group-hover:scale-105 group-hover:grayscale-0 transition duration-500"
              src={img5}
              alt=""
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
              <h2 className="text-xl md:text-2xl font-light mb-4">Animals</h2>
              <a
                href="#"
                className="border border-white px-4 py-2 text-xs tracking-wider uppercase hover:bg-white hover:text-black transition"
              >
                More Photos
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden group">
            <img
              className=" grayscale group-hover:opacity-100 transform group-hover:scale-105 group-hover:grayscale-0 transition duration-500"
              src={img6}
              alt=""
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
              <h2 className="text-xl md:text-2xl font-light mb-4">Sports</h2>
              <a
                href="#"
                className="border border-white px-4 py-2 text-xs tracking-wider uppercase hover:bg-white hover:text-black transition"
              >
                More Photos
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden group">
            <img
              className=" grayscale group-hover:opacity-100 transform group-hover:scale-105 group-hover:grayscale-0 transition duration-500"
              src={img7}
              alt=""
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
              <h2 className="text-xl md:text-2xl font-light mb-4">Travel</h2>
              <a
                href="#"
                className="border border-white px-4 py-2 text-xs tracking-wider uppercase hover:bg-white hover:text-black transition"
              >
                More Photos
              </a>
            </div>
          </div>
          <div className="relative overflow-hidden group">
            <img
              className=" grayscale group-hover:opacity-100 transform group-hover:scale-105 group-hover:grayscale-0 transition duration-500"
              src={img2}
              alt=""
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
              <h2 className="text-xl md:text-2xl font-light mb-4">Portrait</h2>
              <a
                href="#"
                className="border border-white px-4 py-2 text-xs tracking-wider uppercase hover:bg-white hover:text-black transition"
              >
                More Photos
              </a>
            </div>
          </div>
          <div className="relative overflow-hidden group">
            <img
              className=" grayscale group-hover:opacity-100 transform group-hover:scale-105 group-hover:grayscale-0 transition duration-500"
              src={img1}
              alt=""
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
              <h2 className="text-xl md:text-2xl font-light mb-4">Nature</h2>
              <a
                href="#"
                className="border border-white px-4 py-2 text-xs tracking-wider uppercase hover:bg-white hover:text-black transition"
              >
                More Photos
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
