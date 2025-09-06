// convex/schema.ts  NUMBER 1
// import { defineSchema, defineTable } from "convex/server";
// import { v } from "convex/values";

// export default defineSchema({
//   UserTable: defineTable({
//     name: v.string(),
//     imageUrl: v.string(),
//     email: v.string(),
//     clerkId: v.optional(v.string()), // Make it optional temporarily
//   }).index("by_clerkId", ["clerkId"]),
// });
// import { defineSchema, defineTable } from "convex/server";
// import { v } from "convex/values";

// export default defineSchema({
//   UserTable: defineTable({
//     name: v.string(),
//     email: v.string(),
//     imageUrl: v.string(),
//     clerkId: v.string(),
//     phone: v.optional(v.string()),
//     location: v.optional(v.string()),
//     bio: v.optional(v.string()),
//     role: v.optional(v.union(v.literal("admin"), v.literal("user"))),
//     createdAt: v.optional(v.float64()), // 👈 temporarily optional
//   }).index("by_clerkId", ["clerkId"]),
// });

import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  UserTable: defineTable({
    name: v.string(),
    email: v.string(),
    imageUrl: v.string(),
    clerkId: v.string(),
    phone: v.optional(v.string()),
    location: v.optional(v.string()),
    bio: v.optional(v.string()),
    role: v.optional(v.union(v.literal("admin"), v.literal("user"))),
    createdAt: v.optional(v.float64()), // Temporarily optional
  }).index("by_clerkId", ["clerkId"]),
  TransactionsTable: defineTable({
    userId: v.string(),
    title: v.string(),
    badge: v.string(),
    image: v.string(),
    count: v.number(),
    date: v.number(),
  }).index("by_userId", ["userId"]),
  ActivityTable: defineTable({
    userId: v.string(),
    action: v.string(),
    timestamp: v.number(),
  }).index("by_userId", ["userId"]),
});
