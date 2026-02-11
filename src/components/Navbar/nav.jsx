import React, { useState } from "react";
import { FaLeaf, FaShoppingCart } from "react-icons/fa";
import { MdMenu } from "react-icons/md";
import ResponsiveNav from "./responsivenav";

const NavMenu = [
  { id: 1, name: "home", link: "#home" },
  { id: 2, name: "products", link: "#products" },
  { id: 3, name: "about", link: "#about" },
  { id: 4, name: "shop", link: "#shop" },
  { id: 5, name: "contact", link: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
     <nav
  id="navbar"
  className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-md"
>
        <div className="container flex items-center justify-between py-4 capitalize">

          {/* Logo */}
          <div className="text-2xl flex items-center gap-2 font-bold uppercase">
            <span className="text-primary">vegetable</span>
            <span className="text-secondary">store</span>
            <FaLeaf className="text-green-500" />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <ul className="flex items-center gap-6">
              {NavMenu.map((item) => (
                <li key={item.id} className="text-xl text-gray-500 font-averia">
                  <a
                    href={item.link}
                    className="inline-block py-1 px-3 font-semibold hover:text-primary hover:shadow-[0_3px_0_-1px_#ef4444]"
                  >
                    {item.name}
                  </a>
                </li>
              ))}

              {/* Cart Icon */}
              <button className="text-xl text-secondary hover:bg-primary rounded-full p-2 hover:text-white duration-200">
                <FaShoppingCart />
              </button>
            </ul>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
            <MdMenu
              className="text-4xl text-secondary cursor-pointer"
              onClick={() => setOpen(!open)}
            />
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <ResponsiveNav open={open} setOpen={setOpen} />
    </>
  );
};

export default Navbar;
