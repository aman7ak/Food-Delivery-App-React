import React, { useContext } from "react";
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { FiShoppingCart } from "react-icons/fi";
import { DataContext } from "../contexts/UserContext";
import { useSelector } from "react-redux";

const logo = new URL('../../public/favicon.ico', import.meta.url)

export default function Nav() {
  const { input, setInput, setShowCart } = useContext(DataContext);
  const items = useSelector(state => state.cart)


  return (
    <div className="home_animation relative bg-[url(https://images.unsplash.com/photo-1631452180539-96aca7d48617?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGluZGlhbiUyMGZvb2R8ZW58MHwwfDB8fHww)] bg-cover bg-no-repeat">
      <div className="relative h-[40vh] w-full bg-[rgba(0,0,0,0.24)] px-4 md:px-8">
        <div className="absolute top-[5%] left-[5%] flex h-17 w-17 items-center justify-center rounded-full bg-yellow-200">
          <img src={logo} className="h-full w-full" alt="" />
        </div>

        <div
          onClick={() => setShowCart(true)}
          className="absolute top-[5%] right-[5%] flex h-17 w-17 cursor-pointer items-center justify-center rounded-full bg-white shadow-xl"
        >
          <span className="absolute top-2 right-3 font-semibold text-red-500">
            {items.reduce((acc,curr)=>{
              return acc + curr.foodQuantity
            }, 0)}
          </span>
          <FiShoppingCart className="h-7.5 w-7.5 text-yellow-500" />
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="absolute top-[70%] left-[50%] flex h-15 w-[80%] translate-x-[-50%] translate-y-[-50%] items-center justify-start gap-5 rounded-md bg-white px-5 shadow-md md:w-[70%]"
        >
          <IoSearch className="h-7 w-7 text-yellow-500" />
          <input
            type="text"
            placeholder="Search Items..."
            className="w-full text-[16px] outline-none md:text-[18px]"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
            }}
          />
        </form>
      </div>
    </div>
  );
}
