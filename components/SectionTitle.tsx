type Props = {
  title: string;
  text: string;
};

export default function SectionTitle({ title, text }: Props) {
  return (
    <div className="grid md:grid-cols-2 gap-8 items-end mb-10">
      <h2 className="text-4xl font-black">{title}</h2>
      <p className="text-slate-600 leading-7">{text}</p>
    </div>
  );
}