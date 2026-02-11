import React from 'react'
import { motion } from 'framer-motion'
import { FadeLeft, FadeRight, FadeUp } from '../../utility/utility'
import BgCover from "../../assets/images/banner3.jpg"
import { MdHeight } from 'react-icons/md'

const BgStyle = {
    backgroundImage: `url(${BgCover})`,
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",

};
const Banner2 = () => {
    return (
        <section id="cover" >
            {/*overlay*/}
            
            <div
                style={BgStyle}
                className="container capitalize grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0 items-center  gap-4 py-14 rounded-3xl mb-5 relative overflow-hidden">
                     
                <div className="absolute inset-0 bg-black/60 z-10"></div>
              
                {/* Blank div */}
                <div >

                </div>

                {/* Banner Content */}
                <div className="flex flex-col justify-center text-white">
                    <div>
                        <div className="text-center md:text-left space-y-4 lg:max-w-[400px] relative z-20 text-white">
                            <motion.h1
                                variants={FadeRight(0.3)}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="text-3xl font-semibold font-averia uppercase">
                                healthy food
                            </motion.h1 >

                            <motion.p
                                variants={FadeRight(0.6)}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="leading-relaxed">
                              Eating healthy food is the key to a happy and energetic life. Fresh fruits, vegetables, and natural ingredients provide essential nutrients, boost immunity, and keep your body strong. Choose wholesome, farm-fresh produce to nourish yourself and enjoy meals that are both delicious and good for your health.
                            </motion.p >

                            {/* Button Animation */}
                            <motion.div
                                variants={FadeRight(0.9)}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="flex justify-center md:justify-start"
                            >
                                <button className="primary-btn flex items-center justify-center gap-1">
                                    learn more...
                                </button>
                            </motion.div>
                        </div>
                    </div>
                </div>

            </div>
            
        </section>
    )
}

export default Banner2