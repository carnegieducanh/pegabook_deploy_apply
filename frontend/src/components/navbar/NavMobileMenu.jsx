import { useState } from "react";
import { Link } from "react-router-dom";
import { FaCaretDown, FaUser } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import DarkModeToggle from "./DarkModeToggle";
import LanguageSwitcher from "./LanguageSwitcher";

const MobileDropdown = ({ label, items, icon, onClose }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative cursor-pointer">
      <div
        className="flex items-center justify-between gap-2 text-lg text-black hover:text-brand dark:text-fog dark:hover:text-brand"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2">
          {icon}
          {label}
        </div>
        <FaCaretDown
          className={`text-brand transition-all duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </div>

      <ul
        className={`overflow-hidden ${
          // Mở (isOpen = true): có transition-all duration-1000 ease-in-out → animation chạy mượt
          isOpen
            ? "mt-2 max-h-96 space-y-3 p-2 opacity-100 transition-all duration-1000 ease-in-out"
            : "max-h-0 opacity-0"
        }`}
      >
        {items.map(({ link, path }) => (
          <Link
            key={path}
            to={path}
            className="block cursor-pointer text-lg text-black hover:text-brand hover:underline dark:text-fog dark:hover:text-brand"
            onClick={onClose}
          >
            <div className="flex items-center gap-2">
              <IoIosArrowForward className="text-brand" />
              {link}
            </div>
          </Link>
        ))}
      </ul>
    </div>
  );
};

const NavMobileMenu = ({
  isOpen,
  onClose,
  navItems,
  communityLinks,
  communityIcon,
  navMember,
  navUser,
  memberSession,
  user,
  t,
}) => {
  return (
    <>
      {/* Backdrop: click ra ngoài để đóng menu */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-500 ease-in-out ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Menu panel với animation slide + fade */}
      <div
        className={`fixed left-0 right-0 top-0 z-50 mt-[95px] space-y-4 bg-cream px-4 py-7 transition-all duration-500 ease-in-out dark:bg-obsidian ${
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        {/* Nav items chính */}
        {navItems.map(({ link, path, icon }) => (
          <Link
            key={path}
            to={path}
            className="cursor-pointer text-lg text-black hover:text-brand dark:text-fog dark:hover:text-brand"
            onClick={onClose}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {icon}
                {link}
              </div>
              <IoIosArrowForward className="text-brand" />
            </div>
          </Link>
        ))}

        {/* Dropdown Cộng đồng */}
        <MobileDropdown
          label={t("nav.community")}
          items={communityLinks}
          icon={communityIcon}
          onClose={onClose}
        />

        {/* Tham gia hoặc Member Dashboard hoặc Admin Dashboard */}
        {user ? (
          <MobileDropdown
            label={user.email}
            items={navUser}
            icon={<FaUser />}
            onClose={onClose}
          />
        ) : memberSession ? (
          <MobileDropdown
            label={memberSession.memberName}
            items={navMember}
            icon={<FaUser />}
            onClose={onClose}
          />
        ) : (
          <Link
            to="/login-member"
            className="flex items-center justify-between text-lg text-black hover:text-brand dark:text-fog dark:hover:text-brand"
            onClick={onClose}
          >
            <div className="flex items-center gap-2">
              <FaUser />
              {t("nav.join")}
            </div>
            <IoIosArrowForward className="text-brand" />
          </Link>
        )}

        {/* Chọn ngôn ngữ */}
        <div className="mt-4 border-t border-gray-200 pt-4">
          <LanguageSwitcher mobile />
        </div>

        {/* Toggle dark mode */}
        <div className="mt-4 border-t border-gray-200 pt-4">
          <p className="mb-2 text-sm text-gray-500 dark:text-dust">
            {t("nav.themeLabel")}
          </p>
          <DarkModeToggle />
        </div>
      </div>
    </>
  );
};

export default NavMobileMenu;
