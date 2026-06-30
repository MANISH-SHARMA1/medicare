import {
  HeartPulse,
  Stethoscope,
  Baby,
  Activity,
  ShieldPlus,
  Sparkles,
} from "lucide-react";

const specialties = [
  {
    title: "General Medicine",
    description:
      "Comprehensive diagnosis and treatment for everyday health concerns.",
    icon: Stethoscope,
  },
  {
    title: "Diabetes Care",
    description:
      "Personalized diabetes management and long-term wellness planning.",
    icon: Activity,
  },
  {
    title: "Heart Health",
    description:
      "Preventive cardiology, heart screening, and lifestyle guidance.",
    icon: HeartPulse,
  },
  {
    title: "Child Care",
    description:
      "Gentle pediatric care focused on your child's healthy growth.",
    icon: Baby,
  },
  {
    title: "Women's Health",
    description:
      "Dedicated healthcare services tailored to every stage of life.",
    icon: Sparkles,
  },
  {
    title: "Preventive Checkups",
    description:
      "Regular health screenings to detect and prevent illness early.",
    icon: ShieldPlus,
  },
];

export default function Specialties() {
  return (
    <section className="relative overflow-hidden bg-[#F7FCFF] py-24">
      {/* Background Glow */}
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-sky-200/30 blur-[120px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-cyan-200/30 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full bg-sky-100 px-5 py-2 text-sm font-semibold text-sky-700">
            Our Medical Expertise
          </span>

          <h2 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
            Our <span className="text-sky-600">Specialties</span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-600">
            Delivering compassionate, evidence-based healthcare with modern
            medical technology and experienced specialists.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {specialties.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-sky-100 bg-white/80 p-8 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-sky-200 hover:shadow-2xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-sky-100 to-cyan-100 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-8 w-8 text-sky-600" />
                </div>

                <h3 className="mt-6 text-2xl font-semibold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {item.description}
                </p>

                <button className="mt-8 flex items-center gap-2 font-semibold text-sky-600 transition-all group-hover:gap-3">
                  Learn More
                  <span>→</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}