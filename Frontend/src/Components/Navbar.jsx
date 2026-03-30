import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/image.png";
import { useTranslation } from "react-i18next";
import { FaBookOpen, FaBlog, FaSignOutAlt } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const profileRef = useRef(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const { t, i18n } = useTranslation();

  const handleLogout = () => {
    localStorage.clear();
    setOpen(false);
    setMenuOpen(false);
    navigate("/login");
  };

  return (
    <nav className="bg-[#0A0D14CC] backdrop-blur-[16px] border-b border-[var(--border-subtle)]
                    px-6 py-3 fixed top-0 left-0 w-full z-51 transition-colors">

      <div className="flex items-center justify-between">

        {/* LOGO */}
        <div
          className="flex items-center cursor-pointer gap-2"
          onClick={() => navigate("/")}
        >
          <img
            src={logo}
            alt="Logo"
            className="h-12 w-auto object-contain drop-shadow-sm"
          />
        </div>

        {/* MENU */}
        <div className="hidden md:flex items-center gap-10 text-lg font-semibold">

          <div
            onClick={() => navigate("/courses")}
            className="flex items-center gap-2 cursor-pointer
                       text-[var(--text-primary)] transition duration-300
                       hover:text-[var(--accent-cold)] hover:scale-105"
          >
            <FaBookOpen className="text-[var(--accent-primary)]" />
            {t("courses")}
          </div>

          <div
            onClick={() => navigate("/blogs")}
            className="flex items-center gap-2 cursor-pointer
                       text-[var(--text-primary)] transition duration-300
                       hover:text-[var(--accent-cold)] hover:scale-105"
          >
            <FaBlog className="text-[var(--accent-primary)]" />
            {t("blogs")}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="hidden md:flex items-center gap-4">

          {/* Language */}
          <button
            onClick={() =>
              i18n.changeLanguage(i18n.language === "en" ? "mar" : "en")
            }
            className="btn-primary !px-4 !py-1 !text-xs"
          >
            {i18n.language === "en" ? "मराठी" : "EN"}
          </button>

          {/* Auth */}
          {!token ? (
            <button
              onClick={() => navigate("/login")}
              className="btn-primary"
            >
              {t("login")}
            </button>
          ) : (
            <button
              onClick={handleLogout}
              className="btn-primary !bg-[var(--bg-elevated)] !text-[var(--accent-primary)] !border !border-[var(--border-subtle)] hover:!border-[var(--border-active)] flex items-center gap-2"
            >
              <FaSignOutAlt />
              {t("logout")}
            </button>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <div
          className="md:hidden text-3xl cursor-pointer text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition"
          onClick={() => {
            setMenuOpen(!menuOpen);
            setOpen(false);
          }}
        >
          ☰
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4
                        bg-[var(--bg-elevated)] border border-[var(--border-subtle)]
                        p-5 rounded-xl shadow-2xl text-[var(--text-primary)]">

          <div onClick={() => navigate("/courses")} className="cursor-pointer hover:text-[var(--accent-cold)]">
            📚 {t("courses")}
          </div>

          <div onClick={() => navigate("/blogs")} className="cursor-pointer hover:text-[var(--accent-cold)]">
            📝 {t("blogs")}
          </div>

          <button
            onClick={() =>
              i18n.changeLanguage(i18n.language === "en" ? "mar" : "en")
            }
            className="btn-primary w-fit !px-4 !py-1 !text-xs"
          >
            {i18n.language === "en" ? "मराठी" : "EN"}
          </button>

          {!token ? (
            <button
              onClick={() => navigate("/login")}
              className="btn-primary"
            >
              {t("login")}
            </button>
          ) : (
            <button
              onClick={handleLogout}
              className="btn-primary flex items-center gap-2 !bg-[var(--bg-elevated)] !text-[var(--accent-primary)] !border !border-[var(--border-subtle)]"
            >
              <FaSignOutAlt />
              {t("logout")}
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;