import { describe, it, expect } from "vitest";
import {
  contactMessageSchema,
  guestbookEntrySchema,
  blogCommentSchema,
  blogReactionSchema,
  adminPasscodeLoginSchema,
} from "../schemas";

describe("Validation Schemas", () => {
  describe("contactMessageSchema", () => {
    it("accepts valid contact submission and trims fields", () => {
      const result = contactMessageSchema.safeParse({
        name: "  Alice Engineer  ",
        email: "alice@example.com",
        topic: "Software Engineering Role",
        message: "We would love to interview you for a full-stack role.",
        gotcha: "",
      });
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.name).toBe("Alice Engineer");
        expect(result.data.email).toBe("alice@example.com");
      }
    });

    it("rejects honeypot spam submissions", () => {
      const result = contactMessageSchema.safeParse({
        name: "Bot",
        email: "bot@spam.test",
        topic: "General Inquiry",
        message: "Buy cheap links right now on our website!",
        gotcha: "http://spam.example",
      });
      expect(result.success).toBe(false);
    });

    it("rejects invalid email and too-short messages", () => {
      const badEmail = contactMessageSchema.safeParse({
        name: "Bob",
        email: "not-an-email",
        message: "Hello there, this is a valid length message.",
      });
      expect(badEmail.success).toBe(false);

      const shortMsg = contactMessageSchema.safeParse({
        name: "Bob",
        email: "bob@example.com",
        message: "Hi",
      });
      expect(shortMsg.success).toBe(false);
    });
  });

  describe("guestbookEntrySchema", () => {
    it("applies defaults and validates hex color", () => {
      const ok = guestbookEntrySchema.safeParse({
        name: "Sarah",
        message: "Great portfolio craft!",
      });
      expect(ok.success).toBe(true);
      if (ok.success) {
        expect(ok.data.role).toBe("Peer / Visitor");
        expect(ok.data.avatarColor).toBe("#06b6d4");
      }

      const badColor = guestbookEntrySchema.safeParse({
        name: "Sarah",
        message: "Great portfolio craft!",
        avatarColor: "javascript:alert(1)",
      });
      expect(badColor.success).toBe(false);
    });
  });

  describe("blogCommentSchema & blogReactionSchema", () => {
    it("validates comment length and reaction enum", () => {
      expect(
        blogCommentSchema.safeParse({
          postId: "blog-1",
          name: "Dev",
          text: "Super helpful breakdown!",
        }).success,
      ).toBe(true);

      expect(
        blogReactionSchema.safeParse({ postId: "blog-1", type: "insightful" }).success,
      ).toBe(true);
      expect(
        blogReactionSchema.safeParse({ postId: "blog-1", type: "invalid" }).success,
      ).toBe(false);
    });
  });

  describe("adminPasscodeLoginSchema", () => {
    it("requires at least 4 characters", () => {
      expect(adminPasscodeLoginSchema.safeParse({ passcode: "123" }).success).toBe(false);
      expect(adminPasscodeLoginSchema.safeParse({ passcode: "farhad2026" }).success).toBe(true);
    });
  });
});
