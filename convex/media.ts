import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

function authorize(secret: string) {
  const expected = process.env.CMS_ADMIN_SECRET;
  if (!expected || secret !== expected)
    throw new Error("Invalid CMS admin secret");
}

export const generateUploadUrl = mutation({
  args: { adminSecret: v.string() },
  handler: async (ctx, args) => {
    authorize(args.adminSecret);
    return ctx.storage.generateUploadUrl();
  },
});

export const save = mutation({
  args: {
    storageId: v.id("_storage"),
    name: v.string(),
    type: v.string(),
    size: v.number(),
    adminSecret: v.string(),
  },
  handler: async (ctx, args) => {
    authorize(args.adminSecret);
    const { adminSecret: _, ...media } = args;
    return ctx.db.insert("media", { ...media, uploadedAt: Date.now() });
  },
});

export const list = query({
  args: { adminSecret: v.string() },
  handler: async (ctx, args) => {
    authorize(args.adminSecret);
    const rows = await ctx.db
      .query("media")
      .withIndex("by_uploaded")
      .order("desc")
      .collect();
    return Promise.all(
      rows.map(async (row) => ({
        ...row,
        url: await ctx.storage.getUrl(row.storageId),
      })),
    );
  },
});
