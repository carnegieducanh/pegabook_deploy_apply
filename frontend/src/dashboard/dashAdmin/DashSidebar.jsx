import { Sidebar } from "flowbite-react";
import { BiBuoy } from "react-icons/bi";

import { IoMdPersonAdd } from "react-icons/io";
import { FaBookOpenReader, FaRegAddressBook } from "react-icons/fa6";
import { FaBook } from "react-icons/fa";
import { HiArrowSmRight, HiChartPie, HiViewBoards } from "react-icons/hi";

import userImg from "../../assets/awardbooks.png";
import { FaBarsStaggered, FaXmark } from "react-icons/fa6";
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import "../../styles/DashSelected.css";

const DashSidebar = () => {
  const [selectedItem, setSelectedItem] = useState(null); // State để lưu trạng thái của Sidebar.Item được chọn

  // Function để cập nhật phần tử được chọn khi một Link được click
  const handleItemClick = (item) => {
    setSelectedItem(item);
  };

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const sidebarRef = useRef(null);

  // toggle menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Đóng menu khi click ra ngoài sidebar
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <div ref={sidebarRef}>
      <Sidebar
        aria-label="Sidebar with content separator example"
        className="w-full"
      >
        <div className="flex w-full justify-between">
          <Sidebar.Logo href="/" img={userImg} imgAlt="Flowbite logo">
            Pegabook ❤️!
          </Sidebar.Logo>
          <div className="lg:hidden">
            <button
              onClick={toggleMenu}
              className="text-black focus:outline-none"
            >
              {isMenuOpen ? (
                <FaXmark className="h-5 w-5 text-black" />
              ) : (
                <FaBarsStaggered className="h-5 w-5 text-black" />
              )}
            </button>
          </div>
        </div>

        {/* === Desktop Menu  === */}
        <Sidebar.Items className="hidden lg:block">
          <Sidebar.ItemGroup>
            <Link to={"/admin/dashboard/main"}>
              <Sidebar.Item
                icon={HiChartPie}
                className={selectedItem === "main" ? "selected" : ""}
                onClick={() => handleItemClick("main")}
              >
                Dashboard
              </Sidebar.Item>
            </Link>
            <Link to={"/admin/dashboard/add-member"}>
              <Sidebar.Item
                icon={IoMdPersonAdd}
                className={selectedItem === "add-member" ? "selected" : ""}
                onClick={() => handleItemClick("add-member")}
              >
                Add Member
              </Sidebar.Item>
            </Link>

            <Link to={"/admin/dashboard/manage-members"}>
              <Sidebar.Item
                icon={FaBookOpenReader}
                className={selectedItem === "manage-members" ? "selected" : ""}
                onClick={() => handleItemClick("manage-members")}
              >
                Manage Members
              </Sidebar.Item>
            </Link>

            <Link to={"/admin/dashboard/manage-borrower"}>
              <Sidebar.Item
                icon={FaRegAddressBook}
                className={selectedItem === "manage-borrower" ? "selected" : ""}
                onClick={() => handleItemClick("manage-borrower")}
              >
                Manage Borrower
              </Sidebar.Item>
            </Link>

            <Link to={"/admin/dashboard/manage"}>
              <Sidebar.Item
                icon={FaBook}
                className={selectedItem === "manage" ? "selected" : ""}
                onClick={() => handleItemClick("manage")}
              >
                Manage Books
              </Sidebar.Item>
            </Link>
            <hr />
            <Link to={"/logout"}>
              <Sidebar.Item
                icon={HiArrowSmRight}
                className={selectedItem === "logout" ? "selected" : ""}
                onClick={() => handleItemClick("logout")}
              >
                Log Out
              </Sidebar.Item>
            </Link>
          </Sidebar.ItemGroup>
          {/* <Sidebar.ItemGroup>
            <Sidebar.Item href="#" icon={HiChartPie}>
              Upgrade to Pro
            </Sidebar.Item>
            <Sidebar.Item href="#" icon={HiViewBoards}>
              Documentation
            </Sidebar.Item>
            <Sidebar.Item href="#" icon={BiBuoy}>
              Help
            </Sidebar.Item>
          </Sidebar.ItemGroup> */}
        </Sidebar.Items>

        {/* === MOBILE MENU=== */}
        <div
          className={`overflow-hidden transition-all duration-500 ease-in-out ${isMenuOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"}`}
        >
          <Sidebar.Items>
            <Sidebar.ItemGroup>
              {/* thêm chức năng onClick={() => setIsMenuOpen(false)} để đóng navbar khi chuyển trang */}
              <Link
                to={"/admin/dashboard/main"}
                onClick={() => setIsMenuOpen(false)}
              >
                <Sidebar.Item icon={HiChartPie}>Dashboard</Sidebar.Item>
              </Link>
              <Link
                to={"/admin/dashboard/add-member"}
                onClick={() => setIsMenuOpen(false)}
              >
                <Sidebar.Item icon={IoMdPersonAdd}>Add Member</Sidebar.Item>
              </Link>

              <Link
                to={"/admin/dashboard/manage-members"}
                onClick={() => setIsMenuOpen(false)}
              >
                <Sidebar.Item icon={FaBookOpenReader}>
                  Manage Members
                </Sidebar.Item>
              </Link>

              <Link
                to={"/admin/dashboard/manage-borrower"}
                onClick={() => setIsMenuOpen(false)}
              >
                <Sidebar.Item icon={FaRegAddressBook}>
                  Manage Borrower
                </Sidebar.Item>
              </Link>

              <Link
                to={"/admin/dashboard/manage"}
                onClick={() => setIsMenuOpen(false)}
              >
                <Sidebar.Item icon={FaBook}>Manage Books</Sidebar.Item>
              </Link>
              <hr />
              <Link to={"/logout"} onClick={() => setIsMenuOpen(false)}>
                <Sidebar.Item icon={HiArrowSmRight}>Log Out</Sidebar.Item>
              </Link>
            </Sidebar.ItemGroup>
            {/* <Sidebar.ItemGroup>
              <Sidebar.Item href="#" icon={HiChartPie}>
                Upgrade to Pro
              </Sidebar.Item>
              <Sidebar.Item href="#" icon={HiViewBoards}>
                Documentation
              </Sidebar.Item>
              <Sidebar.Item href="#" icon={BiBuoy}>
                Help
              </Sidebar.Item>
            </Sidebar.ItemGroup> */}
          </Sidebar.Items>
        </div>
      </Sidebar>
    </div>
  );
};
export default DashSidebar;
