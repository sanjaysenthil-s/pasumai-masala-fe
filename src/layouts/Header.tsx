import { Search, ShoppingBag } from "lucide-react";
import pasumaiEmblem from "../assets/Pasumai emblem.svg";

export default function Header() {
  return (
    <div className="h-20 border border-transparent bg-[#F6FBF7] py-2 px-5 flex flex-row justify-between items-center text-[#256348]">
      <div className="flex">
        <img src={pasumaiEmblem} alt="Pasumai Masala logo" className="mr-3" />
        <div className="">
          <h2 className="font-bold text-[28px] ">pasumai</h2>
          <h6 className="font-medium text-[14px]">M A S A L A</h6>
        </div>
      </div>
      <div className="flex flex-row gap-x-2 text-sm font-semibold mr-4">
        <div className="px-2 mt-1.5">
          <Search />
        </div>
        <button>Login</button>
        <button className="w-14 h-9 bg-[#1B4332] rounded-3xl text-white mr-2">
          Join
        </button>
        <button>
          <ShoppingBag />
        </button>
      </div>
    </div>
  );
}
