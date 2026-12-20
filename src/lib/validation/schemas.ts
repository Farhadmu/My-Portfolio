import { z } from "zod";

const HEX_COLOR_REGEX = /^#[0-9a-fA-F]{6}$/;

export const contactMessageSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name must be under 80 characters."),
  email: z.string().trim().email("Please enter a valid email address.").max(120),
  topic: z
    .string()
    .trim()
    .min(2, "Please select a topic.")
    .max(80)
    .default("General Inquiry"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message must be under 2000 characters."),
  gotcha: z.string().max(0, "Spam detected.").optional().default(""),
});

export type ContactMessageInput = z.infer<typeof contactMessageSchema>;

export const guestbookEntrySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(60, "Name must be under 60 characters."),
  role: z
    .string()
    .trim()
    .max(80, "Role must be under 80 characters.")
    .optional()
    .default("Peer / Visitor"),
  message: z
    .string()
    .trim()
    .min(4, "Message must be at least 4 characters.")
    .max(500, "Message must be under 500 characters."),
  avatarColor: z
    .string()
    .regex(HEX_COLOR_REGEX, "Invalid avatar color.")
    .optional()
    .default("#06b6d4"),
});

export type GuestbookEntryInput = z.infer<typeof guestbookEntrySchema>;

export const blogCommentSchema = z.object({
  postId: z.string().trim().min(1, "Post ID is required.").max(100),
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(60, "Name must be under 60 characters."),
  text: z
    .string()
    .trim()
    .min(2, "Comment cannot be empty.")
    .max(1000, "Comment must be under 1000 characters."),
});

export type BlogCommentInput = z.infer<typeof blogCommentSchema>;

export const blogReactionSchema = z.object({
  postId: z.string().trim().min(1).max(100),
  type: z.enum(["like", "love", "insightful", "celebrate"]),
});

export const adminPasscodeLoginSchema = z.object({
  passcode: z.string().trim().min(4, "Passcode must be at least 4 characters.").max(128),
});
