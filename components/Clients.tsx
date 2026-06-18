import SectionTitle from "./SectionTitle";

const clients = [
  "Healthcare",
  "Finance",
  "Retail",
  "Education",
  "Manufacturing",
  "Government",
];

export default function Clients() {
  return (
    <section id="clients" className="section">
      <SectionTitle
        title="Clients"
        text="We support organizations across industries with secure, scalable, and practical AI systems."
      />

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {clients.map((client) => (
          <article key={client} className="card">
            <h3 className="text-xl font-bold">{client}</h3>
            <p className="mt-3 text-slate-600">
              AI solutions designed for {client.toLowerCase()} teams.
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}