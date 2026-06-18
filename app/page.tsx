import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Insights from "@/components/Insights";
import Careers from "@/components/Careers";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <section id="about" className="section">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl font-black mb-5">About Razeworks</h2>
              <p className="text-slate-600 leading-8">
                Razeworks is an AI software development company helping
                businesses build intelligent applications, automate workflows,
                modernize data systems, and launch scalable AI products.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="card">
                <strong>Outcome-focused AI development</strong>
              </div>
              <div className="card">
                <strong>Secure and scalable architecture</strong>
              </div>
              <div className="card">
                <strong>Business automation with measurable results</strong>
              </div>
            </div>
          </div>
        </section>

        <Services />
        <Insights />
        <Careers />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </>
  );
}