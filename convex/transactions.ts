// import { v } from "convex/values";
// import { mutation, query } from "./_generated/server";

// export const getByUserId = query({
//   args: { userId: v.string() },
//   handler: async (ctx, args) => {
//     return await ctx.db
//       .query("TransactionsTable")
//       .withIndex("by_userId", (q) => q.eq("userId", args.userId))
//       .order("desc") // Specify 'date' field for ordering
//       .take(5);
//   },
// });

// export const createTransaction = mutation({
//   args: {
//     userId: v.string(),
//     title: v.string(),
//     badge: v.string(),
//     image: v.string(),
//     count: v.number(),
//     date: v.number(),
//   },
//   handler: async (ctx, args) => {
//     const result = await ctx.db.insert("TransactionsTable", args);
//     return { id: result, ...args };
//   },
// });

// export const seedTransactions = mutation({
//   args: { userId: v.string() },
//   handler: async (ctx, args) => {
//     const sampleTransactions = [
//       {
//         userId: args.userId,
//         title: "Subscription Renewal",
//         badge: "John Doe",
//         image:
//           "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=800",
//         count: 1400,
//         date: Date.now() - 86400000,
//       },
//       {
//         userId: args.userId,
//         title: "Payment for Services",
//         badge: "Jane Smith",
//         image:
//           "https://images.pexels.com/photos/4969918/pexels-photo-4969918.jpeg?auto=compress&cs=tinysrgb&w=800",
//         count: 2100,
//         date: Date.now() - 2 * 86400000,
//       },
//       {
//         userId: args.userId,
//         title: "Subscription Renewal",
//         badge: "Michael Johnson",
//         image:
//           "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=800",
//         count: 1300,
//         date: Date.now() - 3 * 86400000,
//       },
//       {
//         userId: args.userId,
//         title: "Payment for Services",
//         badge: "Lily Adams",
//         image:
//           "https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=800",
//         count: 2500,
//         date: Date.now() - 4 * 86400000,
//       },
//       {
//         userId: args.userId,
//         title: "Subscription Renewal",
//         badge: "Sam Brown",
//         image:
//           "https://images.pexels.com/photos/1680175/pexels-photo-1680175.jpeg?auto=compress&cs=tinysrgb&w=800",
//         count: 1400,
//         date: Date.now() - 5 * 86400000,
//       },
//     ];

//     for (const transaction of sampleTransactions) {
//       await ctx.db.insert("TransactionsTable", transaction);
//     }
//     return {
//       message: `Seeded ${sampleTransactions.length} transactions for user ${args.userId}`,
//     };
//   },
// });

import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const getByUserId = query({
  args: { userId: v.string(), _t: v.optional(v.number()) },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("TransactionsTable")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .order("desc")
      .collect();
  },
});

export const getAllTransactions = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const query = ctx.db.query("TransactionsTable").order("desc"); // Sort by _creationTime or date
    if (args.limit) {
      return await query.take(args.limit);
    }
    return await query.collect();
  },
});

export const createTransaction = mutation({
  args: {
    userId: v.string(),
    title: v.string(),
    badge: v.string(),
    image: v.string(),
    count: v.number(),
    date: v.number(),
  },
  handler: async (ctx, args) => {
    const result = await ctx.db.insert("TransactionsTable", args);
    return { id: result, ...args };
  },
});

export const seedTransactions = mutation({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const transactions = [
      {
        userId: args.userId,
        title: "Subscription",
        badge: "Premium",
        image: "https://via.placeholder.com/150",
        count: 500,
        date: Date.now() - 86400000, // 1 day ago
      },
      {
        userId: args.userId,
        title: "Purchase",
        badge: "Standard",
        image: "https://via.placeholder.com/150",
        count: 1000,
        date: Date.now() - 2 * 86400000, // 2 days ago
      },
    ];
    for (const transaction of transactions) {
      await ctx.db.insert("TransactionsTable", transaction);
    }
  },
});
