import React from "react";
import { ModeToggle } from "../components/mode-toggle";

const Footer = () => {
  return (
    <div className="container bottom-0 md:flex md:flex-row flex flex-col gap-4 items-center justify-between p-6  ">
      <span className="text-xs text-gray-400 font-semibold">
        Copyright @ 2024 Project. All Rights Reserved.
      </span>

      <ModeToggle mode={true} />
    </div>
  );
};

export default Footer;
