import React, { createContext, useState } from "react";
import { foodItems } from "../food";

export const DataContext = createContext(null);

export default function UserContext({ children }) {
  const [input, setInput] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [filterList, setFilterList] = useState(foodItems);
  return (
    <DataContext.Provider
      value={{
        filterList,
        setFilterList,
        input,
        setInput,
        showCart,
        setShowCart,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}
