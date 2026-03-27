import Navigation from "@/components/Navigation";
import ProductCard from "@/components/ProductCard";
import AppSection from "@/components/AppSection";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-coffee-50">
      <Navigation />

      {/* ==================== HERO SECTION ==================== */}
      <section
        id="home"
        className="relative min-h-screen flex items-center overflow-hidden pt-20"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-cream-50 via-cream-100 to-coffee-100" />

        {/* Decorative blurred circles */}
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-coffee-200/30 blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-cream-300/20 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Left Content */}
            <div className="flex-1 text-center lg:text-left animate-fade-in-up">
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-coffee-900 leading-tight mb-6">
                Coffee
                <br />
                <span className="text-gradient">The Best For You</span>
              </h1>
              <button className="bg-coffee-800 text-cream-50 px-8 py-4 rounded-full text-sm font-semibold hover:bg-coffee-700 transition-all duration-300 hover:shadow-xl hover:shadow-coffee-800/30 hover:-translate-y-1 mb-10">
                View Menu
              </button>

              {/* Coffee type icons */}
              <div className="flex items-center gap-6 justify-center lg:justify-start">
                {["Espresso", "Latte", "Mocha", "Drip"].map((type) => (
                  <div
                    key={type}
                    className="w-12 h-12 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
                    title={type}
                  >
                    <svg
                      className="w-5 h-5 text-coffee-700"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M2,21V19H20V21H2M20,8V5H18V8H20M20,3A2,2 0 0,1 22,5V8A2,2 0 0,1 20,10H18V13A4,4 0 0,1 14,17H8A4,4 0 0,1 4,13V3H20M16,5H6V13A2,2 0 0,0 8,15H14A2,2 0 0,0 16,13V5Z" />
                    </svg>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content — Hero Image */}
            <div className="flex-1 relative flex justify-center animate-scale-in">
              <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] animate-float">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-coffee-200/40 to-cream-300/30 blur-2xl scale-110" />
                <Image
                  src="/Cappuccinoo.png"
                  alt="Premium latte art coffee cup"
                  fill
                  className="object-contain drop-shadow-2xl relative z-10"
                  sizes="(max-width: 768px) 300px, 400px"
                  priority
                />
              </div>
              {/* Floating coffee beans decorations */}
              <div className="absolute top-10 right-0 w-4 h-4 rounded-full bg-coffee-600/40 animate-float" style={{ animationDelay: "1s" }} />
              <div className="absolute bottom-20 right-10 w-3 h-3 rounded-full bg-coffee-500/30 animate-float" style={{ animationDelay: "3s" }} />
              <div className="absolute top-40 left-0 w-2 h-2 rounded-full bg-coffee-400/50 animate-float" style={{ animationDelay: "2s" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== PRODUCTS SECTION ==================== */}
      <section id="menu" className="py-24 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-cream-100/50 to-cream-50/30" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-start gap-16">
            {/* Product Cards */}
            <div className="flex-1 flex flex-col sm:flex-row gap-8 justify-center">
              <ProductCard
                name="Americano"
                description="100% Natural Arabica or Robusta. 33 ml cup."
                price="$2.50"
                image="/black (2).png"
              />
              <ProductCard
                name="Cappuccino"
                description="Coffee: 50%, milk: 50%. 200 ml."
                price="$2.50"
                image="/Cappuccinoo.png"
              />
            </div>

            {/* Feature text */}
            <div className="flex-1 max-w-md">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-coffee-900 mb-4 leading-snug">
                Lorem Ipsum is simply dummy text of
              </h2>
              <p className="text-coffee-500 text-sm leading-relaxed mb-6">
                Lorem ipsum is simply dummy text of the printing and
                typesetting industry. Lorem Ipsum has been the industry&apos;s
                standard dummy text ever since the 1500s.
              </p>
              <button className="border-2 border-coffee-700 text-coffee-700 px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-coffee-700 hover:text-cream-50 transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== ABOUT / INFO SECTION ==================== */}
      <section id="about" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-coffee-100/40 via-cream-100/30 to-coffee-50/50" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Left text */}
            <div className="flex-1">
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-coffee-900 mb-6 leading-tight">
                Lorem Ipsum is simply dummy text of the printing and
                typesetting industry.
              </h2>
              <p className="text-coffee-500 text-sm leading-relaxed mb-8 max-w-lg">
                Lorem ipsum is simply dummy text of the printing and
                typesetting industry. Lorem Ipsum has been the industry&apos;s
                standard dummy text ever since the 1500s, when an unknown
                printer took a galley of type and scrambled it to make a type
                specimen book.
              </p>
              <button className="bg-coffee-800 text-cream-50 px-7 py-3 rounded-full text-sm font-semibold hover:bg-coffee-700 transition-all duration-300 hover:shadow-lg hover:shadow-coffee-800/25 hover:-translate-y-0.5">
                Learn More
              </button>
            </div>

            {/* Right — featured coffee with price tag */}
            <div className="flex-1 relative flex justify-center">
              <div className="relative">
                {/* Price badge */}
                <div className="absolute -top-4 -right-4 z-20 glass-strong rounded-2xl px-5 py-3 shadow-lg">
                  <span className="font-serif text-2xl font-bold text-coffee-900">
                    $2.50
                  </span>
                </div>

                {/* Coffee image */}
                <div className="w-[280px] h-[280px] md:w-[360px] md:h-[360px] rounded-full overflow-hidden border-4 border-white/30 shadow-2xl shadow-coffee-400/20 relative animate-float">
                  <Image
                    src="/coffe.png"
                    alt="Featured Cappuccino"
                    fill
                    className="object-cover"
                    sizes="360px"
                  />
                </div>

                {/* Decorative dots */}
                <div className="absolute -bottom-4 -left-4 w-8 h-8 rounded-full bg-coffee-300/40" />
                <div className="absolute top-1/2 -right-8 w-5 h-5 rounded-full bg-coffee-500/20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== APP SECTION ==================== */}
      <AppSection />

      {/* ==================== RESERVE A TABLE ==================== */}
      <section id="contact" className="py-24 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-cream-50 to-cream-100/60" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-coffee-500 text-xs tracking-[3px] uppercase font-medium mb-3 block">
            Let&apos;s Talk
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-coffee-900 mb-4">
            Want to Reserve a Table?
          </h2>
          <p className="text-coffee-500 text-sm leading-relaxed mb-8 max-w-2xl mx-auto">
            Lorem ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry&apos;s standard dummy
            text ever since the 1500s, when an unknown printer took a galley
            of type and scrambled it to make a type specimen book.
          </p>
          <button className="bg-coffee-800 text-cream-50 px-8 py-4 rounded-full text-sm font-semibold hover:bg-coffee-700 transition-all duration-300 hover:shadow-xl hover:shadow-coffee-800/30 hover:-translate-y-1">
            Contact Now
          </button>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <Footer />
    </main>
  );
}
