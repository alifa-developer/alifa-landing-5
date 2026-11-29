"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SignUpButton from "./SignUpButton";
import { User } from "@/types/User";

interface Props {
  userData: User | null;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isMobileOpen: boolean;
}
const tidyCalUrl = `https://tidycal.com/publisher`;
const NavOptionsMobile: React.FC<Props> = ({
  userData,
  setIsOpen,
  isMobileOpen,
}) => {
  // This site serves web's /landing-page at "/": use that page's white nav style, not the home (black) one.
  const pathname: string = "/landing-page";
  const [isScrolled, setIsScrolled] = useState(false);

  const bgNav =
    pathname === "/" ? "bg-black text-white" : "bg-white text-black";
  const isHome = pathname === "/" ? "" : "-black";

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`absolute left-0 w-full z-40 transition-all duration-300 lg:hidden ${
        isScrolled ? "top-0" : "top-[56px]"
      }`}
    >
      <div
        className={`fixed w-[100vw] h-[100vh] left-0 ${bgNav} z-60 bg-opacity-65`}
      ></div>
      <div
        className={`absolute top-0 inset-0 flex flex-col text-white lg:hidden transition-all duration-500 z-50 h-full ${bgNav} ${
          isMobileOpen ? "animate-slide-in" : "opacity-0"
        }`}
      >
        {userData ? (
          <div className={`p-7 ${bgNav}`}>
            <div className={`flex items-center gap-2 mb-4  z-20`}>
              <Image
                src={
                  userData?.image ||
                  (userData?.relation === "Mother"
                    ? "/navbar/default-user-female.svg"
                    : "/navbar/default-user-male.svg")
                }
                width={40}
                height={40}
                alt="User Profile"
                className="rounded-full"
              />
              <span>{userData.name}</span>
            </div>

            <nav className="flex flex-col gap-4">
              <button
                onClick={() => setIsOpen(false)}
                className="flex justify-start gap-3"
              >
                <Image
                  src={`/navbar/profile${isHome}.svg`}
                  width={20}
                  height={20}
                  alt="User Profile"
                  className=""
                />
                <Link href="/my-account" className="text-lg">
                  My Profile
                </Link>
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="flex justify-start gap-3"
              >
                <Image
                  src={`/navbar/preferences${isHome}.svg`}
                  width={20}
                  height={20}
                  alt="preferences"
                  className=""
                />
                <Link href="/my-account/preferences" className="text-lg">
                  Preferences
                </Link>
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="flex justify-start gap-3"
              >
                <Image
                  src={`/navbar/favorites${isHome}.svg`}
                  width={20}
                  height={20}
                  alt="favorites"
                  className=""
                />
                <Link href="/my-account/favorites" className="text-lg">
                  Favorites
                </Link>
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="flex justify-start gap-3"
              >
                <Image
                  src={`/navbar/compare${isHome}.svg`}
                  width={20}
                  height={20}
                  alt="compare"
                  className=""
                />
                <Link href="/my-account/compare" className="text-lg">
                  Compare Schools
                </Link>
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="flex justify-start gap-3"
              >
                <Image
                  src={`/navbar/assessment${isHome}.svg`}
                  width={20}
                  height={20}
                  alt="compare"
                  className=""
                />
                <Link href="https://alifaedtech.com/assessment-form" className="text-lg">
                  Assessment Form
                </Link>
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="flex justify-start gap-3"
              >
                <Image
                  src={`/navbar/changepass${isHome}.svg`}
                  width={20}
                  height={20}
                  alt="compare"
                  className=""
                />
                <Link href="/my-account/change-password" className="text-lg">
                  Change Password
                </Link>
              </button>

              <div className="border-t border-gray-700 mt-4 pt-4 flex flex-col gap-3">
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex justify-start"
                >
                  <Link href="https://alifaedtech.com/schools" className="text-lg">
                    Find Schools
                  </Link>
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex justify-start"
                >
                  <Link
                    href="https://blog.alifaedtech.com/"
                    className="text-lg"
                  >
                    News & Articles
                  </Link>
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex justify-start"
                >
                  <Link href="https://alifaedtech.com/about" className="text-lg">
                    About
                  </Link>
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex justify-start"
                >
                  <Link
                    href={tidyCalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg"
                  >
                    Book Consultation
                  </Link>
                </button>
              </div>
            </nav>
          </div>
        ) : (
          <div className={`p-7 ${bgNav} z-20`}>
            <nav className="flex flex-col gap-4">
              <button
                onClick={() => setIsOpen(false)}
                className="flex justify-start"
              >
                <Link href="https://alifaedtech.com/schools" className="text-lg ">
                  Find Schools
                </Link>
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="flex justify-start"
              >
                <Link href="https://blog.alifaedtech.com/" className="text-lg">
                  News & Articles
                </Link>
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="flex justify-start"
              >
                <Link href="https://alifaedtech.com/about" className="text-lg">
                  About
                </Link>
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="flex justify-start"
              >
                <Link
                    href={tidyCalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg"
                  >
                  Book Consultation
                </Link>
              </button>
            </nav>

            <div className="mt-4 " onClick={() => setIsOpen(false)}>
              <SignUpButton />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NavOptionsMobile;
