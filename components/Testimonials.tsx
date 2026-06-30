import Image from "next/image";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Emily Johnson",
    image: "/doctor.png",
    role: "Heart Care Patient",
    review:
      "Dr. Sarah is incredibly compassionate and professional. She patiently explained every step of my treatment, making me feel completely comfortable.",
  },
  {
    name: "Michael Brown",
    image: "/doctor.png",
    role: "Diabetes Patient",
    review:
      "The entire clinic staff was welcoming and supportive. My health has improved tremendously under Dr. Sarah's care.",
  },
  {
    name: "Sophia Wilson",
    image: "/doctor.png",
    role: "General Consultation",
    review:
      "Excellent experience from appointment booking to consultation. The clinic is modern, clean, and very well managed.",
  },
  {
    name: "David Miller",
    image: "/doctor.png",
    role: "Routine Checkup",
    review:
      "Highly recommended! Professional treatment, minimal waiting time, and genuine concern for patients' well-being.",
  },
  {
    name: "Olivia Davis",
    image: "/doctor.png",
    role: "Women's Health",
    review:
      "Dr. Sarah made me feel heard and cared for. I truly appreciate her expertise and kindness throughout my treatment.",
  },
  {
    name: "James Anderson",
    image: "/doctor.png",
    role: "Preventive Care",
    review:
      "One of the best healthcare experiences I've ever had. The attention to detail and personalized advice were exceptional.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#F8FCFF] py-28">

      {/* Background Glow */}

      <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-sky-100 blur-[140px]" />

      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-cyan-100 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="rounded-full bg-sky-100 px-5 py-2 text-sm font-semibold text-sky-700">
            PATIENT TESTIMONIALS
          </span>

          <h2 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900">
            What Our
            <span className="text-sky-600">
              {" "}
              Patients Say
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Trusted by thousands of patients for compassionate care,
            accurate diagnosis, and exceptional medical service.
          </p>

        </div>

        {/* Cards */}

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-[30px] border border-sky-100 bg-white/80 p-8 backdrop-blur-xl shadow-sm transition duration-500 hover:-translate-y-3 hover:shadow-2xl"
            >

              {/* Quote */}

              <div className="absolute right-8 top-8 text-sky-100">
                <Quote size={70} strokeWidth={1.3} />
              </div>

              {/* Stars */}

              <div className="mb-6 flex gap-1">

                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}

              </div>

              {/* Review */}

              <p className="relative z-10 leading-8 text-gray-600">
                "{item.review}"
              </p>

              {/* User */}

              <div className="mt-8 flex items-center gap-4">

                <Image
                  src={item.image}
                  alt={item.name}
                  width={65}
                  height={65}
                  className="rounded-full object-cover"
                />

                <div>

                  <h3 className="font-semibold text-slate-900">
                    {item.name}
                  </h3>

                  <p className="text-sm text-sky-600">
                    {item.role}
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}