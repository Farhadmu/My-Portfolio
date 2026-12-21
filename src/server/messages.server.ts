import { promises as fs } from "node:fs";
import path from "node:path";

export interface ServerDirectMessage {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
  read: boolean;
  replied?: boolean;
}

const DATA_DIR = path.join(process.cwd(), ".data");
const MESSAGES_FILE = path.join(DATA_DIR, "direct-messages.json");

let memoryMessages: ServerDirectMessage[] = [];

async function readLocalMessages(): Promise<ServerDirectMessage[]> {
  try {
    const raw = await fs.readFile(MESSAGES_FILE, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      memoryMessages = parsed as ServerDirectMessage[];
      return memoryMessages;
    }
  } catch {
    // file may not exist yet
  }
  return [...memoryMessages];
}

async function writeLocalMessages(messages: ServerDirectMessage[]): Promise<void> {
  memoryMessages = messages;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2), "utf8");
  } catch {
    // read-only filesystem fallback uses memoryMessages
  }
}

export async function addServerMessage(input: {
  name: string;
  email: string;
  topic: string;
  message: string;
}): Promise<ServerDirectMessage> {
  const current = await readLocalMessages();
  const next: ServerDirectMessage = {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: input.name.trim(),
    email: input.email.trim(),
    topic: input.topic.trim() || "General Inquiry",
    message: input.message.trim(),
    createdAt: new Date().toISOString(),
    read: false,
    replied: false,
  };
  await writeLocalMessages([next, ...current]);
  return next;
}

export async function listServerMessages(): Promise<ServerDirectMessage[]> {
  return readLocalMessages();
}

export async function markServerMessageRead(id: string): Promise<ServerDirectMessage[]> {
  const current = await readLocalMessages();
  const updated = current.map((m) => (m.id === id ? { ...m, read: true } : m));
  await writeLocalMessages(updated);
  return updated;
}

export async function markServerMessageReplied(id: string): Promise<ServerDirectMessage[]> {
  const current = await readLocalMessages();
  const updated = current.map((m) => (m.id === id ? { ...m, read: true, replied: true } : m));
  await writeLocalMessages(updated);
  return updated;
}

export async function deleteServerMessage(id: string): Promise<ServerDirectMessage[]> {
  const current = await readLocalMessages();
  const updated = current.filter((m) => m.id !== id);
  await writeLocalMessages(updated);
  return updated;
}
