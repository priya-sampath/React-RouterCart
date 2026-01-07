import { Link } from "react-router";
import logo from "./assets/logo.png";

function Head({ cartItems }) {
  console.log(cartItems.length);

  return (
    <div className="w-full bg-white h-15 px-10 sticky top-0 z-50 py-3 shadow-sm">
      <nav className="w-[80%] mx-auto flex items-center justify-between font-primary sm:gap-3 sticky top-0 z-50">
        <div className="md:flex-1">
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="logo"
              className="w-[20px] md:w-[50px] inline"
            />
            <span className="text-sm md:text-base ml-5">DigiMart.</span>
          </Link>
        </div>

        <div className="flex-1">{/* Navigation items can go here */}</div>

        <div className="flex-1">
          <div className="md:flex-1 flex justify-center md:gap-8 gap-4 items-center">
            <div className="relative hidden md:inline">
              <input
                type="text"
                placeholder="Search DigiMart..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2"></i>
            </div>

            <i className="fa-thin fa-star cursor-pointer"></i>

            <Link to="/cart" className="relative cursor-pointer">
              <i className="fa-solid fa-cart-arrow-down text-2xl text-[#1B2336] opacity-90">
                {cartItems.length > 0 && (
                  <span className="absolute text-[12px] text-white rounded-full px-1.5 py-1 top-[-15px] left-[20px] bg-[#fc7b03]">
                    {cartItems.length}
                  </span>
                )}
              </i>
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Head;
