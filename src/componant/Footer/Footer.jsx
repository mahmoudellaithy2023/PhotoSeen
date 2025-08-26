import React from "react";
import { Heart } from "lucide-react";
export default function Footer() {
  return (
    <div className="flex justify-center items-center gap-x-2 my-7">
      <p className="text-white opacity-50 flex justify-center items-center">
        Copyright ©2025 All rights reserved | This template is made with
        <span>
          <Heart />
        </span>
        by
      </p>
      <span className="text-mainColor hover:opacity-50">Colorlib</span>
    </div>
  );
}
