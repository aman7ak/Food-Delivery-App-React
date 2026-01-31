import React, { useContext, useEffect, useState } from "react";
import Nav from "../components/Nav";
import { categories } from "../Category";
import Card from "../components/Card";
import { foodItems } from "../food";
import { RxCross2 } from "react-icons/rx";
import { DataContext } from "../contexts/UserContext";
import CartItem from "../components/CartItem";
import Default from "../components/Default";
import { useSelector } from "react-redux";
import { IoFastFood } from "react-icons/io5";
import { toast } from "react-toast";

export default function Home() {
  const { filterList, setFilterList, input, showCart, setShowCart } =
    useContext(DataContext);

  const [notFound, setNotFound] = useState(false);

  function filterByCategory(category) {
    setFilterList(
      foodItems.filter((item) => {
        if (category === "All") {
          return true;
        } else {
          return item.foodCategory === category;
        }
      }),
    );
  }

  const items = useSelector((state) => state.cart);

  const subTotal = items.reduce((acc, curr) => {
    return (
      acc +
      curr.foodQuantity * filterList.find((elem) => elem.id === curr.id).price
    );
  }, 0);
  const deliveryCharge = 1.0;
  const taxes = (subTotal * 1) / 100;
  const total = subTotal + deliveryCharge + taxes;

  const foodList = filterList.filter((item) => {
    if (item.foodName.toLowerCase().includes(input.toLowerCase())) {
      return item;
    }
  });

  return (
    <div className="w-full bg-gray-200">
      <div className="relative m-auto min-h-screen w-full max-w-400 border border-gray-500 bg-gray-200">
        <Nav />

        {!input && (
          <div className="category mt-5 flex flex-wrap items-center justify-center gap-2 px-3 md:gap-5 md:px-8">
            {categories.map((category) => {
              return (
                <div
                  onClick={() => filterByCategory(category.name)}
                  key={category.id}
                  className="flex h-20 w-25 grow cursor-pointer flex-col items-center justify-center gap-2 rounded-lg bg-white p-2 text-yellow-500 shadow-lg transition-all duration-500 hover:bg-yellow-100 md:h-25 md:min-w-30 md:grow-0"
                >
                  {category.icon}
                  <p className="md:text-md text-sm font-bold text-gray-500">
                    {category.name}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 px-4 md:gap-8">
          {foodList.length === 0 ? (
            <div>
              <IoFastFood className="h-25 w-25 text-amber-600" />
              <h1 className="mt-3 text-2xl text-amber-800">No Food Found!</h1>
            </div>
          ) : (
            foodList.map((item) => {
              return (
                <Card
                  key={item.id}
                  name={item.foodName}
                  image={item.foodImage}
                  price={item.price}
                  id={item.id}
                  type={item.foodType}
                />
              );
            })
          )}
        </div>

        {showCart && (
          <div className="absolute top-0 left-0 flex h-full w-full">
            <div
              className="h-full w-[0%] bg-[rgba(0,0,0,0.54)] md:w-[60%]"
              onClick={() => setShowCart(false)}
            ></div>
            <div className="flex h-full w-full flex-col items-center bg-white md:w-[40%]">
              <header className="flex w-full justify-between px-5 py-10">
                <span className="text-lg font-semibold text-yellow-700">
                  Order Items
                </span>
                <RxCross2
                  onClick={() => setShowCart(false)}
                  className="cursor-pointer text-2xl font-extrabold text-yellow-700 hover:text-yellow-400"
                />
              </header>
              {items.length === 0 ? (
                <Default />
              ) : (
                <>
                  <div className="cartitem-container w-full">
                    {items
                      .map((cartElem) => {
                        return filterList.find((item) => {
                          return item.id === cartElem.id;
                        });
                      })
                      .map((item) => (
                        <CartItem
                          id={item.id}
                          key={item.id}
                          foodImage={item.foodImage}
                          price={item.price}
                          foodName={item.foodName}
                        />
                      ))}
                    <div className="m-5 text-xl">
                      <div className="my-5 h-0.5 w-full bg-gray-500"></div>
                      <div className="flex flex-col gap-2">
                        <div className="flex">
                          <span className="w-[80%]">Delivery Fee: </span>
                          <span>${deliveryCharge}</span>
                        </div>
                        <div className="flex">
                          <span className="w-[80%]">Taxes Fee: </span>
                          <span>${taxes.toFixed(2)}</span>
                        </div>
                        <div className="flex">
                          <span className="w-[80%]">SubTotal: </span>
                          <span>${subTotal.toFixed(2)}</span>
                        </div>
                        <div className="h-0.5 w-full bg-gray-300"></div>
                        <div className="flex">
                          <span className="w-[80%]">Total:</span>
                          <span>${total.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button
                    className="mt-3 w-[80%] cursor-pointer rounded-sm bg-yellow-400 p-2 transition-all duration-200 hover:bg-yellow-500"
                    onClick={() => {
                      toast.success("Order is placed.",{backgroundColor: '#15c815'});
                    }}
                  >
                    Place Order
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
