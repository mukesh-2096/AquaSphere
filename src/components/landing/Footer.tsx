import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-14 text-[#0B2545]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-white p-1">
                <Image
                  src="/logo.png"
                  alt="AquaSphere logo"
                  width={32}
                  height={32}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="font-heading text-xl font-extrabold tracking-tight text-[#0B2545]">
                AquaSphere
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              Empowering aquaculture through technology, transparency and smarter decisions.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 md:col-span-7">
            <div>
              <h3 className="font-heading text-xs font-bold tracking-wider text-slate-400 uppercase">
                Platform
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-slate-600">
                <li>
                  <a href="#features" className="hover:text-[#0891B2]">
                    Features
                  </a>
                </li>
                <li>
                  <Link href="/marketplace" className="hover:text-[#0891B2]">
                    Marketplace
                  </Link>
                </li>
                <li>
                  <Link href="/register?role=farmer" className="hover:text-[#0891B2]">
                    For Farmers
                  </Link>
                </li>
                <li>
                  <Link href="/register?role=buyer" className="hover:text-[#0891B2]">
                    For Buyers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-xs font-bold tracking-wider text-slate-400 uppercase">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-slate-600">
                <li>
                  <a href="#about" className="hover:text-[#0891B2]">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-[#0891B2]">
                    Our Mission
                  </a>
                </li>
                <li>
                  <Link href="/register" className="hover:text-[#0891B2]">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-xs font-bold tracking-wider text-slate-400 uppercase">
                Resources
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-slate-600">
                <li>
                  <a href="#simulator" className="hover:text-[#0891B2]">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#home" className="hover:text-[#0891B2]">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#home" className="hover:text-[#0891B2]">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <span>© 2026 AquaSphere.</span>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 font-semibold text-[#0B2545] transition hover:text-[#0891B2]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
