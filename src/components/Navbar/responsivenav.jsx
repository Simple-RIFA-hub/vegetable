import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const NavMenu = [
  { id: 1, name: "home", link: "#home" },
  { id: 2, name: "products", link: "#products" },
  { id: 3, name: "about", link: "#about" },
  { id: 4, name: "shop", link: "#shop" },
  { id: 5, name: "contact", link: "#contact" },
];

const Responsivenav = ({ open, setOpen }) => {
  return (
    <AnimatePresence mode="wait">
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="absolute top-14 left-0 w-full z-20"
        >
          <div className="text-xl text-white font-averia font-semibold uppercase bg-primary py-10 px-6 rounded-3xl">
            <ul className="flex flex-col items-center gap-6 text-xl capitalize" role="menu">
              {NavMenu.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.link}
                    className="hover:text-secondary transition-colors duration-300"
                    onClick={() => setOpen(false)} 
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Responsivenav;

