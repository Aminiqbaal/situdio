
/* eslint-disable linebreak-style */
/* eslint-disable no-unused-vars */
/* eslint-disable react/button-has-type */
/* eslint-disable react/jsx-filename-extension */
/* eslint-disable import/extensions */
/* eslint-disable react/prop-types */

import React, { useState } from 'react';

import { Transition } from '@headlessui/react';
import { useLocation } from 'react-router-dom';

import Button from '../elements/Button';
import logoSitudio from '../assets/images/Logo/logo situdio.png';
import syntaraLogo from '../assets/images/Products/Syntara.png';
import wedoraLogo from '../assets/images/Products/wedoraLogo.png';
import sciLogo from '../assets/images/Products/sciLogo.png';
import kasirinLogo from '../assets/images/Products/kasirin.png';
import nexusLogo from '../assets/images/Products/nexusLogo.png';

export default function Header() {
  const [isCollapse, setIsCollapse] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileProductOpen, setIsMobileProductOpen] = useState(false);

  const location = useLocation();
  const path = location.pathname;

  const closeMobileMenu = () => {
    setIsCollapse(false);
    setIsMobileProductOpen(false);
  };

  const productLinks = [
    {
      name: 'SIWedora',
      logo: wedoraLogo,
      // href: 'https://situdio-wedding.vercel.app/',
    },
    {
      name: 'SICak',
      logo: sciLogo,
      href: 'https://portofolio-iqbaal.vercel.app/',
    },
    {
      name: 'SIntara ERP',
      logo: syntaraLogo,
      href: 'https://sintara-erp-situdio.vercel.app/',
    },
    {
      name: 'kaSIrin',
      logo: kasirinLogo,
      href: 'https://kasirinid.vercel.app/',
    },
    {
      name: 'SInexus',
      logo: nexusLogo,
      href: 'https://situdio-nexus.vercel.app/',
    }
  ];

  return (
    <header className="header relative z-50">

      {/* HEADER LOGO & MOBILE BUTTON */}
      <div className="flex justify-between items-center px-4 lg:px-0">

        <Button
          className="flex items-center no-underline"
          type="link"
          href="/"
        >
          <img
            src={logoSitudio}
            alt="SItudio Logo"
            className="h-[120px] lg:h-[150px] w-auto object-contain -my-6 scale-110 origin-left"
          />
        </Button>

        {/* MOBILE HAMBURGER */}
        <button
          type="button"
          aria-label={isCollapse ? 'Close menu' : 'Open menu'}
          aria-expanded={isCollapse}
          onClick={() => setIsCollapse(!isCollapse)}
          className="block text-theme-blue lg:hidden focus:outline-none p-2"
        >
          <svg
            className="w-8 h-8"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isCollapse ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            )}
          </svg>
        </button>
      </div>

      {/* DESKTOP NAVIGATION */}
      <ul className="hidden text-theme-blue tracking-widest items-center lg:flex flex-row mt-0">

        <li>
          <Button
            className={`${path === '/' ? 'active-link' : ''} font-medium text-lg px-5 no-underline hover:underline`}
            type="link"
            href="/"
          >
            Home
          </Button>
        </li>

        <li className="py-2 lg:py-0">
          <Button
            className={`${path === '/team' ? 'active-link' : ''} font-medium text-lg px-5 no-underline hover:underline`}
            type="link"
            href="/team"
          >
            About
          </Button>
        </li>

        <li className="py-2 lg:py-0">
          <Button
            className={`${path === '/project' ? 'active-link' : ''} font-medium text-lg px-5 no-underline hover:underline`}
            type="link"
            href="/project"
          >
            Portofolio
          </Button>
        </li>

        {/* DESKTOP PRODUCT DROPDOWN */}
        <li
          className="relative py-2 lg:py-0"
          onMouseEnter={() => setIsDropdownOpen(true)}
          onMouseLeave={() => setIsDropdownOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            aria-expanded={isDropdownOpen}
            className="font-medium text-lg px-5 no-underline hover:underline text-theme-blue flex items-center outline-none"
          >
            Product

            <svg
              className={`w-4 h-4 ml-1 transition-transform duration-200 ${
                isDropdownOpen ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          <Transition
            show={isDropdownOpen}
            enter="transition ease-out duration-150"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <ul className="absolute left-0 top-full mt-1 w-52 bg-white border border-gray-100 shadow-xl rounded-xl overflow-hidden z-50">

              {productLinks.map((product) => (
                <li key={product.name}>
                  <a
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-5 py-3 text-sm text-theme-blue hover:bg-gray-50 hover:text-theme-purple transition-colors"
                  >
                    <img
                      src={product.logo}
                      alt={`${product.name} Logo`}
                      className="w-6 h-6 object-contain"
                    />
                    <span>{product.name}</span>
                  </a>
                </li>
              ))}

            </ul>
          </Transition>
        </li>

        {/* DISCUSS PROJECT */}
        <li>
          <Button
            className="font-medium text-lg mx-auto ml-3 px-6 py-2 bg-theme-purple text-white rounded-full border-2 border-theme-purple hover:bg-dark-theme-purple border-purple-800 transition duration-200"
            type="link"
            href="/discuss-project"
          >
            Discuss Project
          </Button>
        </li>

      </ul>

      {/* MOBILE NAVIGATION */}
      <Transition
        show={isCollapse}
        enter="transition ease-out duration-200"
        enterFrom="opacity-0 -translate-y-2"
        enterTo="opacity-100 translate-y-0"
        leave="transition ease-in duration-150"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 -translate-y-2"
      >
        <div className="absolute left-0 top-full z-50 w-full bg-white shadow-xl border-t border-gray-100 lg:hidden">

          <ul className="flex flex-col text-theme-blue tracking-widest py-3">

            {/* HOME */}
            <li className="py-1">
              <Button
                className={`${path === '/' ? 'active-link' : ''} block w-full text-left font-medium px-8 py-3 no-underline hover:underline`}
                type="link"
                href="/"
              >
                Home
              </Button>
            </li>

            {/* ABOUT */}
            <li className="py-1">
              <Button
                className={`${path === '/team' ? 'active-link' : ''} block w-full text-left font-medium px-8 py-3 no-underline hover:underline`}
                type="link"
                href="/team"
              >
                About
              </Button>
            </li>

            {/* PORTFOLIO */}
            <li className="py-1">
              <Button
                className={`${path === '/project' ? 'active-link' : ''} block w-full text-left font-medium px-8 py-3 no-underline hover:underline`}
                type="link"
                href="/project"
              >
                Portofolio
              </Button>
            </li>

            {/* PRODUCT MOBILE DROPDOWN */}
            <li className="py-1">

              <button
                type="button"
                onClick={() => setIsMobileProductOpen(!isMobileProductOpen)}
                aria-expanded={isMobileProductOpen}
                className="w-full flex items-center justify-between px-8 py-3 font-medium text-theme-blue hover:text-theme-purple"
              >
                <span>Product</span>

                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isMobileProductOpen ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* MOBILE PRODUCT LIST */}
              <Transition
                show={isMobileProductOpen}
                enter="transition ease-out duration-200"
                enterFrom="opacity-0 -translate-y-1"
                enterTo="opacity-100 translate-y-0"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 -translate-y-1"
              >
                <ul className="mx-6 mt-2 mb-3 bg-gray-50 rounded-xl overflow-hidden">

                  {productLinks.map((product) => (
                    <li key={product.name}>
                      <a
                        href={product.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-5 py-4 text-sm text-theme-blue hover:bg-purple-50 hover:text-theme-purple transition-colors"
                      >
                        <img
                          src={product.logo}
                          alt={`${product.name} Logo`}
                          className="w-6 h-6 object-contain"
                        />
                        <span>{product.name}</span>
                      </a>
                    </li>
                  ))}

                </ul>
              </Transition>

            </li>

            {/* DISCUSS PROJECT */}
            <li className="flex justify-center py-6">
              <Button
                className="font-bold px-6 py-3 bg-theme-purple text-white rounded-full border-2 border-theme-purple hover:bg-dark-theme-purple border-purple-800 transition duration-200"
                type="link"
                href="/discuss-project"
              >
                Discuss Project
              </Button>
            </li>

          </ul>
        </div>
      </Transition>

    </header>
  );
}
