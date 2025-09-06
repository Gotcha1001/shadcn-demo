//NUMBER 1
// import { v } from "convex/values";
// import { mutation, query } from "./_generated/server";

// export const CreateNewUser = mutation({
//   args: {
//     name: v.string(),
//     email: v.string(),
//     imageUrl: v.string(),
//     clerkId: v.string(),
//   },
//   handler: async (ctx, args) => {
//     // Check if user exists by clerkId
//     const user = await ctx.db
//       .query("UserTable")
//       .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
//       .first();

//     if (!user) {
//       const data = {
//         email: args.email,
//         imageUrl: args.imageUrl,
//         name: args.name,
//         clerkId: args.clerkId,
//       };
//       const result = await ctx.db.insert("UserTable", data);
//       console.log("RESULT:", result);
//       return { ...data, id: result };
//     }
//     return user;
//   },
// });

// // Add a migration function to update existing users
// export const migrateExistingUsers = mutation({
//   handler: async (ctx) => {
//     const usersWithoutClerkId = await ctx.db
//       .query("UserTable")
//       .filter((q) => q.eq(q.field("clerkId"), undefined))
//       .collect();

//     console.log(`Found ${usersWithoutClerkId.length} users without clerkId`);
//     return usersWithoutClerkId;
//   },
// });

// export const getUserByClerkId = query({
//   args: { clerkId: v.string() },
//   handler: async (ctx, args) => {
//     return await ctx.db
//       .query("UserTable")
//       .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
//       .first();
//   },
// });
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const CreateNewUser = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    imageUrl: v.string(),
    clerkId: v.string(),
    phone: v.optional(v.string()),
    location: v.optional(v.string()),
    bio: v.optional(v.string()),
    role: v.optional(v.union(v.literal("admin"), v.literal("user"))),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("UserTable")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
      .first();

    if (!user) {
      const data = {
        ...args,
        createdAt: Date.now(),
      };
      const result = await ctx.db.insert("UserTable", data);
      console.log("RESULT:", result);
      return { ...data, id: result };
    }
    return user;
  },
});

export const migrateExistingUsers = mutation({
  handler: async (ctx) => {
    const users = await ctx.db
      .query("UserTable")
      .filter((q) =>
        q.or(
          q.eq(q.field("clerkId"), undefined),
          q.eq(q.field("createdAt"), undefined)
        )
      )
      .collect();

    for (const user of users) {
      await ctx.db.patch(user._id, {
        clerkId: user.clerkId || "legacy-user-" + user._id,
        createdAt: user.createdAt || Date.now(),
        role: user.role || "user",
      });
    }
    console.log(`Migrated ${users.length} users`);
    return users;
  },
});

export const getUserByClerkId = query({
  args: { clerkId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("UserTable")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
      .first();
  },
});

export const updateUser = mutation({
  args: {
    clerkId: v.string(),
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    location: v.optional(v.string()),
    bio: v.optional(v.string()),
    role: v.optional(v.union(v.literal("admin"), v.literal("user"))),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("UserTable")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
      .first();
    if (user) {
      await ctx.db.patch(user._id, { ...args, createdAt: user.createdAt });
      return { ...user, ...args };
    }
    throw new Error("User not found");
  },
});
