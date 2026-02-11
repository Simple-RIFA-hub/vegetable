import React from "react";
import Banner1 from "../../assets/images/BI image.png";
import { motion } from "framer-motion";
import { FadeLeft, FadeRight, FadeUp } from "../../utility/utility";


const Banner = () => {
  return (
    <section id="about" className="bg-slate-100">
      <div className="container capitalize grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0 items-center  gap-4 py-14">

        {/* Banner Image */}
        <div className="flex justify-center items-center">
          <motion.img
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.3 }}
            src={Banner1}
            alt="Vegetable Flow"
            className="w-[300px] md:max-w-[400px] object-cover h-full "
          />
        </div>

        {/* Banner Content */}
        <div className="flex flex-col justify-center">
          <div className="text-center md:text-left space-y-4 lg:max-w-[400px]">
            <motion.h1
              variants={FadeRight(0.3)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl font-semibold font-averia uppercase">
              Brand Info
            </motion.h1 >

            <motion.p
              variants={FadeRight(0.6)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="leading-relaxed">
              We are dedicated to providing fresh, high-quality vegetables
              sourced directly from trusted farms. Our mission is to deliver
              healthy, natural, and nutritious produce that supports a better
              lifestyle. With a focus on freshness and customer satisfaction,
              we bring farm-to-table goodness to your everyday meals.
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
                learn more...
              </button>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Banner;
