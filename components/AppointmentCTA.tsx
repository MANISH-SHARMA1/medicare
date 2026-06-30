"use client";

import {
  CalendarDays,
  Clock3,
  Phone,
  Mail,
  MapPin,
  Stethoscope,
} from "lucide-react";

export default function AppointmentCTA() {
  return (
    <section className="relative overflow-hidden bg-[#F7FCFF] py-28">
      {/* Background Blur */}
      <div className="absolute -left-32 top-0 h-105 w-105 rounded-full bg-sky-200/30 blur-[140px]" />
      <div className="absolute right-0 bottom-0 h-112.5 w-112.5 rounded-full bg-cyan-200/30 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-sky-100 px-5 py-2 text-sm font-semibold text-sky-700">
            BOOK APPOINTMENT
          </span>

          <h2 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900">
            Schedule Your
            <span className="text-sky-600">
              {" "}
              Visit Today
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Book your consultation in just a few clicks. Our team
            will contact you shortly to confirm your appointment.
          </p>
        </div>

        {/* Main */}

        <div className="mt-20 grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Form */}

          <div className="rounded-[35px] border border-sky-100 bg-white/80 p-10 shadow-xl backdrop-blur-xl">
            <div className="grid gap-6 md:grid-cols-2">
              <Input placeholder="Full Name" />

              <Input placeholder="Phone Number" />

              <Input
                type="email"
                placeholder="Email Address"
              />

              <select className="rounded-2xl border border-sky-100 bg-white px-5 py-4 text-gray-600 outline-none transition focus:border-sky-400">
                <option>Select Department</option>
                <option>General Medicine</option>
                <option>Heart Care</option>
                <option>Diabetes Care</option>
                <option>Women's Health</option>
                <option>Child Care</option>
              </select>

              <Input type="date" />

              <Input type="time" />
            </div>

            <textarea
              rows={5}
              placeholder="Describe your health concern..."
              className="text-black mt-6 w-full rounded-2xl border border-sky-200 px-5 py-4 outline-none transition focus:border-sky-400"
            />

            <button className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-sky-600 py-4 font-semibold text-white transition hover:bg-sky-700">
              <CalendarDays size={20} />
              Book Appointment
            </button>
          </div>

          {/* Right Side */}

          <div className="space-y-6">
            <InfoCard
              icon={<Clock3 />}
              title="Clinic Hours"
              text="Monday - Saturday 9:00 AM - 8:00 PM"
            />

            <InfoCard
              icon={<Phone />}
              title="Emergency Contact"
              text="+91 98765 43210"
            />

            <InfoCard
              icon={<Mail />}
              title="Email"
              text="info@medicare.com"
            />

            <InfoCard
              icon={<MapPin />}
              title="Clinic Address"
              text="123 Healthcare Avenue,
New Delhi"
            />

            <div className="rounded-[35px] bg-linear-to-r from-sky-600 to-cyan-500 p-8 text-white shadow-xl">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-white/20 p-4">
                  <Stethoscope />
                </div>

                <div>
                  <h3 className="text-2xl font-bold">
                    Same-Day Appointments
                  </h3>

                  <p className="mt-2 text-sky-100">
                    Available for urgent consultations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Input({
  type = "text",
  placeholder,
}: {
  type?: string;
  placeholder?: string;
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="text-black rounded-2xl border border-sky-200 bg-white px-5 py-4 outline-none transition focus:border-sky-400"
    />
  );
}

function InfoCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-5 rounded-[30px] border border-sky-100 bg-white/80 p-6 shadow-lg backdrop-blur-xl">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
        {icon}
      </div>

      <div>
        <h3 className="font-semibold text-slate-900">
          {title}
        </h3>

        <p className="mt-2 whitespace-pre-line text-gray-600">
          {text}
        </p>
      </div>
    </div>
  );
}