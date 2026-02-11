import React from 'react';
import { IoBagCheck } from "react-icons/io5";
import heropng from "../../assets/images/hero.png"
import tomspra from "../../assets/images/tomspra.png"
import { motion } from 'framer-motion';
import { FadeLeft } from '../../utility/utility';

function Hero() {
    return (
        <section id="home">
            <motion.div 
            initial={{opacity:0}}
            animate={{opacity:1}}
            transition={{duration:0.5, delay:0.5}}
            className="container grid grid-cols-1 items-center  gap-5 md:grid-cols-2 min-h-[650px] capitalize relative top-6">

                {/* hero content */}
                <div className="flex flex-col justify-center  gap-3 py-14 md:py-0 relative z-10">

                    {/* title */}
                    <motion.div
                        variants={FadeLeft(0.3)}
                        initial="hidden"
                        animate="visible"
                        className="text-center md:text-left space-y-6 lg:max-w-[400px] font-averia">
                        <h1 className="text-4xl lg:text-5xl font-bold leading-relaxed xl:leading-loose">
                            healthy <br />
                            fresh <span className="text-secondary">vegetables!</span>
                        </h1>
                    </motion.div>

                    <motion.p
                        variants={FadeLeft(0.6)}
                        initial="hidden"
                        animate="visible"

                        className="text-2xl tracking-wide font-semibold text-center md:text-left">
                        Order now for a fresh healthy life.
                    </motion.p>

                    <motion.p
                        variants={FadeLeft(0.9)}
                        initial="hidden"
                        animate="visible" className="text-gray-400 leading-relaxed text-center md:text-left">
                        They promote better digestion, boost immunity, and provide natural energy for daily activities.
                        Including a variety of fresh vegetables in your diet is a smart choice for a healthier lifestyle.
                    </motion.p>

                    <motion.div
                        variants={FadeLeft(1.2)}
                        initial="hidden"
                        animate="visible" className="flex justify-center md:justify-start">
                        <button className="primary-btn flex items-center justify-center gap-1">
                            <IoBagCheck />
                            Order Now
                        </button>
                    </motion.div>

                </div>

                {/* hero image */}
                <div className='flex items-center justify-center'>
                    <motion.img
                        initial={{ opacity: 0, x: 200, rotate: 75 }}
                        animate={{ opacity: 1, x: 0, rotate: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        src={heropng} alt="Vegetables"
                        className='w-[350px] md:w-[550px] drop-shadow' />
                </div>
                {/* leaf img */}
                <div className="absolute top-10 md:top-0 md:left-64  rotate-[50deg] opacity-80">
                    <motion.img
                        initial={{ opacity: 0, x: -200, rotate: 75 }}
                        animate={{ opacity: 1, x: 0, rotate: 0 }}
                        transition={{ duration: 1, delay:1.5 }}

                        src={tomspra}
                        alt="tomato sprouts"
                        className="w-64 md:max-w-[400px]"
                    />
                </div>

            </motion.div>
        </section >
    );
}

export default Hero;
