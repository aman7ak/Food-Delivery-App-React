import { TiThSmall } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { GiNoodles } from "react-icons/gi";
import { MdFoodBank } from "react-icons/md";
import { FaPizzaSlice } from "react-icons/fa";
import { GiHamburger } from "react-icons/gi";


export const categories = [
  {
    id: 1,
    name: "All",
    icon: <TiThSmall className="w-10 h-10 text-yellow-700" />,
  },
  {
    id: 2,
    name: "Breakfast",
    icon: <MdOutlineFreeBreakfast className="w-10 h-10 text-yellow-700"/>,
  },
  {
    id: 3,
    name: "Soup",
    icon: <LuSoup className="w-10 h-10 text-yellow-700" />,
  },
  {
    id: 4,
    name: "Pasta",
    icon: <GiNoodles className="w-10 h-10 text-yellow-700" />,
  },
  {
    id: 5,
    name: "Main Course",
    icon: <MdFoodBank className="w-10 h-10 text-yellow-700" />,
  },
  {
    id: 6,
    name: "Pizza",
    icon: <FaPizzaSlice className="w-10 h-10 text-yellow-700" />,
  },
  {
    id: 7,
    name: "Burger",
    icon: <GiHamburger className="w-10 h-10 text-yellow-700" />,
  },
];
