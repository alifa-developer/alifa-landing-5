import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NavOptions = () => {
  const pathname = usePathname();
  const isActive = (path: string) =>
    pathname === path
      ? "heading-caps-mb md:text-heading-caps-tb 2xl:text-heading-caps text-primary-content 2xl:font-bold "
      : "heading-caps-mb md:text-heading-caps-tb 2xl:text-heading-caps 2xl:font-medium hover:text-primary-text";

  return (
    <div
      className={`hidden lg:flex lg:flex-row lg:gap-[40px] 2xl:gap-[62px] font-medium text-heading-caps`}
    >
      <Link href="https://alifaedtech.com/schools" className={`${isActive("/schools")}`}>
        FIND SCHOOLS
      </Link>
      <Link
        href="https://blog.alifaedtech.com/"
        className={`${isActive("/news-and-articles")}`}
      >
        NEWS & ARTICLES
      </Link>
      <Link href="https://alifaedtech.com/about" className={`${isActive("/about")}`}>
        ABOUT US
      </Link>
    </div>
  );
};

export default NavOptions;
