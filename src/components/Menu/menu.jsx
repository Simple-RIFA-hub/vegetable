import React from 'react'
import { motion } from 'framer-motion'
import Capsicums from "../../assets/images/capsicum.png"
import Tomatoes from "../../assets/images/tomato.png"
import Cabbages from "../../assets/images/cabbage.png"
import Cauliflower from "../../assets/images/cauli-flower.png"
import Leaks from "../../assets/images/leaks.png"
import Potatoes from "../../assets/images/potato.png"
import Onions from "../../assets/images/red-onion.png"
import Carrots from "../../assets/images/carrot.png"
import { MdShoppingCart } from "react-icons/md";
import { FadeLeft } from '../../utility/utility';



const handleAddToCart = (item) => {
    alert(`${item.name} added to cart! 🛒`);
};
const MenuData = [
    {
        id: 1,
        name: "Capsicums",
        img: Capsicums,
        price: "$ 5.00",
        delay: 0.3
    },
    {
        id: 2,
        name: "Cabbages",
        img: Cabbages,
        price: "$ 3.00",
        delay: 0.6

    },
    {
        id: 3,
        name: "Carrots",
        img: Carrots,
        price: "$ 7.00",
        delay: 0.9
    },
    {
        id: 4,
        name: "Cauliflower",
        img: Cauliflower,
        price: "$ 12.00",
        delay: 1.2
    },
    {
        id: 5,
        name: "Leaks",
        img: Leaks,
        price: "$ 4.00",
        delay: 1.5
    },
    {
        id: 6,
        name: "Potatoes",
        img: Potatoes,
        price: "$ 10.00",
        delay: 1.8
    },
    {
        id: 7,
        name: "Onions",
        img: Onions,
        price: "$ 6.00",
        delay: 2.1
    },
    {
        id: 8,
        name: "Tomatoes",
        img: Tomatoes,
        price: "$ 8.00",
        delay: 2.4
    },
];
const Menu = () => {
    return (
        <section id='products' className="bg-secondary/10">
            <div className="container capitalize pt-12 pb-20">
                <motion.h1
                    initial={{ opacity: 0, x: -200 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className='text-2xl font-bold font-averia text-center md:text-left uppercase'>our menu</motion.h1>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mt-6'>
                    {MenuData.map((menu) => (
                        <motion.div
                            variants={FadeLeft(menu.delay)}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.05 }}


                            key={menu.id} className='flex justify-around items-center gap-4  bg-white rounded-3xl px-4 py-2 shadow-[0_0_22px_0_rgba(0,0,0,0.15)] hover:scale-105 hover:shadow-lg duration-300 cursor-pointer relative' >
                            <img src={menu.img} alt={menu.name} className='w-[70px] mb-6 scale-125 transform translate-y-6' />
                            <div>
                                <h2 className='text-lg font-bold'>{menu.name}</h2>
                                <p className='text-lg text-green-500'>{menu.price}</p>

                            </div>
                            <div
                                onClick={() => handleAddToCart(menu)}
                                className="absolute -bottom-3 -right-1 bg-primary text-white p-2 rounded-full
                                          cursor-pointer hover:scale-110 duration-300 hover:bg-green-400 hover:text-secondary"
                            >
                                <MdShoppingCart className="text-xl" />
                            </div>

                        </motion.div >


                    ))}
                </div>


            </div>

        </section>
    )
}

export default Menu;