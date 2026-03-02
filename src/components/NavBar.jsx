import React, { useContext } from "react";
import {
  Navbar as HeroUINavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Input,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
} from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { SearchIcon } from "./SearchIcon";
import { MoonIcon, SunIcon } from "./ThemeIcons";
import { ThemeContext } from "../contexts/ThemeContext";
import { AuthContext } from "../contexts/AuthContext";
import { Button } from "@heroui/react";


export default function NavBar() {

  const navigate = useNavigate();

  const { setUserToken, userData, isLoading: isAuthLoading } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);



  function logout() {
    localStorage.removeItem("token");
    setUserToken(null)

    navigate("/signin");
  }
  return (
    <HeroUINavbar isBordered>

      {/* LEFT SIDE */}
      <NavbarContent justify="start">
        <NavbarBrand className="mr-4">
          <p className="hidden sm:block font-bold text-inherit">
            Social Hub
            {/* {counter} */}
          </p>
        </NavbarBrand>

        <NavbarContent className="hidden sm:flex gap-4">

          <NavbarItem>
            <NavLink
              to="/Feed"
              className={({ isActive }) =>
                isActive
                  ? "text-secondary font-semibold"
                  : "text-foreground"
              }
            >
              Feed
            </NavLink>
          </NavbarItem>

          <NavbarItem>
            <NavLink
              to="/Profile"
              className={({ isActive }) =>
                isActive
                  ? "text-secondary font-semibold"
                  : "text-foreground"
              }
            >
              Profile
            </NavLink>
          </NavbarItem>

          <NavbarItem>
            <NavLink
              to="/Settings"
              className={({ isActive }) =>
                isActive
                  ? "text-secondary font-semibold"
                  : "text-foreground"
              }
            >
              Settings
            </NavLink>
          </NavbarItem>

        </NavbarContent>
      </NavbarContent>

      {/* RIGHT SIDE */}
      <NavbarContent justify="end" className="items-center">

        <Button
          isIconOnly
          variant="light"
          onPress={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <MoonIcon size={20} /> : <SunIcon size={20} />}
        </Button>

        <Input
          classNames={{
            base: "max-w-full sm:max-w-[10rem] h-10",
            mainWrapper: "h-full",
            input: "text-small",
            inputWrapper:
              "h-full font-normal text-default-500 bg-default-400/20 dark:bg-default-500/20",
          }}
          placeholder="Type to search..."
          size="sm"
          startContent={<SearchIcon size={18} />}
          type="search"
        />

        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              isBordered
              as="button"
              className="transition-transform"
              color="secondary"
              name="User"
              size="sm"
              src={userData?.photo || userData?.profileImage}
            />
          </DropdownTrigger>

          <DropdownMenu aria-label="Profile Actions" variant="flat">
            <DropdownItem key="email">
              {isAuthLoading ? "Loading..." : userData?.email || "Guest User"}
            </DropdownItem>

            <DropdownItem key="logout" color="danger"
              onClick={logout}>
              Log Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>

      </NavbarContent>
    </HeroUINavbar>
  );
}
