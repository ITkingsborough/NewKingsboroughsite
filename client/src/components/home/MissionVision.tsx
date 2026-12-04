import { motion } from "framer-motion";
import { Link } from "wouter";
import { slideUp } from "@/lib/animations";

const MissionVision = () => {
  return (
    <section data-nav-theme="light" className="bg-[#F7F5F0] py-16 md:py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={slideUp()}
          className="max-w-7xl mx-auto text-center"
        >
          <span className="inline-flex items-center px-4 py-2 mb-8 rounded-full border border-gold/40 text-gold text-xs font-montserrat font-semibold tracking-[0.2em] uppercase">
            Who We Are
          </span>
          <p className="relative z-10 font-bebas text-[30px] md:text-[44px] leading-relaxed tracking-[0.04em] text-gray-800 text-center">
            At Kingsborough, we are
            a welcoming Pentecostal church family sharing the love of Jesus Christ and His unending grace.
            Through worship, biblical teaching and service, we help people grow in faith, discover their God-given purpose and make a positive difference in our community.
            Wherever you are on your faith journey, there is a place for you to belong and grow.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={slideUp(0.25)}
          className="flex justify-center mt-10"
        >
          <Link
            href="/about"
            className="inline-flex items-center justify-center bg-deepPurple hover:bg-deepPurple/90 text-white font-montserrat font-semibold text-sm md:text-base px-8 py-4 rounded-lg transition-colors duration-300"
          >
            Learn More About Us
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default MissionVision;
