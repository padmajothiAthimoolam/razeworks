  import SectionTitle from "./SectionTitle";

  const jobs = [
    "AI Engineer",
    "Machine Learning Engineer",
    "Full Stack Developer",
    "Data Scientist",
    "Cloud Solutions Architect",
  ];

  export default function Careers() {
    return (
      <section id="careers" className="section">
        <SectionTitle
          title="Careers"
          text="Join our team and build AI software that solves real business problems."
        />

        <div className="grid md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-2xl font-bold mb-4">Why Work With Us?</h3>
            <ul className="space-y-3 text-slate-600">
              <li>Flexible work environment</li>
              <li>AI research and learning culture</li>
              <li>Modern technology projects</li>
              <li>Growth opportunities</li>
            </ul>
          </div>

        <div className="card">
          <h3 className="text-2xl font-bold mb-4">Open Roles</h3>

          <div className="space-y-3">
            {jobs.map((job) => (
              <div
                key={job}
                className="border border-slate-200 rounded-lg p-4 font-semibold hover:border-blue-500 transition"
              >
                {job}
              </div>
            ))}
          </div>

          {/* Careers Email */}
          <div className="mt-8 pt-6 border-t border-slate-200">
            <h4 className="font-bold text-lg mb-2">
              Don't see a suitable role?
            </h4>

            <p className="text-slate-600">
              We're always looking for exceptional talent in AI, software engineering,
              data science, cloud technologies, and product development.
            </p>

            <a
              href="mailto:careers@razeworks.com"
              className="inline-flex items-center mt-4 text-blue-600 font-semibold hover:text-blue-800"
            >
              careers@razeworks.com
            </a>
          </div>
        </div>
        </div>
      </section>
    );
  }