import Link from "next/link";
import {
    Hospital,
    Phone,
    Mail,
    MapPin,
    Clock3,
    HeartHandshake,
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

export default function Footer() {
    return (
        <footer className="relative overflow-hidden bg-slate-950 text-white">
            {/* Heartbeat Line */}
            
            <div className="absolute top-0 left-0 w-full overflow-hidden">
                <svg
                    viewBox="0 0 1440 80"
                    className="h-20 w-full"
                    preserveAspectRatio="none"
                >
                    {/* Background line */}
                    <path
                        d="
        M0 40
        H180
        L210 40
        L235 20
        L260 60
        L285 10
        L315 70
        L345 40
        H1440
      "
                        fill="none"
                        stroke="rgb(56 189 248 / 0.15)"
                        strokeWidth="2"
                    />

                    {/* Animated heartbeat */}
                    <path
                        d="
        M0 40
        H180
        L210 40
        L235 20
        L260 60
        L285 10
        L315 70
        L345 40
        H1440
      "
                        fill="none"
                        stroke="#38BDF8"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray="1800"
                        strokeDashoffset="1800"
                    >
                        <animate
                            attributeName="stroke-dashoffset"
                            values="1800;0"
                            dur="4s"
                            repeatCount="indefinite"
                        />
                    </path>
                </svg>
            </div>
            
            {/* Background Glow */}
            <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-sky-600/10 blur-[140px]" />
            <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />

            <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-20">
                <div className="grid gap-14 lg:grid-cols-4">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-3">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-600">
                                <Hospital className="text-white" />
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold">Medicare</h2>
                                <p className="text-slate-400 text-sm">
                                    Care with Compassion
                                </p>
                            </div>
                        </div>

                        <p className="mt-6 leading-8 text-slate-400">
                            Delivering compassionate healthcare with advanced medical
                            expertise, modern technology, and patient-first care for over
                            15 years.
                        </p>

                        <div className="mt-8 flex gap-4">
                            {[FaFacebookF, FaInstagram, BsTwitterX, FaLinkedinIn].map((Icon, i) => (
                                <button
                                    key={i}
                                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 border border-white/10 transition hover:bg-sky-600"
                                >
                                    <Icon size={18} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-semibold">Quick Links</h3>

                        <ul className="mt-6 space-y-4">
                            {[
                                "Home",
                                "About Us",
                                "Our Services",
                                "Meet the Doctor",
                                "Testimonials",
                                "Contact",
                            ].map((item) => (
                                <li key={item}>
                                    <Link
                                        href="#"
                                        className="text-slate-400 transition hover:text-sky-400"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-xl font-semibold">
                            Our Services
                        </h3>

                        <ul className="mt-6 space-y-4">
                            {[
                                "General Medicine",
                                "Heart Care",
                                "Diabetes Care",
                                "Child Care",
                                "Women's Health",
                                "Preventive Checkups",
                            ].map((item) => (
                                <li
                                    key={item}
                                    className="flex items-center gap-3 text-slate-400"
                                >
                                    <HeartHandshake
                                        size={16}
                                        className="text-sky-500"
                                    />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-xl font-semibold">
                            Contact Info
                        </h3>

                        <div className="mt-6 space-y-6">
                            <div className="flex gap-4">
                                <Phone className="mt-1 text-sky-400" />
                                <div>
                                    <p className="font-medium">Phone</p>
                                    <p className="text-slate-400">
                                        +91 98765 43210
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <Mail className="mt-1 text-sky-400" />
                                <div>
                                    <p className="font-medium">Email</p>
                                    <p className="text-slate-400">
                                        info@medicare.com
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <MapPin className="mt-1 text-sky-400" />
                                <div>
                                    <p className="font-medium">Address</p>
                                    <p className="text-slate-400">
                                        123 Healthcare Avenue
                                        <br />
                                        New Delhi, India
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <Clock3 className="mt-1 text-sky-400" />
                                <div>
                                    <p className="font-medium">
                                        Clinic Hours
                                    </p>
                                    <p className="text-slate-400">
                                        Mon - Sat: 9 AM – 8 PM
                                        <br />
                                        Sun: 10 AM – 2 PM
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="my-10 h-px bg-white/10" />

                {/* Bottom */}
                <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-slate-400 md:flex-row">
                    <p>
                        © {new Date().getFullYear()} Medicare. All Rights Reserved.
                    </p>

                    <div className="flex gap-6">
                        <Link
                            href="#"
                            className="hover:text-sky-400 transition"
                        >
                            Privacy Policy
                        </Link>

                        <Link
                            href="#"
                            className="hover:text-sky-400 transition"
                        >
                            Terms of Service
                        </Link>

                        <Link
                            href="#"
                            className="hover:text-sky-400 transition"
                        >
                            Sitemap
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}