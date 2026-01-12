"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Header() {
  const [openMenu, setOpenMenu] = useState(false);

  const lockScroll = () => {
    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.dataset.scrollY = scrollY.toString();
  };

  const unlockScroll = () => {
    const scrollY = document.body.dataset.scrollY;
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.left = "";
    document.body.style.right = "";
    document.body.style.width = "";

    if (scrollY) {
      window.scrollTo(0, parseInt(scrollY));
    }
  };

  useEffect(() => {
    if (openMenu) {
      lockScroll();
    } else {
      unlockScroll();
    }

    return unlockScroll;
  }, [openMenu]);

  return (
    <header className="py-10 px-6 flex flex-col items-center h-screen bg-[url(/mobile/image-hero.jpg)] bg-cover bg-no-repeat md:py-24 md:px-12 md:bg-[url(/desktop/image-hero.jpg)] md:bg-center lg:px-18 xl:px-43">
      <div className="w-full flex items-center justify-between">
        <a aria-label="Página inicial" href="/">
          <Image
            className="h-auto"
            src="logo.svg"
            width={150}
            height={0}
            alt="Logo Loopstudios"
          />
        </a>
        <Image
          onClick={() => setOpenMenu((o) => !o)}
          className="w-auto h-auto md:hidden"
          src="icon-hamburger.svg"
          width={0}
          height={0}
          alt="Menu"
        />
        <nav
        className="text-this-white text-xl transition-transform duration-400 hidden md:block"
      >
        <ul className="flex items-start gap-6">
          <li className="
            relative
            after:w-1/2
            after:h-0.5
            after:absolute
            after:-bottom-2
            after:left-[50%]
            after:bg-this-white
            after:-translate-x-[50%]
            after:scale-x-0
            after:origin-start
            after:transition-transform
            after:duration-200
            hover:after:scale-x-100
          ">
            <a href="#">About</a>
          </li>
          <li className="
            relative
            after:w-1/2
            after:h-0.5
            after:absolute
            after:-bottom-2
            after:left-[50%]
            after:bg-this-white
            after:-translate-x-[50%]
            after:scale-x-0
            after:origin-start
            after:transition-transform
            after:duration-200
            hover:after:scale-x-100
          ">
            <a href="#">Careers</a>
          </li>
          <li className="
            relative
            after:w-1/2
            after:h-0.5
            after:absolute
            after:-bottom-2
            after:left-[50%]
            after:bg-this-white
            after:-translate-x-[50%]
            after:scale-x-0
            after:origin-start
            after:transition-transform
            after:duration-200
            hover:after:scale-x-100
          ">
            <a href="#">Events</a>
          </li>
          <li className="
            relative
            after:w-1/2
            after:h-0.5
            after:absolute
            after:-bottom-2
            after:left-[50%]
            after:bg-this-white
            after:-translate-x-[50%]
            after:scale-x-0
            after:origin-start
            after:transition-transform
            after:duration-200
            hover:after:scale-x-100
          ">
            <a href="#">Products</a>
          </li>
          <li className="
            relative
            after:w-1/2
            after:h-0.5
            after:absolute
            after:-bottom-2
            after:left-[50%]
            after:bg-this-white
            after:-translate-x-[50%]
            after:scale-x-0
            after:origin-start
            after:transition-transform
            after:duration-200
            hover:after:scale-x-100
          ">
            <a href="#">Support</a>
          </li>
        </ul>
      </nav>
      </div>
      <div className="mt-40 p-4 border-2 border-this-white md:self-start lg:pr-16">
        <h1 className="md:max-w-145 text-this-white text-this-immersive leading-this-leading">
        IMMERSIVE EXPERIENCES THAT DELIVER
      </h1>
      </div>
      <nav
        className={`py-10 px-6 fixed inset-0 bg-this-black text-this-white text-3xl transition-transform duration-400 md:hidden ${
          openMenu ? "translate-y-0" : "-translate-y-175"
        }`}
      >
        <div className="w-full flex items-center justify-between">
          <Image
            className="h-auto"
            src="logo.svg"
            width={150}
            height={0}
            alt="Logo Loopstudios"
          />
          <Image
            onClick={() => setOpenMenu((o) => !o)}
            className="w-auto h-auto"
            src="icon-close.svg"
            width={0}
            height={0}
            alt="Fechar menu"
          />
        </div>
        <ul className="mt-36 flex flex-col items-start gap-6">
          <li className="
            relative
            after:w-full
            after:h-0.5
            after:absolute
            after:-bottom-2
            after:left-[50%]
            after:bg-this-white
            after:-translate-x-[50%]
            after:scale-x-0
            after:origin-start
            after:transition-transform
            after:duration-500
            hover:after:scale-x-100
          ">
            <a href="#">ABOUT</a>
          </li>
          <li className="
            relative
            after:w-full
            after:h-0.5
            after:absolute
            after:-bottom-2
            after:left-[50%]
            after:bg-this-white
            after:-translate-x-[50%]
            after:scale-x-0
            after:origin-start
            after:transition-transform
            after:duration-500
            hover:after:scale-x-100
          ">
            <a href="#">CAREERS</a>
          </li>
          <li className="
            relative
            after:w-full
            after:h-0.5
            after:absolute
            after:-bottom-2
            after:left-[50%]
            after:bg-this-white
            after:-translate-x-[50%]
            after:scale-x-0
            after:origin-start
            after:transition-transform
            after:duration-500
            hover:after:scale-x-100
          ">
            <a href="#">EVENTS</a>
          </li>
          <li className="
            relative
            after:w-full
            after:h-0.5
            after:absolute
            after:-bottom-2
            after:left-[50%]
            after:bg-this-white
            after:-translate-x-[50%]
            after:scale-x-0
            after:origin-start
            after:transition-transform
            after:duration-500
            hover:after:scale-x-100
          ">
            <a href="#">PRODUCTS</a>
          </li>
          <li className="
            relative
            after:w-full
            after:h-0.5
            after:absolute
            after:-bottom-2
            after:left-[50%]
            after:bg-this-white
            after:-translate-x-[50%]
            after:scale-x-0
            after:origin-start
            after:transition-transform
            after:duration-500
            hover:after:scale-x-100
          ">
            <a href="#">SUPPORT</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
