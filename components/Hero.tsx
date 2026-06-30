"use client"

import {
    CalendarDays,
    Phone,
    Users,
    ShieldCheck,
    Clock3,
    Award,
    Heart,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { RxCross2, RxHamburgerMenu } from "react-icons/rx";

export default function Hero() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <section className="relative overflow-hidden bg-linear-to-br from-sky-50 via-white to-cyan-50">
            {/* Background Blur */}
            <div className="absolute -left-40 top-20 h-125 w-125 rounded-full bg-sky-200/30 blur-[120px]" />
            <div className="absolute right-0 top-0 h-125 w-125 rounded-full bg-cyan-200/20 blur-[120px]" />

            <div className="mx-auto max-w-screen-2xl">
                {/* Navbar */}
                <nav className="flex h-24 items-center justify-between px-6 lg:px-10">
                    <div className="flex items-center gap-2">
                        <div className="relative h-10 w-14">
                            <Image
                                src="/logo.png"
                                fill
                                alt="logo"
                            />
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-sky-700">
                                Medicare
                            </h2>

                            <p className="text-sm text-gray-500">
                                Care with Compassion
                            </p>
                        </div>
                    </div>

                    <ul className="hidden items-center gap-10 rounded-full border bg-white/70 px-8 py-4 backdrop-blur xl:flex">
                        {[
                            "Home",
                            "About",
                            "Services",
                            "Appointment",
                            "Blog",
                            "Contact",
                        ].map((item) => (
                            <li
                                key={item}
                                className="cursor-pointer font-medium text-gray-600 transition hover:text-sky-600"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>

                    <button className="rounded-full border bg-white px-6 py-3 font-medium text-sky-600 shadow-sm hidden md:flex items-center gap-1">
                        <Phone size={16} /> +91 98765 43210
                    </button>

                    {/* Hamburger */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="text-sky-700 lg:hidden text-2xl"
                    >
                        {menuOpen ? <RxCross2 /> : <RxHamburgerMenu />}
                    </button>
                </nav>

                {/* Hero */}
                <div className="grid items-center mt-5 lg:grid-cols-[45%_55%]">
                    {/* Left */}
                    <div className="pl-6 lg:pl-10">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-sky-100 px-5 py-2 text-sky-700">
                            <Heart /> Welcome to Medicare Clinic
                        </div>

                        <h1 className="text-3xl font-black leading-tight text-slate-900 md:text-5xl">
                            Compassionate
                            <br />
                            Care.
                            <span className="text-sky-600"> Healthier Lives.</span>
                        </h1>

                        <p className="mt-4 max-w-xl text-lg leading-8 text-gray-600">
                            We combine advanced medical expertise with a personal
                            touch to provide exceptional healthcare for you and your
                            family.
                        </p>

                        <div className="mt-10 flex flex-wrap gap-5">
                            <button className="flex items-center gap-3 rounded-full bg-sky-600 px-8 py-4 font-semibold text-white transition hover:bg-sky-700">
                                <CalendarDays size={20} />
                                Book Appointment
                            </button>

                            <button className="flex items-center gap-3 rounded-full border bg-white px-8 py-4 font-semibold text-sky-600 shadow-sm transition hover:bg-sky-50">
                                <Phone size={20} />
                                Call Now
                            </button>
                        </div>

                        {/* Stats */}

                        <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4 text-black">
                            <div>
                                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-sky-100">
                                    <Award className="text-sky-600" />
                                </div>

                                <h3 className="text-2xl font-bold">15+</h3>
                                <p className="text-gray-500">
                                    Years Experience
                                </p>
                            </div>

                            <div>
                                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-sky-100">
                                    <Users className="text-sky-600" />
                                </div>

                                <h3 className="text-2xl font-bold">10k+</h3>
                                <p className="text-gray-500">
                                    Happy Patients
                                </p>
                            </div>

                            <div>
                                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-sky-100">
                                    <CalendarDays className="text-sky-600" />
                                </div>

                                <h3 className="text-2xl font-bold">
                                    Same Day
                                </h3>

                                <p className="text-gray-500">
                                    Appointment
                                </p>
                            </div>

                            <div>
                                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-sky-100">
                                    <ShieldCheck className="text-sky-600" />
                                </div>

                                <h3 className="text-2xl font-bold">
                                    Safe
                                </h3>

                                <p className="text-gray-500">
                                    Modern Clinic
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right */}
                    <div className="hidden lg:block relative h-full">
                        {/* Glow */}

                        <div className="absolute h-162.5 w-162.5 rounded-full bg-sky-200/40 blur-[120px]" />
                        <div className="absolute left-0 top-0 z-20 h-full w-48 bg-linear-to-r from-sky-50 via-sky-50/60 to-transparent" />

                        <Image
                            src="/doctor.png"
                            alt="Doctor"
                            fill
                            priority
                            className="object-right"
                        />

                        {/* Floating Card */}
                        <div className="absolute bottom-10 z-50 text-black right-4 rounded-3xl bg-white p-6 shadow-2xl">
                            <div className="flex gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-100">
                                    <Clock3 className="text-sky-600" />
                                </div>

                                <div>
                                    <h4 className="font-semibold">
                                        Clinic Timings
                                    </h4>

                                    <p className="mt-2 text-gray-500">
                                        Mon - Sat : 9AM - 8PM
                                    </p>

                                    <p className="text-gray-500">
                                        Sunday : 10AM - 2PM
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Wave */}

            <svg
                className=""
                viewBox="0 0 1440 180"
                fill="none"
            >
                <path
                    d="M0 90C250 180 450 0 720 70C980 140 1180 170 1440 90V180H0V90Z"
                    fill="#EFF8FF"
                />
            </svg>
        </section>
    );
}