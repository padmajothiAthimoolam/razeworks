import SectionTitle from "./SectionTitle";

const insights = [
  "How Generative AI Improves Business Productivity",
  "Why Data Quality Matters Before AI Adoption",
  "AI Automation Ideas for Small and Medium Businesses",
];

export default function Insights() {
  return (
    <section id="insights" className="section">
      <SectionTitle
        title="Insights"
        text="Useful AI articles, technology updates, and practical business transformation ideas."
      />

      <div className="grid md:grid-cols-3 gap-6">
        {insights.map((item) => (
          <article key={item} className="card">
            <p className="text-sm font-bold text-emerald-700 mb-2">
              AI Insights
            </p>
            <h3 className="text-xl font-bold">{item}</h3>
            <p className="mt-4 text-slate-600 leading-7">
              Learn how companies can use AI safely, effectively, and profitably.
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}