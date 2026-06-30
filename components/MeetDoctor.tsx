import Image from "next/image";
import {
  GraduationCap,
  BriefcaseMedical,
  BadgeCheck,
  Users,
  HeartPulse,
  ShieldCheck,
  CalendarDays,
  Phone,
  Stethoscope,
} from "lucide-react";

export default function MeetDoctor() {
  return (
    <section className="relative overflow-hidden bg-white py-32">

      {/* Background Blur */}
      <div className="absolute left-0 top-20 h-112.5 w-112.5 rounded-full bg-sky-100 blur-[140px]" />
      <div className="absolute right-0 bottom-0 h-112.5 w-112.5 rounded-full bg-cyan-100 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        <span className="mx-auto flex items-center justify-center gap-3 w-fit lg:hidden rounded-full bg-sky-100 px-6 py-3 text-sm font-semibold text-sky-700">
            <Stethoscope /> MEET THE DOCTOR
        </span>

        <h2 className="text-center lg:hidden mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-slate-900">
          Dr. Sarah Williams
        </h2>

        <p className="text-center lg:hidden mt-2 text-lg sm:text-xl lg:text-2xl text-sky-600">
          Senior Consultant Physician
        </p>

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT */}
          <div className="relative mx-auto h-190 w-full max-w-md sm:h-190 sm:max-w-lg lg:h-190 lg:max-w-none">

            {/* Blue Circle */}

            <div className="absolute left-6 top-6 h-125 w-125 rounded-full bg-linear-to-br from-sky-200 to-cyan-100 opacity-70 blur-xl" />

            {/* Rotated Card */}

            <div className="absolute left-9 sm:left-20 md:left-24 top-24 h-100 sm:h-110 md:h-140 w-80 sm:w-96 md:w-105 lg:w-87.5 xl:w-105 rotate-[-10deg] rounded-[25px] md:rounded-[50px] border border-white/70 bg-linear-to-br from-sky-100 to-cyan-50 shadow-2xl" />

            {/* Doctor */}

            <Image
              src="/dr.png"
              alt=""
              width={520}
              height={700}
              className="absolute bottom-88 sm:bottom-74 md:bottom-60 left-6 md:left-14 lg:left-10 xl:left-14 z-20"
            />

            {/* Floating Card */}

            <div className="absolute bottom-50 md:bottom-28 left-0 z-30 rounded-[30px] bg-white/80 p-6 shadow-2xl backdrop-blur-xl">

              <div className="flex items-center gap-4">

                <div className="rounded-full bg-sky-100 p-4">
                  <BriefcaseMedical className="text-sky-600" />
                </div>

                <div>
                  <h3 className="text-4xl font-bold text-sky-600">
                    15+
                  </h3>

                  <p className="text-gray-500">
                    Years of Experience
                  </p>
                </div>

              </div>

            </div>

          </div>


          {/* RIGHT */}
          <div className="-mt-48 md:-mt-20 lg:mt-0 text-center lg:text-left">

            <span className="hidden lg:inline rounded-full bg-sky-100 px-6 py-3 text-sm font-semibold text-sky-700">
              👨‍⚕️ MEET THE DOCTOR
            </span>

            <h2 className="hidden lg:block mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-slate-900">
              Dr. Sarah Williams
            </h2>

            <p className="hidden lg:block mt-2 text-lg sm:text-xl lg:text-2xl text-sky-600">
              Senior Consultant Physician
            </p>

            <p className="mt-8 text-base leading-8 sm:text-lg sm:leading-9 text-gray-600">
              Dedicated to delivering compassionate,
              evidence-based healthcare with over
              15 years of clinical experience.
              My goal is helping every patient
              achieve a healthier and happier life.
            </p>

            {/* Cards */}

            <div className="mt-10 space-y-5">

              <InfoCard
                icon={<GraduationCap />}
                title="Qualification"
                desc="MBBS, MD (General Medicine)"
              />

              <InfoCard
                icon={<BriefcaseMedical />}
                title="Experience"
                desc="15+ Years in Internal Medicine"
              />

              <InfoCard
                icon={<BadgeCheck />}
                title="Certifications"
                desc="Certified Diabetes Specialist"
              />

            </div>

            {/* Stats */}

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5">

              <StatCard
                icon={<Users />}
                number="10k+"
                text="Happy Patients"
              />

              <StatCard
                icon={<HeartPulse />}
                number="20k+"
                text="Consultations"
              />

              <StatCard
                icon={<ShieldCheck />}
                number="98%"
                text="Satisfaction"
              />

            </div>

            {/* Buttons */}

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">

              <button className="flex items-center justify-center gap-3 rounded-full bg-sky-600 px-8 py-4 font-semibold text-white transition hover:bg-sky-700">

                <CalendarDays size={20} />

                Book Appointment

              </button>

              <button className="flex items-center justify-center gap-3 rounded-full border border-sky-200 px-8 py-4 font-semibold text-sky-600 hover:bg-sky-50">

                <Phone size={20} />

                Call Now

              </button>

            </div>

            {/* Signature */}

            <h3 className="mt-10 font-serif text-3xl sm:text-5xl text-sky-700">
              Dr. Sarah Williams
            </h3>

          </div>

        </div>

      </div>

    </section>
  );
}

function InfoCard({
  icon,
  title,
  desc,
}: any) {
  return (
    <div className="flex items-start sm:items-center justify-center lg:justify-start gap-5 rounded-3xl border border-sky-100 bg-sky-50/70 p-5 backdrop-blur">

      <div className="rounded-2xl bg-white p-4 text-sky-600 shadow">
        {icon}
      </div>

      <div>

        <h3 className="font-semibold text-slate-900">
          {title}
        </h3>

        <p className="text-gray-600">
          {desc}
        </p>

      </div>

    </div>
  );
}

function StatCard({
  icon,
  number,
  text,
}: any) {
  return (
    <div className="rounded-3xl border border-sky-100 bg-white p-5 sm:p-6 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">

      <div className="mb-4 inline-flex rounded-full bg-sky-100 p-3 text-sky-600">
        {icon}
      </div>

      <h3 className="text-3xl sm:text-4xl font-bold text-sky-700">
        {number}
      </h3>

      <p className="mt-2 text-gray-500">
        {text}
      </p>

    </div>
  );
}