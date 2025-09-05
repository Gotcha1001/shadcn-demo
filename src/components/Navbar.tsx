// "use client";
// import {
//   ArrowBigLeft,
//   ArrowBigRight,
//   LogOut,
//   Moon,
//   Settings,
//   SquareMenu,
//   Sun,
//   User,
// } from "lucide-react";
// import Link from "next/link";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Button } from "./ui/button";
// import { useTheme } from "next-themes";
// import { SidebarTrigger, useSidebar } from "./ui/sidebar";

// const Navbar = () => {
//   const { theme, setTheme } = useTheme();
//   const { toggleSidebar, open } = useSidebar();

//   return (
//     <nav className="p-4 flex items-center justify-between sticky top-0 gradient-background2 z-10">
//       {/* LEFT */}
//       {/* <SidebarTrigger /> */}
//       <Button variant={"ghost"} onClick={toggleSidebar}>
//         {open ? <ArrowBigLeft /> : <ArrowBigRight />}
//       </Button>
//       {/* RIGHT */}
//       <div className="flex items-center gap-4">
//         <Link href="/">Dashboard</Link>
//         {/* Theme menu */}
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button
//               variant="outline"
//               size="icon"
//               className="hover:scale-110 transition-all ease-in-out"
//             >
//               <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
//               <Moon className="absolute h-[1.2rem] w-[1.2rem] text-yellow-400 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
//               <span className="sr-only">Toggle theme</span>
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end">
//             <DropdownMenuItem onClick={() => setTheme("light")}>
//               Light
//             </DropdownMenuItem>
//             <DropdownMenuItem onClick={() => setTheme("dark")}>
//               Dark
//             </DropdownMenuItem>
//             <DropdownMenuItem onClick={() => setTheme("system")}>
//               System
//             </DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//         {/* Avatar User menu */}
//         <DropdownMenu>
//           <DropdownMenuTrigger>
//             <Avatar>
//               <AvatarImage src="https://ik.imagekit.io/daxmmbnlp/generated_1756802411864_ppwH7cVWo.png?updatedAt=1756802419087" />
//               <AvatarFallback>CN</AvatarFallback>
//             </Avatar>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent sideOffset={10}>
//             <DropdownMenuLabel>My Account</DropdownMenuLabel>
//             <DropdownMenuSeparator />
//             <DropdownMenuItem>
//               <User className="h-[1.2rem] w-[1.2rem] mr-2 text-teal-500" />
//               Profile
//             </DropdownMenuItem>
//             <DropdownMenuItem>
//               <Settings className="h-[1.2rem] w-[1.2rem] mr-2 text-teal-500" />
//               Settings
//             </DropdownMenuItem>
//             <DropdownMenuItem className="text-red-500">
//               <LogOut className="h-[1.2rem] w-[1.2rem] mr-2 text-teal-500" />
//               Logout
//             </DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

"use client";

import {
  ArrowBigLeft,
  ArrowBigRight,
  LogOut,
  Moon,
  Settings,
  SquareMenu,
  Sun,
  User,
} from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "./ui/button";
import { useTheme } from "next-themes";
import { SidebarTrigger, useSidebar } from "./ui/sidebar";
import { usePathname } from "next/navigation"; // For active route

const Navbar = () => {
  const { theme, setTheme } = useTheme();
  const { toggleSidebar, open } = useSidebar();
  const pathname = usePathname();

  return (
    <nav className="p-4 flex items-center justify-between sticky top-0 gradient-background2 z-10">
      {/* LEFT */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={toggleSidebar}>
          {open ? <ArrowBigLeft /> : <ArrowBigRight />}
        </Button>
        <Link
          href="/"
          className={pathname === "/" ? "text-indigo-600 font-semibold" : ""}
        >
          Dashboard
        </Link>
        <Link
          href="/payments"
          className={
            pathname === "/payments" ? "text-indigo-600 font-semibold" : ""
          }
        >
          Payments
        </Link>
        <Link
          href="/users"
          className={
            pathname.startsWith("/users") ? "text-indigo-600 font-semibold" : ""
          }
        >
          Users
        </Link>
      </div>
      {/* RIGHT */}
      <div className="flex items-center gap-4">
        {/* Theme menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="hover:scale-110 transition-all ease-in-out"
            >
              <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] text-yellow-400 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setTheme("light")}>
              Light
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("dark")}>
              Dark
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("system")}>
              System
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        {/* Avatar User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Avatar>
              <AvatarImage src="https://ik.imagekit.io/daxmmbnlp/generated_1756802411864_ppwH7cVWo.png?updatedAt=1756802419087" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent sideOffset={10}>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="h-[1.2rem] w-[1.2rem] mr-2 text-teal-500" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="h-[1.2rem] w-[1.2rem] mr-2 text-teal-500" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem className="text-red-500">
              <LogOut className="h-[1.2rem] w-[1.2rem] mr-2 text-teal-500" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
};

export default Navbar;
