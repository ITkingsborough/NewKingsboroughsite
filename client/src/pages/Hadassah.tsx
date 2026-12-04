import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import { slideUp } from "@/lib/animations";
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Users,
  Heart,
  BookOpen,
  HandHelping,
  Flame,
  Coffee,
  Sprout,
  Calendar,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Hadassah = () => {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    gsap.to(heroRef.current, {
      backgroundPosition: "50% 100%",
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);
  // Slideshow images for Our Purpose section
  const purposeImages = [
    {
      src: "/uploads/gallery/WhatsApp Image 2026-02-04 at 10.21.23.jpeg",
      alt: "Women in fellowship",
    },
    {
      src: "/uploads/gallery/WhatsApp Image 2026-02-04 at 10.21.26.jpeg",
      alt: "Women in prayer circle",
    },
    {
      src: "/uploads/gallery/WhatsApp Image 2026-02-04 at 10.21.27.jpeg",
      alt: "Women's Bible study",
    },
    {
      src: "/uploads/gallery/WhatsApp Image 2026-02-04 at 10.21.28.jpeg",
      alt: "Women's retreat gathering",
    },
  ];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto-advance slideshow every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(
        (prevIndex) => (prevIndex + 1) % purposeImages.length,
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [purposeImages.length]);

  return (
    <>
      <Helmet>
        <title>Hadassah Women's Ministry | Kingsborough Church</title>
        <meta
          name="description"
          content="Join Hadassah, the vibrant women's ministry at Kingsborough Church. Empowering women through fellowship, prayer, and spiritual growth."
        />
      </Helmet>
      <div className="min-h-screen">
        {/* Hero Section */}
        <section
          ref={heroRef}
          data-nav-theme="dark"
          className="relative h-[75vh] min-h-[560px] md:h-screen flex items-center justify-center bg-cover bg-[position:45%_50%] md:bg-[position:50%_50%] bg-scroll md:bg-fixed"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('/uploads/gallery/WhatsApp%20Image%202025-08-07%20at%2011.33.15.jpg')`,
          }}
        >
          <div className="text-center text-white px-4 max-w-4xl mx-auto">
            <motion.h1
              initial="hidden"
              animate="visible"
              variants={slideUp()}
              className="text-5xl md:text-7xl font-montserrat font-bold mb-6"
            >
              Hadassah
            </motion.h1>
            <motion.p
              initial="hidden"
              animate="visible"
              variants={slideUp(0.2)}
              className="text-xl md:text-2xl font-light leading-relaxed"
            >
              Women's ministry empowering women through faith, fellowship, and
              spiritual growth
            </motion.p>
          </div>
        </section>


        {/* About Hadassah Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={slideUp(0.2)}
                className="relative order-2"
              >
                <div className="relative overflow-hidden rounded-lg shadow-xl">
                  {purposeImages.map((image, index) => (
                    <motion.img
                      key={index}
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-80 md:h-[28rem] object-cover"
                      initial={{ opacity: 0 }}
                      animate={{
                        opacity: index === currentImageIndex ? 1 : 0,
                        scale: index === currentImageIndex ? 1 : 1.1,
                      }}
                      transition={{ duration: 1, ease: "easeInOut" }}
                      style={{
                        position: index === 0 ? "relative" : "absolute",
                        top: index === 0 ? "auto" : 0,
                        left: index === 0 ? "auto" : 0,
                        right: index === 0 ? "auto" : 0,
                        bottom: index === 0 ? "auto" : 0,
                      }}
                    />
                  ))}

                  {/* Slideshow indicators */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {purposeImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                          index === currentImageIndex
                            ? "bg-white"
                            : "bg-white/50 hover:bg-white/70"
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={slideUp()}
                className="order-1"
              >
                <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-8 text-deepPurple">
                  About Hadassah
                </h2>
                <p className="text-xl text-gray-700 leading-relaxed mb-6">
                  Hadassah is Kingsborough’s vibrant women’s ministry, named
                  after the biblical Queen Esther, whose Hebrew name was
                  Hadassah. Inspired by her courage and purpose, we believe
                  every woman is uniquely placed “for such a time as this” to
                  make a meaningful impact in God’s kingdom and our community.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  Through prayer, biblical teaching, mentoring and shared
                  experiences, we bring women of all ages together to grow in
                  faith, build lasting friendships and discover their God-given
                  worth. We support one another through every season of life,
                  encouraging each woman to develop her gifts and embrace who
                  God has called her to be.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-8 h-8 shrink-0 rounded-full bg-gold flex items-center justify-center mr-3">
                      <Heart className="w-4 h-4 text-white" aria-hidden="true" />
                    </div>
                    <p className="text-gray-600">
                      <strong className="text-deepPurple">Fellowship:</strong>{" "}
                      Building authentic friendships where every woman feels
                      welcomed, valued and supported.
                    </p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-8 h-8 shrink-0 rounded-full bg-gold flex items-center justify-center mr-3">
                      <Flame className="w-4 h-4 text-white" aria-hidden="true" />
                    </div>
                    <p className="text-gray-600">
                      <strong className="text-deepPurple">Prayer:</strong>{" "}
                      Standing together in prayer, interceding for one another
                      and growing stronger in faith.
                    </p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-8 h-8 shrink-0 rounded-full bg-gold flex items-center justify-center mr-3">
                      <Sprout className="w-4 h-4 text-white" aria-hidden="true" />
                    </div>
                    <p className="text-gray-600">
                      <strong className="text-deepPurple">Growth:</strong>{" "}
                      Encouraging spiritual maturity and personal development,
                      helping every woman develop her gifts and become who God
                      has called her to be.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What We Do Section */}
        <section className="py-20 bg-lightLilac">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideUp()}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-6 text-deepPurple">
                What We Do
              </h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Our ministry offers various opportunities for women to connect,
                grow, and serve together
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={slideUp()}
                className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-deepPurple bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-deepPurple" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-montserrat font-bold mb-4 text-deepPurple">
                  Monthly Gatherings
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Join us for inspiring monthly meetings featuring guest
                  speakers, worship, and fellowship. A time to be refreshed and
                  encouraged in your faith journey.
                </p>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={slideUp(0.1)}
                className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-deepPurple bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <BookOpen className="w-8 h-8 text-deepPurple" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-montserrat font-bold mb-4 text-deepPurple">
                  Bible Study
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Dive deeper into God's Word through our weekly Bible study
                  sessions. Explore Scripture together and discover how it
                  applies to your daily life.
                </p>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={slideUp(0.2)}
                className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-deepPurple bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <HandHelping className="w-8 h-8 text-deepPurple" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-montserrat font-bold mb-4 text-deepPurple">
                  Community Outreach
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Serve our community through various outreach programs, charity
                  drives, and volunteer opportunities. Making a difference
                  together in Jesus' name.
                </p>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={slideUp(0.3)}
                className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-deepPurple bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Flame className="w-8 h-8 text-deepPurple" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-montserrat font-bold mb-4 text-deepPurple">
                  Prayer Ministry
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Experience the power of prayer through our dedicated prayer
                  times, prayer walks, and intercession sessions for our
                  families and community.
                </p>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={slideUp(0.4)}
                className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-deepPurple bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Coffee className="w-8 h-8 text-deepPurple" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-montserrat font-bold mb-4 text-deepPurple">
                  Social Events
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Enjoy fun social gatherings, retreats, and special events
                  designed to build friendships and create lasting memories
                  together.
                </p>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={slideUp(0.5)}
                className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-deepPurple bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-deepPurple" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-montserrat font-bold mb-4 text-deepPurple">
                  Mentorship
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Connect with spiritual mothers and sisters who can guide,
                  support, and encourage you in your personal and spiritual
                  growth journey.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideUp()}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-6 text-deepPurple">
                Our Journey Together
              </h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Take a look at some of our memorable moments, outings, and
                fellowship gatherings
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={slideUp()}
                className="relative group overflow-hidden rounded-lg shadow-lg"
              >
                <img
                  src="/uploads/gallery/WhatsApp Image 2026-02-04 at 10.21.23.jpeg"
                  alt="Hadassah Fellowship Gathering"
                  className="w-full aspect-[3/2] object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold">Fellowship Gathering</h3>
                    <p className="text-sm opacity-90">
                      Monthly sisterhood meeting
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={slideUp(0.1)}
                className="relative group overflow-hidden rounded-lg shadow-lg"
              >
                <img
                  src="/uploads/gallery/WhatsApp Image 2026-02-04 at 10.21.26.jpeg"
                  alt="Hadassah Prayer Circle"
                  className="w-full aspect-[3/2] object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold">Prayer Circle</h3>
                    <p className="text-sm opacity-90">
                      United in prayer and worship
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={slideUp(0.2)}
                className="relative group overflow-hidden rounded-lg shadow-lg"
              >
                <img
                  src="/uploads/gallery/WhatsApp Image 2026-02-04 at 10.21.27.jpeg"
                  alt="Hadassah Bible Study"
                  className="w-full aspect-[3/2] object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold">Bible Study</h3>
                    <p className="text-sm opacity-90">
                      Growing in God's Word together
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={slideUp(0.3)}
                className="relative group overflow-hidden rounded-lg shadow-lg"
              >
                <img
                  src="/uploads/gallery/WhatsApp Image 2026-02-04 at 10.21.28.jpeg"
                  alt="Hadassah Community Outreach"
                  className="w-full aspect-[3/2] object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold">Community Outreach</h3>
                    <p className="text-sm opacity-90">
                      Serving our local community
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideUp(0.6)}
              className="text-center mt-12"
            >
              <p className="text-lg text-gray-600 mb-6">
                Want to see more of our community in action? Visit our main
                gallery page.
              </p>
              <a href="/gallery" className="btn-outline">
                View Full Gallery
              </a>
            </motion.div>
          </div>
        </section>

        {/* Meeting Times Section */}
        <section className="py-20 bg-lightLilac">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={slideUp()}
              >
                <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-8 text-deepPurple">
                  Join Us
                </h2>
                <p className="text-xl text-gray-700 leading-relaxed mb-8">
                  Whether you're new to faith or have been walking with Christ
                  for years, Hadassah welcomes you with open arms. Come as you
                  are and discover the joy of sisterhood in Christ.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-12 h-12 shrink-0 rounded-full bg-lilac bg-opacity-20 flex items-center justify-center mr-4">
                      <Calendar className="w-6 h-6 text-deepPurple" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-montserrat font-semibold text-deepPurple mb-2">
                        Prayer Meeting
                      </h3>
                      <p className="text-gray-600">
                        Every Friday from 7:00 PM – 7:30 PM via WhatsApp
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <a href="/contact" className="btn-primary">
                    Get Connected
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={slideUp(0.2)}
                className="relative"
              >
                <img
                  src="/uploads/gallery/WhatsApp Image 2026-02-04 at 10.21.26.jpeg"
                  alt="Women praying together"
                  className="rounded-lg shadow-xl w-full"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-deepPurple text-white">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={slideUp()}
            >
              <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-6">
                Ready to Be a Part of Hadassah?
              </h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto">
                Join a community of women who are passionate about growing in
                faith, building relationships, and making a difference in the
                world around them, for such a time as this.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/contact" className="btn-primary">
                  Contact Us
                </a>
                <a href="/about" className="btn-outline-white">
                  Learn More About Our Church
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Hadassah;
