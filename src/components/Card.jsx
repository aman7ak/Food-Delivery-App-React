import React, { useContext, useState } from "react";
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { DataContext } from "../contexts/UserContext";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/cartSlice";
import { toast } from "react-toast";

export default function Card({ name, image, price, id, type }) {
  const dispatch = useDispatch()

  return (
    <div className="flex h-90 w-70 max-w-90 grow flex-col gap-3 rounded-lg bg-white p-3 shadow-lg transition-all duration-700 hover:border-2 hover:border-amber-600 hover:bg-yellow-100">
      <div className="h-[60%] w-full overflow-hidden rounded-lg">
        <img className="h-full w-full object-cover" src={image} alt={name} />
      </div>
      <p className="text-lg font-bold">{name}</p>
      <div className="flex justify-between font-semibold">
        <p>${price}</p>
        <p className="flex items-center gap-2">
          {" "}
          {type === "Veg" ? <LuLeafyGreen /> : <GiChickenOven />}
          <span>{type}</span>
        </p>
      </div>
      <button
        onClick={() => {
          dispatch(addItem({id: id, foodQuantity: 1}))
          toast.success('Food is added.', {backgroundColor: '#15c815'})
        }}
        className="w-full cursor-pointer rounded-sm bg-yellow-400 p-3 transition-all duration-200 hover:bg-yellow-500"
      >
        Add to Dish
      </button>
    </div>
  );
}
