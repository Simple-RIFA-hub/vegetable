
import React from 'react'
import { motion } from 'framer-motion'
import { FadeLeft, FadeRight, FadeUp } from "../../utility/utility"
import veget from "../../assets/images/vegebasket.png"

const Banner1 = () => {
    return (
        <section id='shop'>
            <div className="container capitalize grid grid-cols-1  md:grid-cols-2  space-y-6 md:space-y-0 items-center  gap-4 py-14">
                {/* banner1 content */}
                <div className="flex flex-col justify-center order-2 md:order-1">
                    <div className="text-center md:text-left space-y-4 lg:max-w-[400px]">
                        <motion.h1
                            variants={FadeLeft(0.3)}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="text-3xl font-semibold font-averia uppercase">
                            online store
                        </motion.h1 >

                        <motion.p
                            variants={FadeLeft(0.6)}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="leading-relaxed">
                            Our online store offers a wide range of fresh,
                             high-quality vegetables delivered straight to your doorstep. We make healthy shopping easy by providing farm-fresh produce, secure ordering, and fast delivery. Experience the convenience of buying nutritious vegetables online with trusted quality every day.
                        </motion.p >

                        {/* Button Animation */}
                        <motion.div
                            variants={FadeUp(0.9)}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="flex justify-center md:justify-start"
                        >
                            <button className="primary-btn flex items-center justify-center gap-1">
                                download app
                            </button>
                        </motion.div>
                    </div>
                </div>

                {/* banner img */}
                <div className='flex items-center justify-center order-1 md:order-2'>
                    <motion.img
                        initial={{ opacity: 0, scale: 0.7, rotate: 20 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                        src={veget} alt="Vegetables basket"
                        className='w-[300px] md:w-[350px] drop-shadow' />
                </div>
            </div>
        </section>
    )
}

export default Banner1