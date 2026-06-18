import SectionTitle from "./SectionTitle";

const services = [
  {
    title: "AI Strategy & Consulting",
    text: "We identify AI opportunities, plan roadmaps, and align technology with business goals.",
  },
  {
    title: "Custom AI Software",
    text: "We build AI-powered web apps, copilots, chatbots, recommendation engines, and workflow tools.",
  },
  {
    title: "Generative AI Solutions",
    text: "We create LLM-powered assistants, document intelligence tools, and enterprise knowledge systems.",
  },
  {
    title: "Data Engineering",
    text: "We design clean data platforms, dashboards, analytics systems, and reporting pipelines.",
  },
  {
    title: "Automation Systems",
    text: "We automate repetitive business tasks using AI, APIs, and intelligent workflow engines.",
  },
  {
    title: "MLOps & AI Support",
    text: "We monitor AI models, improve reliability, manage deployments, and provide long-term support.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <SectionTitle
        title="Services"
        text="End-to-end AI development services for startups, enterprises, and growing businesses."
      />

      <div className="grid md:grid-cols-3 gap-6">
        {services.map((service) => (
          <article key={service.title} className="card">
            <h3 className="text-xl font-bold mb-3">{service.title}</h3>
            <p className="text-slate-600 leading-7">{service.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}