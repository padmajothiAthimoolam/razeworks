import SectionTitle from "./SectionTitle";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <SectionTitle
        title="Contact Us"
        text="Tell us about your AI software idea, automation goal, or business challenge."
      />

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-2xl font-bold mb-4"></h3>
          <p className="text-slate-600 leading-7">
            Toronto, Ontario, Canada
            <br />
            Email: bharathivellapandian@razeworks.com
            <br />
            Phone: +1 6478060678
          </p>
        </div>

        <form className="card space-y-4">
          <input className="w-full border rounded-lg p-3" placeholder="Full Name" />
          <input className="w-full border rounded-lg p-3" placeholder="Email" />
          <input className="w-full border rounded-lg p-3" placeholder="Company" />
          <textarea
            className="w-full border rounded-lg p-3 h-32"
            placeholder="Project Details"
          />
          <button type="button" className="btn-dark">
            Send Inquiry
          </button>
        </form>
      </div>
    </section>
  );
}