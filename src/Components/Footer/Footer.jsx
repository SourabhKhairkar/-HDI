import React from "react";
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa6";
import assets from "../../assets/Logo/logo-dark.webp";
import assets1 from '../../assets/Logo/logo.webp'
const FooterLinks = [
  {
    title: "About",
    link: "/#about",
  },
  {
    title: "Features",
    link: "/#features",
  },
  {
    title: "Works",
    link: "/#works",
  },
  {
    title: "Career",
    link: "/#career",
  },
];

const HelpLinks = [
  {
    title: "Customer Support",
    link: "/#support",
  },
  {
    title: "Delivery Details",
    link: "/#delivery-details",
  },
  {
    title: "Terms & Conditions",
    link: "/#terms",
  },
  {
    title: "Privarcy Policy",
    link: "/#policy",
  },
];
const ResourcesLinks = [
  {
    title: "Insights",
    link: "/#insights",
  },
  {
    title: "Newsletter",
    link: "/#newsletter",
  },
  {
    title: "Support",
    link: "/#support",
  },

];

const Footer = () => {
  return (
    <div className="bg-black/90 text-white ">
      <div className="container">
        <div className="grid md:grid-cols-3 py-5">
          {/* Company Details */}
          <div className="py-8 px-4 ">

            <a href="#" className="flex items-center gap-8">
              {/* Light mode logo */}
              {/* <img
                  src={assets1}
                  alt="Light Logo"
                  className="block dark:hidden h-10 w-auto"
                /> */}

              {/* Dark mode logo */}
              <img
                src={assets}
                alt="Dark Logo"
                className="h-10 w-auto"
              />
            </a>


            <p className="text-sm gap-4">Driving Growth Through Digital Excellence</p>
            <br />
            {/* Social Handle */}
            <div className="flex items-center gap-4 empty-6">
              <a href="https://www.instagram.com/hridaan_digital/"><FaInstagram className="text-2xl hover:text-primary duration-300" /></a>
              <a href="https://www.facebook.com/people/Hridaan-Digital-Innovations/61564593371327/"><FaFacebook className="text-2xl hover:text-primary duration-300" /></a>
              <a href="https://www.linkedin.com/company/hridaan-digital-innovations"><FaLinkedin className="text-2xl hover:text-primary duration-300" /></a>
            </div>
          </div>
          {/* Links Section */}
          <div className="grid grid-cols-2 sm:grid-cols-3 col-span-2 md:pl-10 ">
             {/* First Column */}
            <div>
              <div className="py-8 px-4 ">
                <h1 className="text-xl font-bold mb-3 ">
                  Company
                </h1>
                
                <ul className="space-y-3 ">
                  {
                    FooterLinks.map((link) => (
                      <li key={link.title} className="cursor-pointer hover:translate-x-1 duration-400 hover:!text-primary space-x-1 text-gray-400">
                        <span>{link.title}</span>
                      </li>
                    ))

                  }
                </ul>

              </div>
            </div>
            {/* Second Column */}
            <div>
              <div className="py-8 px-4 ">
                <h1 className="text-xl font-bold mb-3 ">
                  Help
                </h1>
                <ul className="space-y-3 ">
                  {
                    HelpLinks.map((link) => (
                      <li key={link.title} className="cursor-pointer hover:translate-x-1 duration-400 hover:!text-primary space-x-1 text-gray-400">
                        <span>{link.title}</span>
                      </li>
                    ))

                  }
                </ul>

              </div>
            </div>
             {/* Third Column */}
             <div>
              <div className="py-8 px-4 ">
                <h1 className="text-xl font-bold mb-3 ">
                  Resources
                </h1>
                <ul className="space-y-3 ">
                  {
                    ResourcesLinks.map((link)=>(
                      <li key={link.title} className="cursor-pointer hover:translate-x-1 duration-400 hover:!text-primary space-x-1 text-gray-400">
                          <span>{link.title}</span>
                      </li>
                    ))
                    
                  }
                </ul>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
