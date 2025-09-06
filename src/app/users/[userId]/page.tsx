// import CardList from "@/components/CardList";
// import { Badge } from "@/components/ui/badge";
// import {
//   Breadcrumb,
//   BreadcrumbItem,
//   BreadcrumbLink,
//   BreadcrumbList,
//   BreadcrumbPage,
//   BreadcrumbSeparator,
// } from "@/components/ui/breadcrumb";
// import {
//   HoverCard,
//   HoverCardContent,
//   HoverCardTrigger,
// } from "@/components/ui/hover-card";
// import { Progress } from "@/components/ui/progress";
// import { BadgeCheck, Candy, Citrus, Shield } from "lucide-react";
// import { Sheet, SheetTrigger } from "@/components/ui/sheet";
// import { Button } from "@/components/ui/button";
// import EditUser from "@/components/EditUser";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import AppLineChart from "@/components/AppLineChart";

// const SingleUserPage = () => {
//   return (
//     <div>
//       <Breadcrumb>
//         <BreadcrumbList>
//           <BreadcrumbItem>
//             <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
//           </BreadcrumbItem>
//           <BreadcrumbSeparator />
//           <BreadcrumbItem>
//             <BreadcrumbLink href="/components">Users</BreadcrumbLink>
//           </BreadcrumbItem>
//           <BreadcrumbSeparator />
//           <BreadcrumbItem>
//             <BreadcrumbPage>John Doe</BreadcrumbPage>
//           </BreadcrumbItem>
//         </BreadcrumbList>
//       </Breadcrumb>
//       {/* CONTAINER */}
//       <div className="mt-4 flex flex-col xl:flex-row gap-8">
//         {/* LEFT */}
//         <div className="w-full xl:w-1/3 space-y-6">
//           {/* User Badges container */}
//           <div className="bg-primary-foreground p-4 rounded-lg">
//             <h1 className="text-xl font-semibold">User Badges</h1>
//             <div className="flex gap-4 mt-4">
//               {/* card one */}
//               <HoverCard>
//                 <HoverCardTrigger>
//                   <BadgeCheck
//                     size={36}
//                     className="rounded-full bg-blue-500/30 border-1 border-blue-500/50 p-2"
//                   />
//                 </HoverCardTrigger>
//                 <HoverCardContent>
//                   <h1 className="font-bold mb-2">Verified User</h1>
//                   <p className="text-sm text-muted-foreground">
//                     This User Has Been Verified by the Admin
//                   </p>
//                 </HoverCardContent>
//               </HoverCard>
//               {/* card two */}
//               <HoverCard>
//                 <HoverCardTrigger>
//                   <Citrus
//                     size={36}
//                     className="rounded-full bg-purple-500/30 border-1 border-blue-500/50 p-2"
//                   />
//                 </HoverCardTrigger>
//                 <HoverCardContent>
//                   <h1 className="font-bold mb-2">Popular</h1>
//                   <p className="text-sm text-muted-foreground">
//                     This User has been popular in the community
//                   </p>
//                 </HoverCardContent>
//               </HoverCard>
//               {/* card three */}
//               <HoverCard>
//                 <HoverCardTrigger>
//                   <Candy
//                     size={36}
//                     className="rounded-full bg-indigo-500/30 border-1 border-blue-500/50 p-2"
//                   />
//                 </HoverCardTrigger>
//                 <HoverCardContent>
//                   <h1 className="font-bold mb-2">Awarded</h1>
//                   <p className="text-sm text-muted-foreground">
//                     This User Has Been Awarded for their contributions
//                   </p>
//                 </HoverCardContent>
//               </HoverCard>
//               {/* card four */}
//               <HoverCard>
//                 <HoverCardTrigger>
//                   <Shield
//                     size={36}
//                     className="rounded-full bg-green-500/30 border-1 border-blue-500/50 p-2"
//                   />
//                 </HoverCardTrigger>
//                 <HoverCardContent>
//                   <h1 className="font-bold mb-2">Admin</h1>
//                   <p className="text-sm text-muted-foreground">
//                     This User Has access to all features and can manage users
//                   </p>
//                 </HoverCardContent>
//               </HoverCard>
//             </div>
//           </div>
//           {/* Information container */}
//           <div className="bg-primary-foreground p-4 rounded-lg">
//             <div className="flex items-center justify-between">
//               <h1 className="text-xl font-semibold">User Information</h1>
//               <Sheet>
//                 <SheetTrigger asChild>
//                   <Button variant={"band"}>Edit User</Button>
//                 </SheetTrigger>
//                 <EditUser />
//               </Sheet>
//             </div>

//             <div className="space-y-4 mt-4">
//               <div className="flex flex-col gap-2 mb-8">
//                 <p className="text-sm text-muted-foreground">
//                   Profile Completion
//                 </p>
//                 <Progress value={66} />
//               </div>
//               <div className="flex items-center gap-2">
//                 <span className="font-bold">Username:</span>
//                 <span>John Doe</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <span className="font-bold">Email:</span>
//                 <span>JohnDoe@gmail.com</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <span className="font-bold">Phone:</span>
//                 <span>+1 021-798-3356</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <span className="font-bold">Location:</span>
//                 <span>299 Ferryway Miami USA</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <span className="font-bold">User Role:</span>
//                 <span>
//                   <Badge>Admin</Badge>
//                 </span>
//               </div>
//             </div>
//             <p className="text-sm text-muted-foreground mt-4">
//               Joined on 2025.01.22
//             </p>
//           </div>
//           {/* Card List container */}
//           <div className="bg-primary-foreground p-4 rounded-lg">
//             <CardList title="Recent Transactions" />
//           </div>
//         </div>
//         {/* RIGHT */}
//         <div className="w-full xl:w-2/3 space-y-6">
//           {/* User Card container */}
//           <div className="bg-primary-foreground p-4 rounded-lg space-y-2">
//             <div className="flex items-center gap-2">
//               <Avatar className="size-12">
//                 <AvatarImage src="https://ik.imagekit.io/daxmmbnlp/generated_1756802411864_ppwH7cVWo.png?updatedAt=1756802419087" />
//                 <AvatarFallback>John Doe</AvatarFallback>
//               </Avatar>
//               <h1 className="text-xl gradient-title">John Doe</h1>
//             </div>
//             <p className="text-sm text-muted-foreground mt-4">
//               I love working with people, and live to learn more and always with
//               gratitude and forward present thinking, and always letting go of
//               yesterday, cause it&apos;s gone, and a million miles away, only
//               now is now, and that is where I choose to live. Live to give and
//               receive, and as a adventure... It is all about the experience and
//               jounrney.
//             </p>
//           </div>
//           {/* Chart container */}
//           <div className="bg-primary-foreground p-4 rounded-lg">
//             <h1 className="text-xl gradient-title">User Activity</h1>
//             <AppLineChart />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SingleUserPage;
// "use client";

// import { useUser } from "@clerk/nextjs";
// import { useQuery } from "convex/react";
// import { api } from "../../../../convex/_generated/api";
// import { useRouter } from "next/navigation";
// import { useEffect, useMemo } from "react";
// import { motion } from "framer-motion";
// import CardList from "@/components/CardList";
// import { Badge } from "@/components/ui/badge";
// import {
//   Breadcrumb,
//   BreadcrumbItem,
//   BreadcrumbLink,
//   BreadcrumbList,
//   BreadcrumbPage,
//   BreadcrumbSeparator,
// } from "@/components/ui/breadcrumb";
// import {
//   HoverCard,
//   HoverCardContent,
//   HoverCardTrigger,
// } from "@/components/ui/hover-card";
// import { Progress } from "@/components/ui/progress";
// import { Skeleton } from "@/components/ui/skeleton";
// import { BadgeCheck, Candy, Citrus, Shield } from "lucide-react";
// import { Sheet, SheetTrigger } from "@/components/ui/sheet";
// import { Button } from "@/components/ui/button";
// import EditUser from "@/components/EditUser";
// import CreateTransaction from "@/components/CreateTransaction";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import AppLineChart from "@/components/AppLineChart";

// // Type for user data from Convex
// interface User {
//   _id: string;
//   clerkId: string;
//   name: string;
//   email: string;
//   imageUrl: string;
//   phone?: string;
//   location?: string;
//   bio?: string;
//   role?: "admin" | "user";
//   createdAt?: number;
// }

// // Animation variants
// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 20 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
// };

// const SingleUserPage = ({ params }: { params: { userId: string } }) => {
//   const { user, isSignedIn, isLoaded } = useUser();
//   const router = useRouter();
//   const currentUser = useQuery(api.users.getUserByClerkId, {
//     clerkId: params.userId,
//   }) as User | null;

//   // Debug: Log authentication and query status
//   useEffect(() => {
//     console.log(
//       "isLoaded:",
//       isLoaded,
//       "isSignedIn:",
//       isSignedIn,
//       "userId:",
//       user?.id,
//       "params.userId:",
//       params.userId,
//       "currentUser:",
//       currentUser
//     );
//     if (isLoaded && (!isSignedIn || user?.id !== params.userId)) {
//       console.log("Redirecting to / due to auth mismatch");
//       router.push("/");
//     }
//   }, [isLoaded, isSignedIn, user, params.userId, router, currentUser]);

//   // Calculate profile completion
//   const profileCompletion = useMemo(() => {
//     if (!currentUser) return 0;
//     let completed = 0;
//     if (currentUser.name) completed += 25;
//     if (currentUser.email) completed += 25;
//     if (currentUser.phone) completed += 25;
//     if (currentUser.location) completed += 25;
//     return completed;
//   }, [currentUser]);

//   // Handle loading states separately
//   if (!isLoaded) {
//     return (
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         className="p-4"
//       >
//         <p className="text-red-500">Loading authentication...</p>
//         <Skeleton className="w-full h-8 mb-4" />
//         <div className="flex flex-col xl:flex-row gap-8">
//           <div className="w-full xl:w-1/3 space-y-6">
//             <Skeleton className="w-full h-40" />
//             <Skeleton className="w-full h-60" />
//             <Skeleton className="w-full h-40" />
//           </div>
//           <div className="w-full xl:w-2/3 space-y-6">
//             <Skeleton className="w-full h-20" />
//             <Skeleton className="w-full h-60" />
//           </div>
//         </div>
//       </motion.div>
//     );
//   }

//   if (!currentUser) {
//     return (
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         className="p-4"
//       >
//         <Breadcrumb>
//           <BreadcrumbList>
//             <BreadcrumbItem>
//               <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
//             </BreadcrumbItem>
//             <BreadcrumbSeparator />
//             <BreadcrumbItem>
//               <BreadcrumbLink href="/users">Users</BreadcrumbLink>
//             </BreadcrumbItem>
//             <BreadcrumbSeparator />
//             <BreadcrumbItem>
//               <BreadcrumbPage>User</BreadcrumbPage>
//             </BreadcrumbItem>
//           </BreadcrumbList>
//         </Breadcrumb>
//         <p className="text-red-500 mt-4">
//           User not found for clerkId: {params.userId}
//         </p>
//       </motion.div>
//     );
//   }

//   return (
//     <motion.div
//       variants={containerVariants}
//       initial="hidden"
//       animate="visible"
//       className="p-4"
//     >
//       <Breadcrumb>
//         <BreadcrumbList>
//           <BreadcrumbItem>
//             <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
//           </BreadcrumbItem>
//           <BreadcrumbSeparator />
//           <BreadcrumbItem>
//             <BreadcrumbLink href="/users">Users</BreadcrumbLink>
//           </BreadcrumbItem>
//           <BreadcrumbSeparator />
//           <BreadcrumbItem>
//             <BreadcrumbPage>{currentUser.name || "User"}</BreadcrumbPage>
//           </BreadcrumbItem>
//         </BreadcrumbList>
//       </Breadcrumb>

//       {/* CONTAINER */}
//       <div className="mt-4 flex flex-col xl:flex-row gap-8">
//         {/* LEFT */}
//         <motion.div
//           variants={itemVariants}
//           className="w-full xl:w-1/3 space-y-6"
//         >
//           {/* User Badges container */}
//           <div className="bg-primary-foreground p-4 rounded-lg dark:bg-gray-800">
//             <h1 className="text-xl font-semibold">User Badges</h1>
//             <div className="flex flex-wrap gap-4 mt-4">
//               <HoverCard>
//                 <HoverCardTrigger>
//                   <BadgeCheck
//                     size={36}
//                     className="rounded-full bg-blue-500/20 border border-blue-500/50 p-2 hover:bg-blue-500/30 transition-colors"
//                   />
//                 </HoverCardTrigger>
//                 <HoverCardContent>
//                   <h1 className="font-bold mb-2">Verified User</h1>
//                   <p className="text-sm text-muted-foreground">
//                     This User Has Been Verified by the Admin
//                   </p>
//                 </HoverCardContent>
//               </HoverCard>
//               <HoverCard>
//                 <HoverCardTrigger>
//                   <Citrus
//                     size={36}
//                     className="rounded-full bg-purple-500/20 border border-purple-500/50 p-2 hover:bg-purple-500/30 transition-colors"
//                   />
//                 </HoverCardTrigger>
//                 <HoverCardContent>
//                   <h1 className="font-bold mb-2">Popular</h1>
//                   <p className="text-sm text-muted-foreground">
//                     This User has been popular in the community
//                   </p>
//                 </HoverCardContent>
//               </HoverCard>
//               <HoverCard>
//                 <HoverCardTrigger>
//                   <Candy
//                     size={36}
//                     className="rounded-full bg-indigo-500/20 border border-indigo-500/50 p-2 hover:bg-indigo-500/30 transition-colors"
//                   />
//                 </HoverCardTrigger>
//                 <HoverCardContent>
//                   <h1 className="font-bold mb-2">Awarded</h1>
//                   <p className="text-sm text-muted-foreground">
//                     This User Has Been Awarded for their contributions
//                   </p>
//                 </HoverCardContent>
//               </HoverCard>
//               {currentUser.role === "admin" && (
//                 <HoverCard>
//                   <HoverCardTrigger>
//                     <Shield
//                       size={36}
//                       className="rounded-full bg-green-500/20 border border-green-500/50 p-2 hover:bg-green-500/30 transition-colors"
//                     />
//                   </HoverCardTrigger>
//                   <HoverCardContent>
//                     <h1 className="font-bold mb-2">Admin</h1>
//                     <p className="text-sm text-muted-foreground">
//                       This User Has access to all features and can manage users
//                     </p>
//                   </HoverCardContent>
//                 </HoverCard>
//               )}
//             </div>
//           </div>

//           {/* Information container */}
//           <div className="bg-primary-foreground p-4 rounded-lg dark:bg-gray-800">
//             <div className="flex items-center justify-between">
//               <h1 className="text-xl font-semibold">User Information</h1>
//               <div className="flex gap-2">
//                 <Sheet>
//                   <SheetTrigger asChild>
//                     <Button
//                       variant="outline"
//                       className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white hover:from-purple-600 hover:to-indigo-600"
//                     >
//                       Edit User
//                     </Button>
//                   </SheetTrigger>
//                   <EditUser user={currentUser} />
//                 </Sheet>
//                 <Sheet>
//                   <SheetTrigger asChild>
//                     <Button
//                       variant="outline"
//                       className="bg-gradient-to-r from-green-500 to-teal-500 text-white hover:from-green-600 hover:to-teal-600"
//                     >
//                       Add Transaction
//                     </Button>
//                   </SheetTrigger>
//                   <CreateTransaction userId={params.userId} />
//                 </Sheet>
//               </div>
//             </div>
//             <div className="space-y-4 mt-4">
//               <div className="flex flex-col gap-2 mb-8">
//                 <p className="text-sm text-muted-foreground">
//                   Profile Completion
//                 </p>
//                 <Progress value={profileCompletion} className="h-2" />
//               </div>
//               <motion.div
//                 variants={itemVariants}
//                 className="flex items-center gap-2"
//               >
//                 <span className="font-bold">Username:</span>
//                 <span>{currentUser.name || "N/A"}</span>
//               </motion.div>
//               <motion.div
//                 variants={itemVariants}
//                 className="flex items-center gap-2"
//               >
//                 <span className="font-bold">Email:</span>
//                 <span>{currentUser.email || "N/A"}</span>
//               </motion.div>
//               <motion.div
//                 variants={itemVariants}
//                 className="flex items-center gap-2"
//               >
//                 <span className="font-bold">Phone:</span>
//                 <span>{currentUser.phone || "N/A"}</span>
//               </motion.div>
//               <motion.div
//                 variants={itemVariants}
//                 className="flex items-center gap-2"
//               >
//                 <span className="font-bold">Location:</span>
//                 <span>{currentUser.location || "N/A"}</span>
//               </motion.div>
//               <motion.div
//                 variants={itemVariants}
//                 className="flex items-center gap-2"
//               >
//                 <span className="font-bold">User Role:</span>
//                 <span>
//                   <Badge
//                     className={
//                       currentUser.role === "admin"
//                         ? "bg-green-500 hover:bg-green-600"
//                         : "bg-blue-500 hover:bg-blue-600"
//                     }
//                   >
//                     {currentUser.role || "user"}
//                   </Badge>
//                 </span>
//               </motion.div>
//             </div>
//             <p className="text-sm text-muted-foreground mt-4">
//               Joined on{" "}
//               {currentUser.createdAt
//                 ? new Date(currentUser.createdAt).toLocaleDateString()
//                 : "N/A"}
//             </p>
//           </div>

//           {/* Card List container */}
//           <motion.div
//             variants={itemVariants}
//             className="bg-primary-foreground p-4 rounded-lg dark:bg-gray-800"
//           >
//             <CardList title="Recent Transactions" userId={params.userId} />
//           </motion.div>
//         </motion.div>

//         {/* RIGHT */}
//         <motion.div
//           variants={itemVariants}
//           className="w-full xl:w-2/3 space-y-6"
//         >
//           {/* User Card container */}
//           <div className="bg-primary-foreground p-4 rounded-lg space-y-2 dark:bg-gray-800">
//             <div className="flex items-center gap-2">
//               <Avatar className="size-12">
//                 <AvatarImage src={currentUser.imageUrl || ""} />
//                 <AvatarFallback>
//                   {currentUser.name?.slice(0, 2) || "U"}
//                 </AvatarFallback>
//               </Avatar>
//               <h1 className="text-xl bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">
//                 {currentUser.name || "User"}
//               </h1>
//             </div>
//             <p className="text-sm text-muted-foreground mt-4">
//               {currentUser.bio || "No bio available."}
//             </p>
//           </div>

//           {/* Chart container */}
//           <motion.div
//             variants={itemVariants}
//             className="bg-primary-foreground p-4 rounded-lg dark:bg-gray-800"
//           >
//             <h1 className="text-xl bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">
//               User Activity
//             </h1>
//             <AppLineChart userId={params.userId} />
//           </motion.div>
//         </motion.div>
//       </div>
//     </motion.div>
//   );
// };

// export default SingleUserPage;
"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import CardList from "@/components/CardList";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { BadgeCheck, Candy, Citrus, Shield } from "lucide-react";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import EditUser from "@/components/EditUser";
import CreateTransaction from "@/components/CreateTransaction";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import AppLineChart from "@/components/AppLineChart";

// Type for user data from Convex
interface User {
  _id: string;
  clerkId: string;
  name: string;
  email: string;
  imageUrl: string;
  phone?: string;
  location?: string;
  bio?: string;
  role?: "admin" | "user";
  createdAt?: number;
}

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const SingleUserPage = ({ params }: { params: { userId: string } }) => {
  const { user, isSignedIn, isLoaded } = useUser();
  const router = useRouter();
  const currentUser = useQuery(api.users.getUserByClerkId, {
    clerkId: params.userId,
  }) as User | null;

  // Debug: Log authentication and query status
  useEffect(() => {
    console.log(
      "isLoaded:",
      isLoaded,
      "isSignedIn:",
      isSignedIn,
      "userId:",
      user?.id,
      "params.userId:",
      params.userId,
      "currentUser:",
      currentUser
    );
    // Re-enable redirect after confirming rendering works
    // if (isLoaded && currentUser !== undefined && (!isSignedIn || user?.id !== params.userId)) {
    //   console.log("Redirecting to / due to auth mismatch");
    //   router.push("/");
    // }
  }, [isLoaded, isSignedIn, user, params.userId, router, currentUser]);

  // Calculate profile completion
  const profileCompletion = useMemo(() => {
    if (!currentUser) return 0;
    let completed = 0;
    if (currentUser.name) completed += 25;
    if (currentUser.email) completed += 25;
    if (currentUser.phone) completed += 25;
    if (currentUser.location) completed += 25;
    return completed;
  }, [currentUser]);

  // Handle loading state
  if (!isLoaded) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="p-4"
      >
        <p className="text-yellow-500">Loading authentication...</p>
        <Skeleton className="w-full h-8 mb-4" />
        <div className="flex flex-col xl:flex-row gap-8">
          <div className="w-full xl:w-1/3 space-y-6">
            <Skeleton className="w-full h-40" />
            <Skeleton className="w-full h-60" />
            <Skeleton className="w-full h-40" />
          </div>
          <div className="w-full xl:w-2/3 space-y-6">
            <Skeleton className="w-full h-20" />
            <Skeleton className="w-full h-60" />
          </div>
        </div>
      </motion.div>
    );
  }

  // Handle user not found or still loading
  if (currentUser === null || currentUser === undefined) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="p-4"
      >
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/users">Users</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>User</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <p className="text-red-500 mt-4">
          {currentUser === null
            ? `User not found for clerkId: ${params.userId}. Please ensure the user is created in the database.`
            : `Fetching user data for clerkId: ${params.userId}...`}
        </p>
        <Skeleton className="w-full h-8 mb-4" />
        <div className="flex flex-col xl:flex-row gap-8">
          <div className="w-full xl:w-1/3 space-y-6">
            <Skeleton className="w-full h-40" />
            <Skeleton className="w-full h-60" />
            <Skeleton className="w-full h-40" />
          </div>
          <div className="w-full xl:w-2/3 space-y-6">
            <Skeleton className="w-full h-20" />
            <Skeleton className="w-full h-60" />
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      key={currentUser._id} // Force re-render when user loads
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-4"
    >
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/users">Users</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{currentUser.name || "User"}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* CONTAINER */}
      <div className="mt-4 flex flex-col xl:flex-row gap-8">
        {/* LEFT */}
        <motion.div
          variants={itemVariants}
          className="w-full xl:w-1/3 space-y-6"
        >
          {/* User Badges container */}
          <div className="bg-primary-foreground p-4 rounded-lg dark:bg-gray-800">
            <h1 className="text-xl font-semibold">User Badges</h1>
            <div className="flex flex-wrap gap-4 mt-4">
              <HoverCard>
                <HoverCardTrigger>
                  <BadgeCheck
                    size={36}
                    className="rounded-full bg-blue-500/20 border border-blue-500/50 p-2 hover:bg-blue-500/30 transition-colors"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Verified User</h1>
                  <p className="text-sm text-muted-foreground">
                    This User Has Been Verified by the Admin
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Citrus
                    size={36}
                    className="rounded-full bg-purple-500/20 border border-purple-500/50 p-2 hover:bg-purple-500/30 transition-colors"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Popular</h1>
                  <p className="text-sm text-muted-foreground">
                    This User has been popular in the community
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Candy
                    size={36}
                    className="rounded-full bg-indigo-500/20 border border-indigo-500/50 p-2 hover:bg-indigo-500/30 transition-colors"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Awarded</h1>
                  <p className="text-sm text-muted-foreground">
                    This User Has Been Awarded for their contributions
                  </p>
                </HoverCardContent>
              </HoverCard>
              {currentUser.role === "admin" && (
                <HoverCard>
                  <HoverCardTrigger>
                    <Shield
                      size={36}
                      className="rounded-full bg-green-500/20 border border-green-500/50 p-2 hover:bg-green-500/30 transition-colors"
                    />
                  </HoverCardTrigger>
                  <HoverCardContent>
                    <h1 className="font-bold mb-2">Admin</h1>
                    <p className="text-sm text-muted-foreground">
                      This User Has access to all features and can manage users
                    </p>
                  </HoverCardContent>
                </HoverCard>
              )}
            </div>
          </div>

          {/* Information container */}
          <div className="bg-primary-foreground p-4 rounded-lg dark:bg-gray-800">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-semibold">User Information</h1>
              <div className="flex gap-2">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button
                      variant="outline"
                      className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white hover:from-purple-600 hover:to-indigo-600"
                    >
                      Edit User
                    </Button>
                  </SheetTrigger>
                  <EditUser user={currentUser} />
                </Sheet>
                <Sheet>
                  <SheetTrigger asChild>
                    <Button
                      variant="outline"
                      className="bg-gradient-to-r from-green-500 to-teal-500 text-white hover:from-green-600 hover:to-teal-600"
                    >
                      Add Transaction
                    </Button>
                  </SheetTrigger>
                  <CreateTransaction userId={params.userId} />
                </Sheet>
              </div>
            </div>
            <div className="space-y-4 mt-4">
              <div className="flex flex-col gap-2 mb-8">
                <p className="text-sm text-muted-foreground">
                  Profile Completion
                </p>
                <Progress value={profileCompletion} className="h-2" />
              </div>
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-2"
              >
                <span className="font-bold">Username:</span>
                <span>{currentUser.name || "N/A"}</span>
              </motion.div>
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-2"
              >
                <span className="font-bold">Email:</span>
                <span>{currentUser.email || "N/A"}</span>
              </motion.div>
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-2"
              >
                <span className="font-bold">Phone:</span>
                <span>{currentUser.phone || "N/A"}</span>
              </motion.div>
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-2"
              >
                <span className="font-bold">Location:</span>
                <span>{currentUser.location || "N/A"}</span>
              </motion.div>
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-2"
              >
                <span className="font-bold">User Role:</span>
                <span>
                  <Badge
                    className={
                      currentUser.role === "admin"
                        ? "bg-green-500 hover:bg-green-600"
                        : "bg-blue-500 hover:bg-blue-600"
                    }
                  >
                    {currentUser.role || "user"}
                  </Badge>
                </span>
              </motion.div>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Joined on{" "}
              {currentUser.createdAt
                ? new Date(currentUser.createdAt).toLocaleDateString()
                : "N/A"}
            </p>
          </div>

          {/* Card List container */}
          <motion.div
            variants={itemVariants}
            className="bg-primary-foreground p-4 rounded-lg dark:bg-gray-800"
          >
            <CardList title="Recent Transactions" userId={params.userId} />
          </motion.div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          variants={itemVariants}
          className="w-full xl:w-2/3 space-y-6"
        >
          {/* User Card container */}
          <div className="bg-primary-foreground p-4 rounded-lg space-y-2 dark:bg-gray-800">
            <div className="flex items-center gap-2">
              <Avatar className="size-12">
                <AvatarImage src={currentUser.imageUrl || ""} />
                <AvatarFallback>
                  {currentUser.name?.slice(0, 2) || "U"}
                </AvatarFallback>
              </Avatar>
              <h1 className="text-xl bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">
                {currentUser.name || "User"}
              </h1>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              {currentUser.bio || "No bio available."}
            </p>
          </div>

          {/* Chart container */}
          <motion.div
            variants={itemVariants}
            className="bg-primary-foreground p-4 rounded-lg dark:bg-gray-800"
          >
            <h1 className="text-xl bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">
              User Activity
            </h1>
            <AppLineChart userId={params.userId} />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default SingleUserPage;
