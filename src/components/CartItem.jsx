import React, { useContext } from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { DataContext } from "../contexts/UserContext";
import { useDispatch, useSelector } from "react-redux";
import { decreaseItem, increaseItem, removeItem } from "../redux/cartSlice";
import { toast } from "react-toast";

export default function CartItem({ id, foodName, foodImage, price }) {
  const items = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  function findItem() {
    return items.find((cartElem) => cartElem.id === id)
  }

  return (
    <div className="mb-2 flex w-full items-center justify-between gap-4 bg-yellow-300 px-2 py-1 shadow-lg">
      <div className="flex w-115 flex-wrap bg-yellow-400 items-center justify-center gap-5 rounded-lg p-2 md:w-[80%]">
        <div className="h-25 w-30 max-w-50 grow rounded-lg">
          <img
            className="h-full w-full rounded-lg object-cover"
            src={foodImage}
            alt=""
          />
        </div>
        <div>
          <p className="mb-2 text-[18px] font-semibold">{foodName} </p>
          <div className="flex w-25 items-center overflow-hidden rounded-lg border border-amber-700 p-0 text-md font-semibold shadow-lg">
            <button
              className="btn-anime h-full w-[33.33%] bg-yellow-700 p-1"
              onClick={() => {
                // console.log("- click");
                dispatch(decreaseItem({id}))
              }}
            >
              -
            </button>
            <span className="h-full w-[33.33%] bg-yellow-300 p-1 text-center">
              {findItem().foodQuantity}
            </span>
            <button
              className="btn-anime h-full w-[33.33%] bg-yellow-700 p-1"
              onClick={() => {
                // console.log("+ click");
                dispatch(increaseItem({id}))
              }}
            >
              +
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center gap-5">
        <p className="text-md font-semibold">${price}</p>
        <div
          className="btn-anime rounded-full bg-red-300 p-2"
          onClick={() => {
            toast.error('Food is removed.')
            dispatch(removeItem({ id }));
          }}
        >
          <RiDeleteBin6Line className="text-md text-red-700" />
        </div>
      </div>
    </div>
  );
}
