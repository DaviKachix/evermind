import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const get = query({
  args: {},
  handler: async (ctx) =>
    (
      await ctx.db
        .query("siteContent")
        .withIndex("by_key", (q) => q.eq("key", "main"))
        .unique()
    )?.content ?? null,
});

export const save = mutation({
  args: { content: v.any(), adminSecret: v.string() },
  handler: async (ctx, args) => {
    const expected = process.env.CMS_ADMIN_SECRET;
    if (!expected || args.adminSecret !== expected)
      throw new Error("Invalid CMS admin secret");
    const existing = await ctx.db
      .query("siteContent")
      .withIndex("by_key", (q) => q.eq("key", "main"))
      .unique();
    if (existing)
      return ctx.db.patch(existing._id, {
        content: args.content,
        updatedAt: Date.now(),
      });
    return ctx.db.insert("siteContent", {
      key: "main",
      content: args.content,
      updatedAt: Date.now(),
    });
  },
});

export const submitEnquiry = mutation({
  args: { name: v.string(), email: v.string(), message: v.string() },
  handler: async (ctx, args) =>
    ctx.db.insert("enquiries", {
      ...args,
      status: "new",
      createdAt: Date.now(),
    }),
});

export const listEnquiries = query({
  args: { adminSecret: v.string() },
  handler: async (ctx, args) => {
    const expected = process.env.CMS_ADMIN_SECRET;
    if (!expected || args.adminSecret !== expected)
      throw new Error("Invalid CMS admin secret");
    return ctx.db
      .query("enquiries")
      .withIndex("by_created")
      .order("desc")
      .collect();
  },
});

export const updateEnquiryStatus = mutation({
  args: {
    id: v.id("enquiries"),
    status: v.union(v.literal("new"), v.literal("read"), v.literal("replied")),
    adminSecret: v.string(),
  },
  handler: async (ctx, args) => {
    const expected = process.env.CMS_ADMIN_SECRET;
    if (!expected || args.adminSecret !== expected)
      throw new Error("Invalid CMS admin secret");
    await ctx.db.patch(args.id, { status: args.status });
  },
});
