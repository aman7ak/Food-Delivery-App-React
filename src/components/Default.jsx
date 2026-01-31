import React from "react";
import { GiGlassCelebration } from "react-icons/gi";

export default function Default() {
  return (
    <div className="flex flex-col items-center p-2 pt-5 text-xl">
      <GiGlassCelebration className="text-9xl text-yellow-400" />
      <p className="font-semibold text-yellow-800">
        Not any Food is added yet!
      </p>
    </div>
  );
}
