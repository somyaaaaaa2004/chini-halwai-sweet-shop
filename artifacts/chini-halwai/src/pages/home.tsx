import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ThreeHero } from "@/components/ThreeHero";
import { ProductCard } from "@/components/ProductCard";
import { useGetFeaturedProducts } from "@workspace/api-client-react";
import { products as staticProducts } from "@/data/products";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Heart, Award, Clock } from "lucide-react";
import shopImage from "@assets/WhatsApp_Image_2026-04-08_at_4.58.55_PM_(1)_1775665025198.jpeg";
import heroImage from "@assets/image_430x256_687df46993b31_1775667953916.jpg";
import ladooCollage from "@assets/58f5a7da-2b2c-47bc-bc0f-21209af84abd_1775667834759.png";
import barfiImage from "@assets/Kaju-Elaichi-Barfi-1-Phablet_1775668636179.jpg";
import kajuImage from "@assets/61uYpZD-0kL_1775668505574.jpg";
import namkeenImage from "@assets/og-1532719689_1775668587134.jpg";
import giftBoxImage from "@assets/81wgTNxgecL_1775668496274.jpg";

export default function Home() {
  const { data: featuredData, isLoading } = useGetFeaturedProducts();
  const fallbackFeatured = staticProducts.filter((p) => p.featured).slice(0, 4);
  const nestedFeatured =
    typeof featuredData === "object" &&
    featuredData !== null &&
    "products" in featuredData &&
    Array.isArray((featuredData as { products?: unknown }).products)
      ? (featuredData as { products: typeof fallbackFeatured }).products
      : null;
  const featured = Array.isArray(featuredData)
    ? featuredData
    : nestedFeatured ?? fallbackFeatured;

  const categories = [
    {
      name: "Ladoo",
      image: ladooCollage,
      desc: "50+ varieties",
      color: "from-orange-500/50",
      objectPos: "center",
    },
    {
      name: "Barfi",
      image: barfiImage,
      desc: "45+ varieties",
      color: "from-yellow-500/40",
      objectPos: "center",
    },
    {
      name: "Kaju",
      image: kajuImage,
      desc: "45+ varieties",
      color: "from-amber-400/40",
      objectPos: "center top",
    },
    {
      name: "Namkeen",
      image: namkeenImage,
      desc: "51+ varieties",
      color: "from-yellow-600/40",
      objectPos: "center",
    },
    {
      name: "Gift Box",
      image: giftBoxImage,
      desc: "50+ collections",
      color: "from-purple-500/40",
      objectPos: "center",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* ── HERO SECTION with full-screen background ── */}
      <section className="relative h-[92vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background image layer */}
        <div className="absolute inset-0 -z-20">
          <img
            src={heroImage}
            alt="Chini Halwai Sweet Shop"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Multi-layer gradient overlay for readability */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/35 to-black/70" />
        {/* Subtle blur to push image back */}
        <div className="absolute inset-0 -z-10 backdrop-blur-[1.5px]" />

        {/* Floating sweets canvas on top */}
        <ThreeHero />

        {/* Hero content */}
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="max-w-3xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mb-5 inline-block bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/30"
            >
              <span className="text-amber-200 font-semibold tracking-widest uppercase text-sm drop-shadow">
                Authentic Taste of Morena
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight drop-shadow-lg mb-4">
              <span className="text-amber-300 block mb-1 drop-shadow-md">Chini Halwai</span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="text-3xl md:text-5xl text-white/90 font-normal italic"
              >
                Since 1983
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium drop-shadow"
            >
              Experience the richness of tradition with every bite. Handcrafted sweets made with pure ghee and generations of love.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button
                asChild
                size="lg"
                className="text-lg px-8 py-6 rounded-full bg-amber-500 hover:bg-amber-400 text-white shadow-2xl shadow-amber-500/40 border-none font-bold"
              >
                <Link href="/products">Shop Sweets Now</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 rounded-full bg-white/15 backdrop-blur-md border-white/40 text-white hover:bg-white/25 font-semibold"
              >
                <Link href="/about">Our Heritage</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 z-10"
        >
          <div className="w-[30px] h-[50px] rounded-full border-2 border-white/50 flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/70 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ── TRUST BADGES ── */}
      <section className="py-12 bg-white/80 border-y border-border/30 backdrop-blur-md relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: Star, title: "Premium Quality", desc: "Finest ingredients" },
              { icon: Heart, title: "Made with Love", desc: "Authentic recipes" },
              { icon: Award, title: "Legacy Brand", desc: "Serving since 1983" },
              { icon: Clock, title: "Fresh Every Day", desc: "Prepared daily" },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3 shadow-sm">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-foreground mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SHOP CATEGORIES (circular with real images) ── */}
      <section className="py-24 bg-background relative z-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">Discover Our Specialties</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              From melt-in-mouth barfis to crispy namkeens, explore our wide range of traditional delights.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {categories.map((cat, i) => (
              <Link key={cat.name} href={`/products?category=${encodeURIComponent(cat.name)}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -8, scale: 1.04 }}
                  className="flex flex-col items-center cursor-pointer group"
                  data-testid={`category-card-${cat.name.toLowerCase().replace(' ', '-')}`}
                >
                  {/* Circle image container */}
                  <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden shadow-xl border-4 border-white group-hover:border-amber-400 transition-colors duration-300 mb-4">
                    <CategoryImage src={cat.image} alt={cat.name} name={cat.name} objectPos={cat.objectPos} />
                    {/* Gradient overlay at bottom for text depth */}
                    <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-300`} />
                  </div>

                  <h3 className="font-serif font-bold text-xl text-foreground group-hover:text-primary transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">{cat.desc}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="py-24 bg-muted/30 relative z-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">Bestsellers</h2>
              <div className="w-24 h-1 bg-accent mx-0 rounded-full mb-4" />
              <p className="text-muted-foreground max-w-xl">Our most loved creations that have won hearts across generations.</p>
            </div>
            <Button asChild variant="ghost" className="hidden md:flex hover:text-primary">
              <Link href="/products">
                View All <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {isLoading ? (
              Array(4).fill(0).map((_, i) => (
                <div key={i} className="h-80 bg-gradient-to-br from-rose-100 via-amber-50 to-yellow-100 animate-pulse rounded-2xl" />
              ))
            ) : (
              featured.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))
            )}
          </div>

          <div className="mt-10 text-center md:hidden">
            <Button asChild variant="outline">
              <Link href="/products">View All Sweets</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── SHOP SHOWCASE ── */}
      <section className="py-24 relative z-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img
                  src={shopImage}
                  alt="Chini Halwai Shop Interior"
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <p className="font-serif italic text-lg opacity-90">Visit us at</p>
                    <p className="font-bold text-2xl">Station Road, Morena M.P.</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl -z-10" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Our Heritage</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
                A Legacy of Purity &amp; Taste
              </h3>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Founded in 1983 by the visionary Kishanlal Mangal Ji, Chini Halwai began as a modest sweet shop with a simple philosophy: "Never compromise on purity."
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Today, managed by Amit Mangal, we continue this golden legacy. Every laddu rolled and every barfi cut in our kitchen carries the exact same authentic taste that has been part of Morena's celebrations for over four decades.
              </p>
              <Button asChild size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8">
                <Link href="/about">Read Our Full Story</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ── Resilient category image with fallback ── */
function CategoryImage({ src, alt, name, objectPos = "center" }: { src: string; alt: string; name: string; objectPos?: string }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const fallback = `https://image.pollinations.ai/prompt/${encodeURIComponent(
    `premium indian ${name.toLowerCase()} sweet traditional festive colorful platter`
  )}?width=400&height=400&nologo=true`;

  return (
    <>
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-rose-100 animate-pulse" />
      )}
      <motion.img
        src={error ? fallback : src}
        alt={alt}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        style={{ objectPosition: objectPos }}
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        onLoad={() => setLoaded(true)}
        onError={() => { setError(true); setLoaded(true); }}
      />
    </>
  );
}
