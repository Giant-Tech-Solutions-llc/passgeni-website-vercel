import React, { useEffect, useState } from "react";
import { MdArticle } from "react-icons/md";
import {
  FaBlog,
  FaInfoCircle,
  FaKey,
  FaQuestionCircle,
  FaRandom,
} from "react-icons/fa";
import {
  HiChevronDown,
  HiMiniBars3CenterLeft,
  HiMiniXMark,
} from "react-icons/hi2";
import { Link, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { motion, AnimatePresence } from "framer-motion";
import "./_nav.scss";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Handle scroll behavior with throttling
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    document.body.style.overflow = "auto";
  }, [location]);

  const navigationItems = [
    {
      type: "dropdown",
      title: (isRandom) => (
        <>
          {isRandom ? (
            <FaRandom className="icon" />
          ) : (
            <FaKey className="icon" />
          )}
          {isRandom ? "Random Password" : "Password Generator"}
          <HiChevronDown
            className={`dropdown-icon ${dropdownOpen ? "rotated" : ""}`}
          />
        </>
      ),
      items: [
        {
          path: "/#generator",
          icon: <FaKey className="icon" />,
          title: "Password Generator",
          description: "Create secure custom passwords",
        },
        {
          path: "/random-password",
          icon: <FaRandom className="icon" />,
          title: "Random Password",
          description: "Generate quick random passwords",
        },
      ],
    },
    {
      path: "/#faqs",
      icon: <FaQuestionCircle className="icon" />,
      title: "FAQ",
    },
    {
      path: "/#about",
      icon: <FaInfoCircle className="icon" />,
      title: "About",
    },
    {
      path: "/blogs",
      icon: <MdArticle className="icon" />,
      title: "Blog",
    },
  ];

  const isActive = (path) => {
    // Modify the active state logic to handle both hash and pathname consistently
    if (path.startsWith("/#")) {
      return location.hash === path.substring(1);
    }
    return location.pathname === path;
  };

  // Dropdown item component
  const DropdownItem = ({
    path,
    icon,
    title,
    description,
    isActive,
    onClick,
  }) => (
    <Link
      to={path}
      className={`dropdown-item ${isActive ? "active" : ""}`}
      onClick={onClick}
    >
      <motion.div whileHover={{ x: 5 }} className="item-content">
        <div className="icon-wrapper">{icon}</div>
        <div className="item-details">
          <span className="item-title">{title}</span>
          <span className="item-description">{description}</span>
        </div>
      </motion.div>
    </Link>
  );

  // Dropdown trigger component
  const DropdownTrigger = ({ isRandom, dropdownOpen }) => (
    <>
      {isRandom ? <FaRandom className="icon" /> : <FaKey className="icon" />}
      {isRandom ? "Random Password" : "Password Generator"}
      <HiChevronDown
        className={`dropdown-icon ${dropdownOpen ? "rotated" : ""}`}
      />
    </>
  );

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`navbar ${scrolled ? "scrolled" : ""} ${
        isOpen ? "mobile-open" : ""
      }`}
    >
      <div className="max__width">
        <Link to="/" className="logo" onClick={() => setIsOpen(false)}>
          <motion.img
            whileHover={{ scale: 1.05 }}
            className="innerImage"
            src="./assets/images/headerColorLogo.svg"
            alt="passgeni-logo"
          />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="beta"
          >
            beta
          </motion.div>
        </Link>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setIsOpen(!isOpen);
            document.body.style.overflow = !isOpen ? "hidden" : "auto";
          }}
          className="bar"
          aria-label="Toggle navigation menu"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -180 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 180 }}
              className="hamburger-animation"
            >
              {isOpen ? (
                <HiMiniXMark className="close" />
              ) : (
                <HiMiniBars3CenterLeft className="open" />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.button>

        <ul className="links">
          {navigationItems.map((item, index) =>
            item.type === "dropdown" ? (
              <li
                key={`desktop-dropdown-${index}`}
                className={`dropdown ${dropdownOpen ? "active" : ""}`}
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <div
                  className={`dropdown-trigger ${
                    isActive("/#generator") || isActive("/random-password")
                      ? "active"
                      : ""
                  }`}
                >
                  {DropdownTrigger({
                    isRandom: location.pathname === "/random-password",
                    dropdownOpen,
                  })}
                </div>
                <motion.div
                  initial={false}
                  animate={{
                    opacity: dropdownOpen ? 1 : 0,
                    y: dropdownOpen ? 0 : -10,
                  }}
                  className={`dropdown-menu ${dropdownOpen ? "show" : ""}`}
                >
                  <div className="dropdown-arrow" />
                  <div className="menu-items">
                    {item.items.map((dropdownItem, dropIndex) => (
                      <DropdownItem
                        key={dropIndex}
                        {...dropdownItem}
                        isActive={isActive(dropdownItem.path)}
                        onClick={() => setDropdownOpen(false)}
                      />
                    ))}
                  </div>
                </motion.div>
              </li>
            ) : (
              <li key={`desktop-item-${index}`}>
                <HashLink
                  to={item.path}
                  className={`link ${isActive(item.path) ? "active" : ""}`}
                  style={{ backgroundColor: "transparent" }} // Remove background color
                >
                  {item.icon} {item.title}
                </HashLink>
              </li>
            )
          )}
        </ul>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween" }}
            className="mobile-menu"
          >
            <motion.ul
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.1,
                  },
                },
              }}
              className="nav-links"
            >
              {navigationItems.map((item, index) =>
                item.type === "dropdown" ? (
                  item.items.map((dropdownItem, dropIndex) => (
                    <motion.li
                      key={`mobile-dropdown-${index}-${dropIndex}`}
                      variants={{
                        hidden: { opacity: 0, x: -20 },
                        visible: { opacity: 1, x: 0 },
                      }}
                    >
                      <HashLink
                        to={dropdownItem.path}
                        className={`link ${
                          isActive(dropdownItem.path) ? "active" : ""
                        }`}
                        onClick={() => setIsOpen(false)}
                        style={{ backgroundColor: "transparent" }} // Remove background color
                      >
                        {dropdownItem.icon} {dropdownItem.title}
                      </HashLink>
                    </motion.li>
                  ))
                ) : (
                  <motion.li
                    key={`mobile-item-${index}`}
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      visible: { opacity: 1, x: 0 },
                    }}
                  >
                    <HashLink
                      to={item.path}
                      className={`link ${isActive(item.path) ? "active" : ""}`}
                      onClick={() => setIsOpen(false)}
                      style={{ backgroundColor: "transparent" }} // Remove background color
                    >
                      {item.icon} {item.title}
                    </HashLink>
                  </motion.li>
                )
              )}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Header;
