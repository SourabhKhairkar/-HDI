import React from 'react';
import { Link } from 'react-router-dom';
import assets from '../../assets/Logo/logo-dark.webp';
import assets1 from '../../assets/Logo/logo.webp';
import DarkMode from './DarkMode';
import { HiMenuAlt3, HiMenuAlt1 } from 'react-icons/hi';
import ResponsiveMenu from '../Navbar/ResponsiveMenu';

export const MenuLinks = [
  {
    id: 1,
    name: "About",
    link: '/about',
  },
  {
    id: 2,
    name: "Services",
    link: '/services',  // Changed to include forward slash
  },
  {
    id: 3,
    name: "Insights",
    link: '/insights',  // Changed to include forward slash
  }
];

const Navbar = () => {
  const [showMenu, setShowMenu] = React.useState(false);
  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <nav className='bg-white dark:bg-black dark:text-white duration-300' role="navigation">
      <div className="max-w-7xl mx-auto px-4 py-3 md:py-3">
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <div>
            <Link to="/react-vite-deploy" className='flex items-center gap-8'>
              <img
                className="w-30 h-16 block dark:hidden"
                src={assets1}
                alt="Company Logo"
                loading="lazy"
              />
              <img
                className="w-30 h-16 hidden dark:block"
                src={assets}
                alt="Company Logo - Dark Mode"
                loading="lazy"
              />
              <span className='hidden sm:inline text-3xl font-semibold'>Digital Agency</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className='hidden md:block'>
            <ul className='flex items-center gap-8'>
              {MenuLinks.map(({ id, name, link }) => (
                <li key={id} className='cursor-pointer py-4'>
                  <Link
                    to={link}
                    className='text-lg font-medium hover:text-primary py-2 hover:border-b-2 hover:border-primary transition-all duration-500'
                    onClick={() => window.scrollTo(0, 0)}  // Reset scroll for hash links
                  >
                    {name}
                  </Link>
                </li>
              ))}
              <Link to="/contact">
                <button className='btn-primary px-4 py-2 rounded-md'>Get in Touch</button>
              </Link>
              <DarkMode />
            </ul>
          </div>

          {/* Mobile Navigation Toggle */}
          <div className='flex items-center gap-4 md:hidden'>
            <DarkMode />
            {showMenu ? (
              <HiMenuAlt1
                onClick={toggleMenu}
                className='cursor-pointer text-2xl'
                aria-label="Close menu"
              />
            ) : (
              <HiMenuAlt3
                onClick={toggleMenu}
                className='cursor-pointer text-2xl'
                aria-label="Open menu"
              />
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <ResponsiveMenu showMenu={showMenu} />
    </nav>
  );
};

export default Navbar;