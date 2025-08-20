import React from "react";

export const TextBox=({ title, description }) =>{
  return (
    <div className="bg-gray-200 p-4 rounded-lg shadow-md flex flex-col items-center justify-center ">
      <div className="font-semibold text-3xl mb-2 text-black">{title}</div>
      <p className="text-black text-xl ">{description}</p>
    </div>
  );
}
