import { useEffect, useState } from "react";
import Header from "./Header";
// import { Drawer, DrawerTrigger, DrawerContent } from '@radix-ui/react-drawer';
import { MenuIcon, X, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import _ from "lodash";
import { sidebarConfig } from "./sideBarConfig";

// Reusable Menu Component
const Menu = ({ title, items }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <li className="mb-2 hover:text-customColors-secondary_white  ">
      <div
        onClick={toggleMenu}
        className={`flex items-center  justify-between align-middle text-black text-sm 
        hover:bg-customColors-primary_semi_dark hover:text-white px-2 py-1 rounded 
        cursor-pointer  ${
          isOpen ? "text-customColors-primary_semi_dark" : "black"
        }`}
      >
        <span className={`pr-2 font-semibold`} style={{ fontSize: "12px" }}>
          {_.toUpper(title)}
        </span>
        <ChevronRight
          className={`transform transition-transform duration-300 ${
            isOpen ? "rotate-90" : ""
          }`}
        />
      </div>
      <ul
        className={`pl-4 transition-all duration-300 ease-in-out  ${
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 hidden"
        }`}
      >
        {items.map((item: any, index: any) => (
          <li key={index}>
            <Link
              to={item.route}
              className="text-black text-sm hover:bg-customColors-primary_semi_dark hover:text-white px-2 py-1 rounded block"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
};

const Sidebar = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMediumScreen, setIsMediumScreen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMediumScreen(window.innerWidth <= 768); // Adjust breakpoint as needed
    };

    handleResize(); // Set initial screen size
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div>
      {/* Topbar */}
      <Header />

      <div className="flex h-screen relative border-r bg-white border-slate-300 overflow-hidden">
        <div
          className="absolute top-20 right-5 z-50"
          style={{ border: "1px solid black", borderRadius: "50%" }}
        >
          {/* Menu Icon */}
          {isMediumScreen && (
            <button className="md:hidden p-2 z-50" onClick={toggleSidebar}>
              {isOpen ? <X /> : <MenuIcon className="w-6 h-6 z-50" />}
            </button>
          )}
        </div>
        {/* Sidebar */}
        <div
          className={`${
            isMediumScreen ? "fixed" : "md:relative"
          } top-14  sm:h-screen bg-customColors-secondary_white z-50 w-[260px] text-black p-4 transition-all duration-300 ${
            isMediumScreen ? (isOpen ? "left-0" : "-left-full") : ""
          }`}
        >
          <nav>
            <ul>
              {sidebarConfig.map(
                (ele: {
                  title: string;
                  pages: { name: string; route: string }[];
                }) => {
                  return (
                    <Menu
                      title={ele.title}
                      items={ele?.pages}
                      key={ele.title}
                    />
                  );
                }
              )}
            </ul>
          </nav>
        </div>
        {/* The Main Body for all the protected content */}
        <div className="w-full overflow-auto mt-16 bg-gray-200 p-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
