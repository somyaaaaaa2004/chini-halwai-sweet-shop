import { motion } from "framer-motion";
import founderImage from "@assets/WhatsApp_Image_2026-04-08_at_4.58.55_PM_1775665019510.jpeg";
import shopImage from "@assets/WhatsApp_Image_2026-04-08_at_4.58.55_PM_(1)_1775665025198.jpeg";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-24 bg-primary/10 overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-6"
          >
            Our Story
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-accent mx-auto rounded-full mb-8"
          />
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            A legacy of sweetness, handcrafted with love in Morena since 1983.
          </motion.p>
        </div>
      </section>

      {/* Founder Memorial Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16 max-w-6xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:w-2/5"
            >
              <div className="relative p-4 bg-white shadow-xl rounded-sm">
                <img 
                  src={founderImage} 
                  alt="Late Shri Kishanlal Mangal Ji" 
                  className="w-full aspect-[3/4] object-cover grayscale-[20%] sepia-[10%] border border-border"
                />
                <div className="absolute inset-x-0 bottom-10 text-center">
                  <div className="inline-block bg-white/90 backdrop-blur-sm px-6 py-3 shadow-lg border border-border/50 rounded-sm">
                    <h3 className="font-serif font-bold text-xl">Late Shri Kishanlal Mangal Ji</h3>
                    <p className="text-sm text-muted-foreground italic">Founder (1983)</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-3/5"
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">The Visionary Behind the Sweetness</h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  In 1983, Shri Kishanlal Mangal Ji opened the doors of Chini Halwai with a singular vision: to create sweets that carried the authentic, unadulterated taste of tradition. He believed that making mithai was not just a business, but an art form that required pure ingredients and a pure heart.
                </p>
                <p>
                  He perfected recipes that have now become the hallmark of our brand. His dedication to quality meant that every batch of ladoos or barfis was inspected personally before making it to the display counter.
                </p>
                <p className="font-medium text-foreground border-l-4 border-primary pl-6 py-2 bg-primary/5 rounded-r-lg">
                  "Our sweets are not just food, they are an essential part of our customers' celebrations and joy. We must honor that trust." 
                  <span className="block mt-2 text-sm italic">— Shri Kishanlal Mangal Ji</span>
                </p>
                <p>
                  Today, under the careful guidance of <strong>Amit Mangal</strong>, we carry forward this golden legacy. We haven't changed the recipes, we haven't compromised on the quality of our ghee, and we certainly haven't forgotten the principles that built Chini Halwai.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Shop */}
      <section className="py-24 bg-card/50 border-y border-border/50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-border/50">
                <img 
                  src={shopImage} 
                  alt="Chini Halwai Shop" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">Our Iconic Shop</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Located in the heart of Morena, our shop is a landmark for sweet lovers. The aroma of pure desi ghee, the vibrant colors of freshly made sweets, and the warmth of our staff create an experience that keeps generations of families coming back.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-4 p-4 bg-background rounded-2xl shadow-sm border border-border/50">
                  <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Location</h4>
                    <p className="text-sm text-muted-foreground">Station Road, Morena<br/>Madhya Pradesh</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-background rounded-2xl shadow-sm border border-border/50">
                  <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Contact</h4>
                    <p className="text-sm text-muted-foreground">+91 94251-21297<br/>+91 6266432105</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-background rounded-2xl shadow-sm border border-border/50">
                  <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Hours</h4>
                    <p className="text-sm text-muted-foreground">Mon - Sun<br/>8:00 AM - 10:00 PM</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 p-4 bg-background rounded-2xl shadow-sm border border-border/50">
                  <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Email</h4>
                    <p className="text-sm text-muted-foreground">contact@chinihalwai.com</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[400px] w-full bg-muted relative">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14285.594614210411!2d77.9942!3d26.5028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3974240000000001%3A0x123456789abcdef!2sStation%20Road%2C%20Morena%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Chini Halwai Location Map"
          className="absolute inset-0 grayscale contrast-125 opacity-80 mix-blend-multiply"
        ></iframe>
      </section>
    </div>
  );
}
