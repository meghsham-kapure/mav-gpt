"use server";

import { isTextUIPart, type UIMessage } from 'ai';
import type { Prisma } from "@/lib/generated/prisma/client";
import { prisma } from '@/lib/db';

function getMessageText(message: UIMessage) {
  return message.parts.filter(isTextUIPart).map((part) => part.text).join("");
}

function toUIMessageParts(
  parts: Prisma.JsonValue | null,
  content: string
): UIMessage["parts"] {
  const stored = parts as UIMessage["parts"] | null;

  if (Array.isArray(stored) && stored.length > 0) {
    return stored;
  }

  return [{ type: "text", text: content }];
}

export async function loadChatMessages(
  conversationId: string
) : Promise <UIMessage[]>{
  const row = await prisma.message.findMany({
    where: { conversationId },
    orderBy: { createdAt: 'asc' }
  });

  return row.map((row) => ({
    id: row.id,
    role: String(row.role).toLowerCase() === 'assistant' ? 'assistant' : 'user',
    parts: toUIMessageParts(row.parts, row.content),
  }));
}

type SavedChatMessagesOptions = {
  updateTitle : boolean
}

export async function saveChatMessages(
  conversationId: string,
  messages: UIMessage[],
  options:SavedChatMessagesOptions
){

  const { updateTitle = true } = options;
  let firstUserMessage: string | null = null;

  for (const message of messages) {
    if (String(message.role).toLocaleLowerCase() === 'system') continue;

    const content = getMessageText(message);
    const role = String(message.role).toLocaleLowerCase() === 'assistant' ? "ASSISTANT" : "USER";

    if (updateTitle && role === "USER" && content.trim() && !firstUserMessage) {
      firstUserMessage = content.trim().replace(/\s+/g, " ");
    }

    await prisma.message.upsert({
      where: { id: message.id },
      create: {
        id: message.id,
        conversationId,
        role,
        status: 'COMPLETE',
        content,
        parts: message.parts as Prisma.InputJsonValue
      },
      update: {
        content,
        parts: message.parts as Prisma.InputJsonValue,
        status: "COMPLETE"
      }
    });
  }

  if (firstUserMessage) {
    const title = firstUserMessage.length > 48
      ? `${firstUserMessage.slice(0, 48).trimEnd()}...`
      : firstUserMessage;

    await prisma.conversation.updateMany({
      where: {
        id: conversationId,
        OR: [{ title: "New Chat" }, { title: "New chat" }, { title: "" }],
      },
      data: { title },
    });
  }
}
