import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ImageGrid from "@/components/ImageGrid";
import Metrics from "@/components/Metrics";
import Marquee from "@/components/Marquee";
import Works from "@/components/Works";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ImageGrid />
      <Metrics />
      <Marquee text="Design • Strategy • Innovation • Experience •" />
      <Works />
      
      {/* Services Section Placeholder */}
      <section id="services" className="py-32 bg-black text-white px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-4xl md:text-7xl font-bold tracking-tighter uppercase mb-12">
                What we do best
              </h2>
              <p className="text-white/60 text-lg md:text-xl font-medium leading-relaxed max-w-md">
                We bridge the gap between imagination and reality, crafting digital products that push boundaries.
              </p>
            </div>
            <div className="space-y-12">
              {[
                { title: 'Brand Identity', desc: 'Defining the soul of your brand through visual storytelling.' },
                { title: 'Digital Design', desc: 'Crafting user-centric interfaces that are as beautiful as they are functional.' },
                { title: 'Web Development', desc: 'Building high-performance, scalable websites using the latest technologies.' },
                { title: 'Motion Graphics', desc: 'Bringing your brand to life through dynamic movement and animation.' },
              ].map((service, i) => (
                <div key={i} className="border-b border-white/10 pb-12">
                  <h3 className="text-2xl font-bold uppercase mb-4">{service.title}</h3>
                  <p className="text-white/50">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
