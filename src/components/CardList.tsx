// "use client";

// import Image from "next/image";
// import { Card, CardContent, CardFooter, CardTitle } from "./ui/card";
// import { Badge } from "./ui/badge";
// import { motion, useInView } from "framer-motion";
// import { useRef } from "react";
// import FeatureMotionWrapper from "@/app/components/FeatureMotionWrapper";

// const popularContent = [
//   {
//     id: 1,
//     title: "JavaScript Tutorial",
//     badge: "Coding",
//     image:
//       "https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg?auto=compress&cs=tinysrgb&w=800",
//     count: 4300,
//   },
//   {
//     id: 2,
//     title: "Tech Trends 2025",
//     badge: "Tech",
//     image:
//       "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800",
//     count: 3200,
//   },
//   {
//     id: 3,
//     title: "The Future of AI",
//     badge: "AI",
//     image:
//       "https://images.pexels.com/photos/2007647/pexels-photo-2007647.jpeg?auto=compress&cs=tinysrgb&w=800",
//     count: 2400,
//   },
//   {
//     id: 4,
//     title: "React Hooks Explained",
//     badge: "Coding",
//     image:
//       "https://images.pexels.com/photos/943096/pexels-photo-943096.jpeg?auto=compress&cs=tinysrgb&w=800",
//     count: 1500,
//   },
//   {
//     id: 5,
//     title: "Image Generation with AI",
//     badge: "AI",
//     image:
//       "https://images.pexels.com/photos/3094799/pexels-photo-3094799.jpeg?auto=compress&cs=tinysrgb&w=800",
//     count: 1200,
//   },
// ];

// const latestTransactions = [
//   {
//     id: 1,
//     title: "Subscription Renewal",
//     badge: "John Doe",
//     image:
//       "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=800",
//     count: 1400,
//   },
//   {
//     id: 2,
//     title: "Payment for Services",
//     badge: "Jane Smith",
//     image:
//       "https://images.pexels.com/photos/4969918/pexels-photo-4969918.jpeg?auto=compress&cs=tinysrgb&w=800",
//     count: 2100,
//   },
//   {
//     id: 3,
//     title: "Subscription Renewal",
//     badge: "Michael Johnson",
//     image:
//       "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=800",
//     count: 1300,
//   },
//   {
//     id: 4,
//     title: "Payment for Services",
//     badge: "Lily Adams",
//     image:
//       "https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=800",
//     count: 2500,
//   },
//   {
//     id: 5,
//     title: "Subscription Renewal",
//     badge: "Sam Brown",
//     image:
//       "https://images.pexels.com/photos/1680175/pexels-photo-1680175.jpeg?auto=compress&cs=tinysrgb&w=800",
//     count: 1400,
//   },
// ];

// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.1,
//       delayChildren: 0.2,
//     },
//   },
// };

// const cardVariants = {
//   hidden: {
//     opacity: 0,
//     y: 20,
//     scale: 0.95,
//   },
//   visible: {
//     opacity: 1,
//     y: 0,
//     scale: 1,
//     transition: {
//       duration: 0.6,
//       ease: [0.25, 0.46, 0.45, 0.94] as const,
//     },
//   },
// };

// const titleVariants = {
//   hidden: {
//     opacity: 0,
//     y: -20,
//   },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.8,
//       ease: [0.25, 0.46, 0.45, 0.94] as const,
//     },
//   },
// };

// const CardList = ({ title }: { title: string }) => {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, margin: "-50px" });

//   const list =
//     title === "Popular Content" ? popularContent : latestTransactions;

//   return (
//     <motion.div
//       ref={ref}
//       className="space-y-6"
//       initial="hidden"
//       animate={isInView ? "visible" : "hidden"}
//     >
//       <motion.h1
//         className="text-xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-8"
//         variants={titleVariants}
//       >
//         {title}
//       </motion.h1>

//       <motion.div className="flex flex-col gap-3" variants={containerVariants}>
//         {list.map((item, index) => (
//           <FeatureMotionWrapper key={index} index={index}>
//             <motion.div
//               variants={cardVariants}
//               whileHover={{
//                 scale: 1.02,
//                 y: -2,
//                 transition: { duration: 0.2 },
//               }}
//               whileTap={{ scale: 0.98 }}
//             >
//               <Card className="group relative overflow-hidden bg-gradient-to-r from-slate-50/50 via-white/80 to-slate-50/50 dark:from-slate-800/50 dark:via-slate-900/80 dark:to-slate-800/50 backdrop-blur-sm border border-slate-200/60 dark:border-slate-700/60 hover:border-purple-300/60 dark:hover:border-purple-500/60 transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-purple-500/10">
//                 {/* Animated background gradient */}
//                 <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

//                 <div className="relative flex flex-row items-center justify-between gap-4 p-4">
//                   <motion.div
//                     className="relative w-12 h-12 rounded-xl overflow-hidden shadow-md ring-2 ring-white/50 dark:ring-slate-700/50"
//                     whileHover={{
//                       scale: 1.1,
//                       rotate: 2,
//                       transition: { duration: 0.3 },
//                     }}
//                   >
//                     <Image
//                       src={item.image}
//                       alt={item.title}
//                       fill
//                       className="object-cover transition-transform duration-500 group-hover:scale-110"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//                   </motion.div>

//                   <CardContent className="p-0 flex-1 space-y-2">
//                     <CardTitle className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors duration-300">
//                       {item.title}
//                     </CardTitle>

//                     <motion.div
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                     >
//                       <Badge
//                         variant="secondary"
//                         className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300 border-purple-200/50 dark:border-purple-500/30 hover:from-purple-200 hover:to-pink-200 dark:hover:from-purple-800/40 dark:hover:to-pink-800/40 transition-all duration-300 text-xs font-medium"
//                       >
//                         {item.badge}
//                       </Badge>
//                     </motion.div>
//                   </CardContent>

//                   <CardFooter className="p-0">
//                     <motion.div
//                       className="text-lg font-bold bg-gradient-to-r from-slate-600 to-slate-800 dark:from-slate-300 dark:to-slate-100 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:to-pink-600 transition-all duration-300"
//                       animate={{
//                         scale: [1, 1.05, 1],
//                       }}
//                       transition={{
//                         duration: 2,
//                         repeat: Infinity,
//                         repeatDelay: 3,
//                       }}
//                     >
//                       {(item.count / 1000).toFixed(1)}K
//                     </motion.div>
//                   </CardFooter>
//                 </div>

//                 {/* Shimmer effect */}
//                 <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
//               </Card>
//             </motion.div>
//           </FeatureMotionWrapper>
//         ))}
//       </motion.div>
//     </motion.div>
//   );
// };

// export default CardList;

// "use client";

// import Image from "next/image";
// import { useQuery } from "convex/react";
// import { api } from "../../convex/_generated/api";
// import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { motion, useInView } from "framer-motion";
// import { useRef } from "react";
// import { Skeleton } from "@/components/ui/skeleton";

// // Fallback for FeatureMotionWrapper if not defined
// const FeatureMotionWrapper = ({
//   children,
//   index,
// }: {
//   children: React.ReactNode;
//   index?: number;
// }) => <>{children}</>;

// interface Transaction {
//   _id: string;
//   userId: string;
//   title: string;
//   badge: string;
//   image: string;
//   count: number;
//   date: number;
// }

// type CardListProps = {
//   title: string;
//   userId: string;
// };

// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.1,
//       delayChildren: 0.2,
//     },
//   },
// };

// const cardVariants = {
//   hidden: {
//     opacity: 0,
//     y: 20,
//     scale: 0.95,
//   },
//   visible: {
//     opacity: 1,
//     y: 0,
//     scale: 1,
//     transition: {
//       duration: 0.6,
//       ease: [0.25, 0.46, 0.45, 0.94] as const,
//     },
//   },
// };

// const titleVariants = {
//   hidden: {
//     opacity: 0,
//     y: -20,
//   },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.8,
//       ease: [0.25, 0.46, 0.45, 0.94] as const,
//     },
//   },
// };

// const CardList = ({ title, userId }: CardListProps) => {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, margin: "-50px" });

//   // Use useQuery unconditionally with "skip" if userId is invalid
//   const transactions = useQuery(
//     api.transactions.getByUserId,
//     userId ? { userId } : "skip"
//   ) as Transaction[] | undefined;

//   if (!userId) {
//     return (
//       <div className="space-y-6">
//         <Skeleton className="w-48 h-8 mb-8" />
//         <p className="text-red-500">Error: Invalid user ID</p>
//       </div>
//     );
//   }

//   if (transactions === undefined) {
//     return (
//       <div className="space-y-6">
//         <Skeleton className="w-48 h-8 mb-8" />
//         <div className="flex flex-col gap-3">
//           {[...Array(5)].map((_, index) => (
//             <Skeleton key={index} className="w-full h-20" />
//           ))}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <motion.div
//       ref={ref}
//       className="space-y-6"
//       initial="hidden"
//       animate={isInView ? "visible" : "hidden"}
//     >
//       <motion.h1
//         className="text-xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-8"
//         variants={titleVariants}
//       >
//         {title}
//       </motion.h1>

//       <motion.div className="flex flex-col gap-3" variants={containerVariants}>
//         {transactions.length === 0 ? (
//           <p className="text-muted-foreground">No transactions found.</p>
//         ) : (
//           transactions.map((item, index) => (
//             <FeatureMotionWrapper key={item._id} index={index}>
//               <motion.div
//                 variants={cardVariants}
//                 whileHover={{
//                   scale: 1.02,
//                   y: -2,
//                   transition: { duration: 0.2 },
//                 }}
//                 whileTap={{ scale: 0.98 }}
//               >
//                 <Card className="group relative overflow-hidden bg-gradient-to-r from-slate-50/50 via-white/80 to-slate-50/50 dark:from-slate-800/50 dark:via-slate-900/80 dark:to-slate-800/50 backdrop-blur-sm border border-slate-200/60 dark:border-slate-700/60 hover:border-purple-300/60 dark:hover:border-purple-500/60 transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-purple-500/10">
//                   <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

//                   <div className="relative flex flex-row items-center justify-between gap-4 p-4">
//                     <motion.div
//                       className="relative w-12 h-12 rounded-xl overflow-hidden shadow-md ring-2 ring-white/50 dark:ring-slate-700/50"
//                       whileHover={{
//                         scale: 1.1,
//                         rotate: 2,
//                         transition: { duration: 0.3 },
//                       }}
//                     >
//                       <Image
//                         src={item.image}
//                         alt={item.title}
//                         fill
//                         className="object-cover transition-transform duration-500 group-hover:scale-110"
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//                     </motion.div>

//                     <CardContent className="p-0 flex-1 space-y-2">
//                       <CardTitle className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors duration-300">
//                         {item.title}
//                       </CardTitle>

//                       <motion.div
//                         whileHover={{ scale: 1.05 }}
//                         whileTap={{ scale: 0.95 }}
//                       >
//                         <Badge
//                           variant="secondary"
//                           className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300 border-purple-200/50 dark:border-purple-500/30 hover:from-purple-200 hover:to-pink-200 dark:hover:from-purple-800/40 dark:hover:to-pink-800/40 transition-all duration-300 text-xs font-medium"
//                         >
//                           {item.badge}
//                         </Badge>
//                       </motion.div>
//                     </CardContent>

//                     <CardFooter className="p-0">
//                       <motion.div
//                         className="text-lg font-bold bg-gradient-to-r from-slate-600 to-slate-800 dark:from-slate-300 dark:to-slate-100 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:to-pink-600 transition-all duration-300"
//                         animate={{
//                           scale: [1, 1.05, 1],
//                         }}
//                         transition={{
//                           duration: 2,
//                           repeat: Infinity,
//                           repeatDelay: 3,
//                         }}
//                       >
//                         {(item.count / 1000).toFixed(1)}K
//                       </motion.div>
//                     </CardFooter>
//                   </div>

//                   <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
//                 </Card>
//               </motion.div>
//             </FeatureMotionWrapper>
//           ))
//         )}
//       </motion.div>
//     </motion.div>
//   );
// };

// export default CardList;

"use client";

import Image from "next/image";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { Skeleton } from "@/components/ui/skeleton";

// Fallback for FeatureMotionWrapper if not defined
const FeatureMotionWrapper = ({
  children,
  index,
}: {
  children: React.ReactNode;
  index?: number;
}) => <>{children}</>;

interface Transaction {
  _id: string;
  userId: string;
  title: string;
  badge: string;
  image: string;
  count: number;
  date: number;
}

type CardListProps = {
  title: string;
  userId?: string; // Make userId optional again
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

const titleVariants = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

const CardList = ({ title, userId }: CardListProps) => {
  const ref = useRef(null);

  // Use different queries based on whether userId is provided
  const transactions = useQuery(
    userId ? api.transactions.getByUserId : api.transactions.getAllTransactions,
    userId ? { userId } : { limit: 5 }
  ) as Transaction[] | undefined;

  // Debug: Log transactions and userId
  useEffect(() => {
    console.log("CardList - title:", title);
    console.log("CardList - userId:", userId || "none");
    console.log("CardList - transactions:", transactions);
    if (transactions && transactions.length > 0) {
      transactions.forEach((t, index) => {
        console.log(`Transaction ${index + 1}:`, {
          id: t._id,
          title: t.title,
          badge: t.badge,
          image: t.image,
          count: t.count,
          date: new Date(t.date).toISOString(),
        });
      });
    }
  }, [title, userId, transactions]);

  if (transactions === undefined) {
    return (
      <div className="space-y-6">
        <Skeleton className="w-48 h-8 mb-8" />
        <div className="flex flex-col gap-3">
          {[...Array(5)].map((_, index) => (
            <Skeleton key={index} className="w-full h-20" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className="space-y-6"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <motion.h1
        className="text-xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-8"
        variants={titleVariants}
      >
        {title}
      </motion.h1>

      <motion.div className="flex flex-col gap-3" variants={containerVariants}>
        {transactions.length === 0 ? (
          <p className="text-muted-foreground">
            {userId
              ? "No transactions found for this user."
              : "No transactions found."}
          </p>
        ) : (
          transactions.map((item, index) => (
            <FeatureMotionWrapper key={item._id} index={index}>
              <motion.div
                variants={cardVariants}
                whileHover={{
                  scale: 1.02,
                  y: -2,
                  transition: { duration: 0.2 },
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Card className="group relative overflow-hidden bg-gradient-to-r from-slate-50/50 via-white/80 to-slate-50/50 dark:from-slate-800/50 dark:via-slate-900/80 dark:to-slate-800/50 backdrop-blur-sm border border-slate-200/60 dark:border-slate-700/60 hover:border-purple-300/60 dark:hover:border-purple-500/60 transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-purple-500/10">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative flex flex-row items-center justify-between gap-4 p-4">
                    <motion.div
                      className="relative w-12 h-12 rounded-xl overflow-hidden shadow-md ring-2 ring-white/50 dark:ring-slate-700/50"
                      whileHover={{
                        scale: 1.1,
                        rotate: 2,
                        transition: { duration: 0.3 },
                      }}
                    >
                      <Image
                        src={item.image || "/fallback-image.jpg"}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => {
                          console.error(`Failed to load image: ${item.image}`);
                          e.currentTarget.src = "/fallback-image.jpg";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.div>

                    <CardContent className="p-0 flex-1 space-y-2">
                      <CardTitle className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors duration-300">
                        {item.title}
                      </CardTitle>

                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Badge
                          variant="secondary"
                          className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300 border-purple-200/50 dark:border-purple-500/30 hover:from-purple-200 hover:to-pink-200 dark:hover:from-purple-800/40 dark:hover:to-pink-800/40 transition-all duration-300 text-xs font-medium"
                        >
                          {item.badge}
                        </Badge>
                      </motion.div>
                    </CardContent>

                    <CardFooter className="p-0">
                      <motion.div
                        className="text-lg font-bold bg-gradient-to-r from-slate-600 to-slate-800 dark:from-slate-300 dark:to-slate-100 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:to-pink-600 transition-all duration-300"
                        animate={{
                          scale: [1, 1.05, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatDelay: 3,
                        }}
                      >
                        {(item.count / 1000).toFixed(1)}K
                      </motion.div>
                    </CardFooter>
                  </div>

                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
                </Card>
              </motion.div>
            </FeatureMotionWrapper>
          ))
        )}
      </motion.div>
    </motion.div>
  );
};

export default CardList;
