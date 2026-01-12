import {
  FaFacebookSquare,
  FaTwitter,
  FaPinterest,
  FaInstagram,
} from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="py-14 mt-22 flex flex-col items-center bg-this-black lg:px-18 lg:flex-row lg:justify-between xl:px-43">
      <div className="flex flex-col items-center gap-6 lg:items-start">
        <a aria-label="Página inicial" href="/">
          <Image
            className="h-auto"
            src="logo.svg"
            width={150}
            height={0}
            alt="Logo Loopstudios"
          />
        </a>
        <nav aria-label="Links do rodapé">
          <ul className="flex flex-col gap-4 items-center text-this-white text-xl lg:flex-row">
            <li className="
              relative
              after:w-1/2
              after:h-0.5
              after:absolute
              after:-bottom-3
              after:left-[50%]
              after:bg-this-white
              after:-translate-x-[50%]
              after:origin-center
              after:scale-x-0
              after:transition-transform
              after:duration-300
              hover:after:scale-x-100
              ">
              <a href="#">About</a>
            </li>
            <li className="
              relative
              after:w-1/2
              after:h-0.5
              after:absolute
              after:-bottom-3
              after:left-[50%]
              after:bg-this-white
              after:-translate-x-[50%]
              after:origin-center
              after:scale-x-0
              after:transition-transform
              after:duration-300
              hover:after:scale-x-100
            ">
              <a href="#">Careers</a>
            </li>
            <li className="
              relative
              after:w-1/2
              after:h-0.5
              after:absolute
              after:-bottom-3
              after:left-[50%]
              after:bg-this-white
              after:-translate-x-[50%]
              after:origin-center
              after:scale-x-0
              after:transition-transform
              after:duration-300
              hover:after:scale-x-100
            ">
              <a href="#">Events</a>
            </li>
            <li className="
              relative
              after:w-1/2
              after:h-0.5
              after:absolute
              after:-bottom-3
              after:left-[50%]
              after:bg-this-white
              after:-translate-x-[50%]
              after:origin-center
              after:scale-x-0
              after:transition-transform
              after:duration-300
              hover:after:scale-x-100
            ">
              <a href="#">Products</a>
            </li>
            <li className="
              relative
              after:w-1/2
              after:h-0.5
              after:absolute
              after:-bottom-3
              after:left-[50%]
              after:bg-this-white
              after:-translate-x-[50%]
              after:origin-center
              after:scale-x-0
              after:transition-transform
              after:duration-300
              hover:after:scale-x-100
            ">
              <a href="#">Support</a>
            </li>
          </ul>
        </nav>
        <nav className="hidden">
          <ul className="flex items-center">
            <li
              className="
                relative
                text-this-white

                after:content-['']
                after:h-0.5
                after:w-6
                after:absolute
                after:-bottom-2
                after:left-[50%]
                after:-translate-x-[50%]
                after:bg-this-white
                "
            >
              <a href="#">Support</a>
            </li>
            <li>
              <a href="#">Careers</a>
            </li>
            <li>
              <a href="#">Events</a>
            </li>
            <li>
              <a href="#">Products</a>
            </li>
            <li>
              <a href="#">Support</a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="mt-10 flex flex-col items-center gap-6 lg:mt-0 lg:items-end">
        <nav aria-label="Redes sociais" className="flex items-center">
          <ul className="flex gap-4 text-this-white text-3xl">
            <li className="
              relative
              after:w-full
              after:h-0.5
              after:absolute
              after:-bottom-3
              after:-left-[50%]
              after:bg-this-white
              after:translate-x-[50%]
              after:origin-center
              after:scale-x-0
              after:transition-transform
              after:duration-300
              hover:after:scale-x-100
            ">
              <a href="#" aria-label="Facebook">
                <FaFacebookSquare />
              </a>
            </li>
            <li className="
              relative
              after:w-full
              after:h-0.5
              after:absolute
              after:-bottom-3
              after:-left-[50%]
              after:bg-this-white
              after:translate-x-[50%]
              after:origin-center
              after:scale-x-0
              after:transition-transform
              after:duration-300
              hover:after:scale-x-100
            ">
              <a href="#" aria-label="Twitter">
                <FaTwitter />
              </a>
            </li>
            <li className="
              relative
              after:w-full
              after:h-0.5
              after:absolute
              after:-bottom-3
              after:-left-[50%]
              after:bg-this-white
              after:translate-x-[50%]
              after:origin-center
              after:scale-x-0
              after:transition-transform
              after:duration-300
              hover:after:scale-x-100
            ">
              <a href="#" aria-label="Pinterest">
                <FaPinterest />
              </a>
            </li>
            <li className="
              relative
              after:w-full
              after:h-0.5
              after:absolute
              after:-bottom-3
              after:-left-[50%]
              after:bg-this-white
              after:translate-x-[50%]
              after:origin-center
              after:scale-x-0
              after:transition-transform
              after:duration-300
              hover:after:scale-x-100
            ">
              <a href="#" aria-label="Instagram">
                <FaInstagram />
              </a>
            </li>
          </ul>
        </nav>
        <div className="mt-12 text-this-grey-200 text-sm self-cente lg:mt-0">
        Challenge by{" "}
        <a
          href="https://www.frontendmentor.io?ref=challenge"
          target="_blank"
          className="hover:underline"
        >
          Frontend Mentor
        </a>
        . Coded by{" "}
        <a
          target="_blank"
          href="https://www.linkedin.com/in/vitorbrunobueno"
          className="hover:underline"
        >
          Vitor Bruno
        </a>
        .
      </div>
      </div>
    </footer>
  );
}
