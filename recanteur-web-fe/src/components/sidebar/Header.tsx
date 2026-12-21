import React from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@radix-ui/react-dropdown-menu";
import * as Avatar from "@radix-ui/react-avatar";
import Logo from "@/shared/presentation/assets/svg/logo.svg";
import { TokenService } from "@/shared/infra/axios/TokenService";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    // Handle logout logic here
    TokenService.removeUser();
    navigate("/login");
  };
  const handleProfile = () => navigate("/profile");

  return (
    <div className="fixed top-0 left-0 z-50 w-full flex justify-between items-center bg-customColors-secondary_white p-2">
      {/* Logo on the left */}
      <div className="flex items-center">
        <img src={Logo} alt="Logo" className="h-8 w-auto mr-2" />
        {/* <span className="text-white text-lg font-semibold">Your App Name</span> */}
      </div>

      {/* Avatar on the right */}
      <DropdownMenu>
        <DropdownMenuTrigger className="relative outline-none">
          <Avatar.Root className="inline-flex align-middle items-center content-center overflow-hidden select-none outline-none w-11 h-11 rounded-full">
            <Avatar.Image
              src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?&w=128&h=128&dpr=2&q=80"
              alt="Colm Tuite"
              className="rounded-[inherit] w-full h-full object-cover outline-none"
            />
            <Avatar.Fallback className="AvatarFallback" delayMs={600}>
              CT
            </Avatar.Fallback>
          </Avatar.Root>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
          <DropdownMenuItem
            className="w-full text-left block px-4 py-2 text-sm text-gray-700"
            onSelect={handleProfile}
          >
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem
            className="w-full text-left block px-4 py-2 text-sm text-gray-700"
            onSelect={handleLogout}
          >
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default Header;
