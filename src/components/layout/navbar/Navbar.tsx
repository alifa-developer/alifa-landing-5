"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import LogoLink from "@/components/LogoLink";
import NavOptions from "./NavOptions";
import ProfileDropdown from "./ProfileDropdown";
import { User } from "@/types/User";
import SignUpButton from "./SignUpButton";
import "./Navbar.css";

const NavOptionsMobile = dynamic(() => import("./NavOptionsMobile"), {
  ssr: false,
  loading: () => null,
});

const SearchPopup = dynamic(() => import("./components/SearchPopup"), {
  ssr: false,
  loading: () => null,
});

interface Props {
  userData: User | null;
}

const Navbar = ({ userData }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  // This site serves web's /landing-page at "/": use that page's white nav style, not the home (black) one.
  const pathname: string = "/landing-page";
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const isHomePage = pathname === "/" ? "navbar-black" : "navbar-white";
  const isAbsolute = (path: string) =>
    pathname === path ? "absolute top-0" : "";

  const isHomeForSearch =
    pathname === "/" ? "searchIcon-white" : "searchIcon-black";
  const isHomeForMenu = isOpen
    ? pathname === "/"
      ? "close"
      : "close-black"
    : pathname === "/"
      ? "menu"
      : "menu-black";

  return (
    <nav className={`navbar-root ${isHomePage}`}>
      <div
        className={`max-w-[1920px] mx-auto px-5 xl:px-20 py-4 flex justify-between items-center ${isAbsolute}`}
      >
        <LogoLink
          src="/navbar/logo.svg"
          width={126}
          height={22}
          alt="Logo"
          className="w-[154px] h-5 md:w-[197px] md:h-[26px] lg:w-[236px] lg:h-8"
          link="/"
          priority
        />

        <NavOptions />

        <div className="hidden lg:flex gap-7 items-center">
          {/* <WeglotLanguageSwitcher isDark={pathname === "/"} /> */}
          <Image
            src={`/navbar/${isHomeForSearch}.svg`}
            width={20}
            height={20}
            alt="Search Icon"
            className="w-5 h-5 cursor-pointer"
            onClick={() => setIsSearchOpen(true)}
          />
          {userData ? (
            <ProfileDropdown
              labelColor={
                pathname === "/" ? "text-white" : "text-secondary_content_text"
              }
              dropdownColor={
                pathname === "/" ? "caret-down" : "caret-down-fill"
              }
              closeMobileMenu={() => setIsOpen(false)}
              userData={userData}
            />
          ) : (
            <SignUpButton />
          )}
        </div>

        <div className="lg:hidden flex items-center gap-3">
          {/* <WeglotLanguageSwitcher isDark={pathname === "/"} /> */}
          <Image
            src={`/navbar/${isHomeForSearch}.svg`}
            width={24}
            height={24}
            alt="Search Icon"
            className="w-5 h-4 lg:w-6 lg:h-6"
            onClick={() => setIsSearchOpen(true)}
          />
          <button onClick={() => setIsOpen(!isOpen)}>
            <Image
              src={`/navbar/${isHomeForMenu}.svg`}
              width={24}
              height={24}
              alt="Menu"
            />
          </button>
        </div>
      </div>

      {isOpen && (
        <NavOptionsMobile
          userData={userData}
          setIsOpen={setIsOpen}
          isMobileOpen={isOpen}
        />
      )}
      {isSearchOpen ? (
        <SearchPopup
          isOpen={isSearchOpen}
          onClose={() => {
            setIsSearchOpen(false);
            setIsOpen(false);
          }}
        />
      ) : null}
    </nav>
  );
};

export default Navbar;
