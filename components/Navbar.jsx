"use client";
import Image from "next/image";
import Link from "next/link";
import Logo from "../public/naina-logo.png";
import { useEffect, useState } from "react";
import { IoMenu } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import { usePathname } from "next/navigation";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Navbar() {
  const [navbarChange, setNavbarChange] = useState(false);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();
  const isAdmin = session?.user?.isAdmin;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 680) {
        setNavbarChange(true);
      } else {
        setNavbarChange(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[999] text-white shadow-xl backdrop-blur-sm ${
          navbarChange
            ? "bg-[#1C1678] text-black animate-in fade-in-10"
            : "animate-out fade-out-20 "
        }`}
      >
        <div className="container flex justify-between items-center relative z-[9999] ">
          <Link href={"/"}>
            <Image
              src={Logo}
              width={70}
              height={70}
              quality={100}
              alt="logo"
              className="rounded-md"
            />
          </Link>
          {open ? (
            <button
              onClick={() => setOpen(!open)}
              className="cursor-pointer flex md:hidden text-2xl z-20"
            >
              <IoClose />
            </button>
          ) : (
            <button
              onClick={() => setOpen(!open)}
              className="cursor-pointer flex md:hidden text-2xl z-20"
            >
              <IoMenu />
            </button>
          )}
          <ul
            className={`flex flex-col md:flex-row md:relative fixed inset-x-0 z-0 py-4 left-0 gap-6 text-lg ${
              navbarChange
                ? "bg-[#1C1678] md:bg-transparent"
                : "bg-black md:bg-transparent"
            } text-white  ${
              open
                ? " translate-y-44 md:translate-y-0 animate-in slide-in-from-top-40"
                : "-translate-y-44 md:translate-y-0"
            } `}
          >
            <li className="p-2 hover:scale-110 duration-200 cursor-pointer">
              <Link
                className="w-full"
                href={"/"}
                onClick={() => setOpen(false)}
              >
                HOME
              </Link>
            </li>
            <li className="p-2 hover:scale-110 duration-200  cursor-pointer">
              <Link
                className="mb-4"
                href={"#about"}
                onClick={() => setOpen(false)}
              >
                ABOUT
              </Link>
            </li>
            <li className="p-2 hover:scale-110 duration-200 cursor-pointer ">
              <Link href={"#contact"} onClick={() => setOpen(false)}>
                CONTACT US
              </Link>
            </li>
            <li className="p-2 hover:scale-110 duration-200 cursor-pointer ">
              <Link
                href={"/gallery"}
                className="uppercase"
                onClick={() => setOpen(false)}
              >
                Gallery
              </Link>
            </li>

            {/* Admin Dashboard button */}
            {isAdmin && (
              <li className="p-2 hover:scale-110 duration-200 cursor-pointer">
                <Link
                  href={"/dashboard"}
                  className="uppercase bg-amber-500 text-black px-3 py-1 rounded-md font-semibold hover:bg-amber-400 transition-colors"
                  onClick={() => setOpen(false)}
                >
                  Dashboard
                </Link>
              </li>
            )}

            {/* Auth button */}
            {session ? (
              <li className="p-2 flex items-center gap-2">
                {session.user?.image && (
                  <Image
                    src={session.user.image}
                    width={28}
                    height={28}
                    alt="avatar"
                    className="rounded-full"
                  />
                )}
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="text-sm uppercase hover:text-amber-300 transition-colors"
                >
                  Sign Out
                </button>
              </li>
            ) : (
              <li className="p-2 hover:scale-110 duration-200 cursor-pointer">
                <button
                  onClick={() => signIn("google")}
                  className="uppercase text-sm hover:text-amber-300 transition-colors"
                >
                  Sign In
                </button>
              </li>
            )}
          </ul>
        </div>
      </nav>
    </>
  );
}
