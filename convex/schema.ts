import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  siteContent: defineTable({
    key: v.string(),
    content: v.any(),
    updatedAt: v.number(),
  }).index("by_key", ["key"]),
  enquiries: defineTable({
    name: v.string(),
    email: v.string(),
    message: v.string(),
    status: v.union(v.literal("new"), v.literal("read"), v.literal("replied")),
    createdAt: v.number(),
  }).index("by_created", ["createdAt"]),
  media: defineTable({
    storageId: v.id("_storage"),
    name: v.string(),
    type: v.string(),
    size: v.number(),
    uploadedAt: v.number(),
  }).index("by_uploaded", ["uploadedAt"]),
});
